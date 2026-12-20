/**
 * Differential Behavioral Grader for DDL / CREATE TABLE v2
 * Supports:
 * - Standard Single & Composite Primary Keys
 * - Self-referencing FKs (e.g. NHANVIEN.MaNQL -> NHANVIEN.MaNV, DANHMUC.MaDMCha -> DANHMUC.MaDM)
 * - Circular FKs (e.g. PHONGBAN.MaTruongPhong <-> NHANVIEN.MaPB)
 * - Composite Foreign Keys (e.g. PHANCONG(MaDA, MaGD) -> GIAIDOAN(MaDA, MaGD))
 */

import { transpileTsqlToSqlite } from '../tsqlTranspiler.js';
import {
  createSandboxDb,
  classifySqlError,
  snapshotDatabase,
  compareSnapshots,
} from '../differentialCore.js';

function sqlLit(v) {
  if (v === null || v === undefined) return 'NULL';
  if (typeof v === 'number') return String(v);
  return `'${String(v).replace(/'/g, "''")}'`;
}

function introspectSchema(db) {
  const tblRes = db.exec(
    "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name;"
  );
  const tableNames = tblRes.length ? tblRes[0].values.map((r) => String(r[0])) : [];
  const meta = {};

  for (const t of tableNames) {
    const info = db.exec(`PRAGMA table_info(${t});`);
    const cols = info.length
      ? info[0].values.map((r) => ({
          name: String(r[1]),
          type: String(r[2] || 'TEXT').toUpperCase(),
          notnull: Number(r[3]) === 1,
          pkIndex: Number(r[5]),
        }))
      : [];

    const fkRes = db.exec(`PRAGMA foreign_key_list(${t});`);
    const fkGroupMap = new Map();
    const fks = [];
    if (fkRes.length) {
      for (const r of fkRes[0].values) {
        const fkId = Number(r[0]);
        const seq = Number(r[1]);
        const refTable = String(r[2]);
        const fromCol = String(r[3]);
        const toCol = String(r[4]);
        fks.push({ id: fkId, seq, refTable, fromCol, toCol });
        if (!fkGroupMap.has(fkId)) fkGroupMap.set(fkId, { id: fkId, refTable, pairs: [] });
        fkGroupMap.get(fkId).pairs.push({ seq, fromCol, toCol });
      }
    }
    const fkGroups = [...fkGroupMap.values()].map((g) => ({
      refTable: g.refTable,
      pairs: g.pairs.sort((a, b) => a.seq - b.seq),
    }));

    meta[t.toUpperCase()] = {
      name: t,
      columns: cols,
      pks: cols
        .filter((c) => c.pkIndex > 0)
        .sort((a, b) => a.pkIndex - b.pkIndex)
        .map((c) => c.name),
      fks,
      fkGroups,
    };
  }

  return meta;
}

function topologicalSortTables(metaMap) {
  const keys = Object.keys(metaMap);
  const visited = new Set();
  const order = [];

  const visit = (k, stack = new Set()) => {
    if (visited.has(k) || stack.has(k)) return;
    stack.add(k);
    const tbl = metaMap[k];
    if (tbl) {
      for (const fk of tbl.fks) {
        const parentKey = fk.refTable.toUpperCase();
        if (parentKey !== k && metaMap[parentKey]) {
          visit(parentKey, stack);
        }
      }
      visited.add(k);
      order.push(tbl);
    }
  };

  for (const k of keys) visit(k);
  return order;
}

function makeSyntheticValue(col, slot) {
  const t = col.type.toUpperCase();
  const n = col.name.toUpperCase();
  if (n.includes('NGAY') || n.includes('GIO') || n.includes('THOIGIAN') || t.includes('DATE')) {
    return `2025-0${Math.min(9, slot)}-1${Math.min(9, slot)} 09:00:00`;
  }
  if (t.includes('INT') || t.includes('REAL') || t.includes('NUMERIC') || t.includes('FLOAT')) {
    return slot * 10;
  }
  return `V${slot}_${col.name.slice(0, 2).toUpperCase()}`;
}

function runDdlProbeInSavepoint(db, sqlStmt, allTables, spName) {
  db.run(`SAVEPOINT ${spName};`);
  try {
    db.run(sqlStmt);
    const snap = snapshotDatabase(db, allTables);
    db.run(`ROLLBACK TO SAVEPOINT ${spName};`);
    db.run(`RELEASE SAVEPOINT ${spName};`);
    return { outcome: 'ACCEPTED', snap };
  } catch (err) {
    db.run(`ROLLBACK TO SAVEPOINT ${spName};`);
    db.run(`RELEASE SAVEPOINT ${spName};`);
    const cls = classifySqlError(err);
    if (cls.kind === 'CONSTRAINT_REJECT') {
      return { outcome: 'REJECTED', subtype: cls.subtype, message: cls.message };
    }
    return { outcome: 'RUNTIME_ERROR', message: cls.message };
  }
}

export async function gradeDdlDifferential(question, rawUserSql, SQLOverride = null) {
  const transpiledUser = transpileTsqlToSqlite(rawUserSql);
  if (!transpiledUser) {
    return {
      passed: false,
      status: 'Empty Error',
      summary: 'Bạn chưa nhập câu lệnh CREATE TABLE.',
      testResults: [],
    };
  }

  const transpiledOracle = transpileTsqlToSqlite(question.solutionSql);
  const dbOracle = await createSandboxDb(SQLOverride);
  const dbUser = await createSandboxDb(SQLOverride);

  try {
    dbOracle.run(transpiledOracle);

    try {
      dbUser.run(transpiledUser);
    } catch (err) {
      return {
        passed: false,
        status: 'Syntax Error',
        summary: `Lỗi cú pháp / thực thi DDL: ${err.message}`,
        testResults: [
          {
            name: 'Thực thi kịch bản CREATE TABLE',
            passed: false,
            reason: err.message,
          },
        ],
        transpiledSql: transpiledUser,
      };
    }

    const oracleMeta = introspectSchema(dbOracle);
    const userMeta = introspectSchema(dbUser);

    const oracleTableKeys = Object.keys(oracleMeta);
    const userTableKeys = Object.keys(userMeta);

    // 1. Structural table, column & PK verification
    for (const tKey of oracleTableKeys) {
      const oTbl = oracleMeta[tKey];
      const uTbl = userMeta[tKey];
      if (!uTbl) {
        return {
          passed: false,
          status: 'Wrong Answer',
          summary: `Thiếu bảng ${oTbl.name} trong lược đồ CSDL.`,
          counterexample: {
            title: `Thiếu bảng bắt buộc: ${oTbl.name}`,
            sql: `SELECT * FROM ${oTbl.name};`,
            oracleBehavior: `Bảng ${oTbl.name} tồn tại (${oTbl.columns.length} thuộc tính)`,
            userBehavior: `Lỗi: Chưa tạo bảng ${oTbl.name}`,
            explanation: `Đề bài yêu cầu cài đặt bảng ${oTbl.name} nhưng không tìm thấy trong CSDL của bạn.`,
          },
          testResults: [{ name: `Kiểm tra bảng ${oTbl.name}`, passed: false, reason: 'Chưa tạo bảng.' }],
          transpiledSql: transpiledUser,
        };
      }

      const oColsUp = oTbl.columns.map((c) => c.name.toUpperCase());
      const uColsUp = uTbl.columns.map((c) => c.name.toUpperCase());

      const missingCols = oTbl.columns.filter((c) => !uColsUp.includes(c.name.toUpperCase()));
      if (missingCols.length > 0) {
        return {
          passed: false,
          status: 'Wrong Answer',
          summary: `Bảng ${oTbl.name} thiếu thuộc tính: ${missingCols.map((c) => c.name).join(', ')}.`,
          counterexample: {
            title: `Sai cấu trúc cột bảng ${oTbl.name}`,
            sql: `SELECT ${oTbl.columns.map((c) => c.name).join(', ')} FROM ${oTbl.name};`,
            oracleBehavior: `Đầy đủ ${oTbl.columns.length} cột (${oTbl.columns.map((c) => c.name).join(', ')})`,
            userBehavior: `Thiếu cột: ${missingCols.map((c) => c.name).join(', ')}`,
            explanation: 'Tên thuộc tính của bảng phải khớp với đặc tả lược đồ trong đề bài.',
          },
          testResults: [
            { name: `Thuộc tính bảng ${oTbl.name}`, passed: false, reason: `Thiếu cột: ${missingCols.map((c) => c.name).join(', ')}` },
          ],
          transpiledSql: transpiledUser,
        };
      }

      const extraCols = uTbl.columns.filter((c) => !oColsUp.includes(c.name.toUpperCase()));
      if (extraCols.length > 0) {
        return {
          passed: false,
          status: 'Wrong Answer',
          summary: `Bảng ${oTbl.name} khai báo thừa cột không có trong đề: ${extraCols.map((c) => c.name).join(', ')}.`,
          counterexample: {
            title: `Thừa thuộc tính lạ ở bảng ${oTbl.name}`,
            sql: `PRAGMA table_info(${oTbl.name});`,
            oracleBehavior: `Chỉ gồm các cột: ${oTbl.columns.map((c) => c.name).join(', ')}`,
            userBehavior: `Dư cột: ${extraCols.map((c) => c.name).join(', ')}`,
            explanation: 'Bảng chứa cột không nằm trong thiết kế lược đồ của đề thi.',
          },
          testResults: [
            { name: `Thuộc tính bảng ${oTbl.name}`, passed: false, reason: `Dư cột: ${extraCols.map((c) => c.name).join(', ')}` },
          ],
          transpiledSql: transpiledUser,
        };
      }

      const oPkSet = new Set(oTbl.pks.map((x) => x.toUpperCase()));
      const uPkSet = new Set(uTbl.pks.map((x) => x.toUpperCase()));
      if (oPkSet.size !== uPkSet.size || [...oPkSet].some((k) => !uPkSet.has(k))) {
        return {
          passed: false,
          status: 'Wrong Answer',
          summary: `Khóa chính bảng ${oTbl.name} chưa đúng: mong đợi (${oTbl.pks.join(', ')}), hiện tại (${uTbl.pks.join(', ') || 'trống'}).`,
          counterexample: {
            title: `Sai khai báo Khóa chính trên bảng ${oTbl.name}`,
            sql: `PRAGMA table_info(${oTbl.name});`,
            oracleBehavior: `PRIMARY KEY (${oTbl.pks.join(', ')})`,
            userBehavior: `PRIMARY KEY (${uTbl.pks.join(', ') || 'chưa khai báo'})`,
            explanation: `Kiểm tra lại các cột in đậm & gạch chân trong bảng ${oTbl.name} trên đề thi.`,
          },
          testResults: [
            { name: `Khóa chính bảng ${oTbl.name}`, passed: false, reason: `Mong đợi (${oTbl.pks.join(', ')}), hiện tại (${uTbl.pks.join(', ') || 'trống'}).` },
          ],
          transpiledSql: transpiledUser,
        };
      }
    }

    const extraTables = userTableKeys.filter((k) => !oracleMeta[k]);
    if (extraTables.length > 0) {
      return {
        passed: false,
        status: 'Wrong Answer',
        summary: `Khai báo thừa bảng không có trong yêu cầu: ${extraTables.join(', ')}.`,
        testResults: [{ name: 'Kiểm tra danh sách bảng', passed: false, reason: `Thừa bảng ${extraTables.join(', ')}` }],
        transpiledSql: transpiledUser,
      };
    }

    // 2. Build baseline rows (Slot 1 & Slot 2) handling Self-FK and Circular-FK gracefully!
    const sortedTables = topologicalSortTables(oracleMeta);
    const allTableNames = sortedTables.map((t) => t.name);
    const insertedData = {};
    const deferredCircularUpdates = [];

    for (const tbl of sortedTables) {
      const tKey = tbl.name.toUpperCase();
      insertedData[tKey] = {};
      const fkByCol = Object.fromEntries(tbl.fks.map((fk) => [fk.fromCol.toUpperCase(), fk]));

      for (const slot of [1, 2]) {
        const rowObj = {};
        const colNames = [];
        const colVals = [];

        for (const col of tbl.columns) {
          const cUp = col.name.toUpperCase();
          let val;
          const fk = fkByCol[cUp];
          if (fk) {
            const parentKey = fk.refTable.toUpperCase();
            const parentColUp = fk.toCol.toUpperCase();
            if (parentKey === tKey) {
              // Self-FK: slot 1 uses NULL (root), slot 2 references slot 1!
              val = slot === 1 ? null : insertedData[tKey]?.[1]?.[parentColUp] ?? null;
            } else if (insertedData[parentKey]?.[slot]?.[parentColUp] !== undefined) {
              val = insertedData[parentKey][slot][parentColUp];
            } else {
              // Circular FK: parent not yet inserted -> insert NULL now and defer UPDATE!
              val = null;
              deferredCircularUpdates.push({
                table: tbl.name,
                tKey,
                slot,
                col: col.name,
                cUp,
                refTableKey: parentKey,
                refColUp: parentColUp,
                pks: tbl.pks,
              });
            }
          } else {
            val = makeSyntheticValue(col, slot);
          }
          rowObj[cUp] = val;
          colNames.push(col.name);
          colVals.push(sqlLit(val));
        }

        insertedData[tKey][slot] = rowObj;
        const insSql = `INSERT INTO ${tbl.name} (${colNames.join(', ')}) VALUES (${colVals.join(', ')});`;
        dbOracle.run(insSql);
        try {
          dbUser.run(insSql);
        } catch (uErr) {
          const cls = classifySqlError(uErr);
          return {
            passed: false,
            status: cls.kind === 'RUNTIME_ERROR' ? 'Syntax / Runtime Error' : 'Wrong Answer',
            summary: `Bảng ${tbl.name} từ chối bản ghi hợp lệ: ${cls.message}`,
            counterexample: {
              title: `Phản ví dụ khi chèn dữ liệu hợp lệ vào ${tbl.name}`,
              sql: insSql,
              oracleBehavior: 'ĐƯỢC CHẤP NHẬN (Hợp lệ)',
              userBehavior: `BỊ TỪ CHỐI (${cls.message})`,
              explanation: 'Lược đồ của bạn có ràng buộc sai (ví dụ: khóa ngoại trỏ nhầm bảng/cột hoặc đặt NOT NULL nhầm lên khóa ngoại vòng/tự tham chiếu).',
            },
            testResults: [{ name: `Chèn dữ liệu hợp lệ vào ${tbl.name}`, passed: false, reason: cls.message }],
            transpiledSql: transpiledUser,
          };
        }
      }
    }

    // Apply deferred circular FK updates (e.g. PHONGBAN.MaTruongPhong -> NHANVIEN.MaNV)
    for (const def of deferredCircularUpdates) {
      const targetVal = insertedData[def.refTableKey]?.[def.slot]?.[def.refColUp];
      if (targetVal === undefined) continue;
      insertedData[def.tKey][def.slot][def.cUp] = targetVal;
      const wherePk = def.pks
        .map((pk) => `${pk} = ${sqlLit(insertedData[def.tKey][def.slot][pk.toUpperCase()])}`)
        .join(' AND ');
      const updSql = `UPDATE ${def.table} SET ${def.col} = ${sqlLit(targetVal)} WHERE ${wherePk};`;
      dbOracle.run(updSql);
      try {
        dbUser.run(updSql);
      } catch (uErr) {
        const cls = classifySqlError(uErr);
        return {
          passed: false,
          status: 'Wrong Answer',
          summary: `Cập nhật khóa ngoại vòng ${def.table}.${def.col} thất bại: ${cls.message}`,
          counterexample: {
            title: `Lỗi khi gắn khóa ngoại vòng ${def.table}.${def.col}`,
            sql: updSql,
            oracleBehavior: 'ĐƯỢC CHẤP NHẬN (Hợp lệ)',
            userBehavior: `BỊ TỪ CHỐI (${cls.message})`,
            explanation: `Kiểm tra lại khóa ngoại ${def.table}.${def.col} tham chiếu đúng bảng & cột chưa.`,
          },
          testResults: [{ name: `Khóa ngoại vòng ${def.table}.${def.col}`, passed: false, reason: cls.message }],
          transpiledSql: transpiledUser,
        };
      }
    }

    // 3. Behavioral Differential Scenarios across all tables (PK, Composite PK, FK, Composite FK, Self-FK, Circular-FK, Delete Restriction)
    const scenarios = [];

    for (const tbl of sortedTables) {
      const tKey = tbl.name.toUpperCase();
      const row1 = insertedData[tKey][1];
      const row2 = insertedData[tKey][2];
      const fkByCol = Object.fromEntries(tbl.fks.map((fk) => [fk.fromCol.toUpperCase(), fk]));
      const pkSetUp = new Set(tbl.pks.map((p) => p.toUpperCase()));

      const buildInsertFromObj = (obj) => {
        const cNames = tbl.columns.map((c) => c.name);
        const cVals = tbl.columns.map((c) => sqlLit(obj[c.name.toUpperCase()]));
        return `INSERT INTO ${tbl.name} (${cNames.join(', ')}) VALUES (${cVals.join(', ')});`;
      };

      // 3a. Exact duplicate PK
      if (tbl.pks.length > 0) {
        const dupObj = { ...row1 };
        for (const col of tbl.columns) {
          const cUp = col.name.toUpperCase();
          if (!pkSetUp.has(cUp) && !fkByCol[cUp]) {
            dupObj[cUp] = makeSyntheticValue(col, 9);
          }
        }
        scenarios.push({
          label: `Kiểm tra trùng Khóa chính bảng ${tbl.name} (${tbl.pks.join(', ')})`,
          sql: buildInsertFromObj(dupObj),
          hintIfMismatch: `Bảng ${tbl.name} chưa khai báo đúng PRIMARY KEY (${tbl.pks.join(', ')}).`,
        });
      }

      // 3b. Partial composite PK overlap (skip if varied column is part of a composite FK that would become invalid)
      const compositeFkCols = new Set();
      for (const fg of tbl.fkGroups) {
        if (fg.pairs.length >= 2) {
          fg.pairs.forEach((p) => compositeFkCols.add(p.fromCol.toUpperCase()));
        }
      }
      if (tbl.pks.length >= 2) {
        for (let idx = 0; idx < tbl.pks.length; idx++) {
          const variedPkUpper = tbl.pks[idx].toUpperCase();
          const partialObj = { ...row1 };
          partialObj[variedPkUpper] = row2[variedPkUpper];
          scenarios.push({
            label: compositeFkCols.has(variedPkUpper)
              ? `Kiểm tra tổ hợp FK/PK bảng ${tbl.name} (đổi cột ${tbl.pks[idx]} sang slot 2)`
              : `Kiểm tra khóa chính tổ hợp bảng ${tbl.name} (chỉ khác cột ${tbl.pks[idx]})`,
            sql: buildInsertFromObj(partialObj),
            hintIfMismatch: compositeFkCols.has(variedPkUpper)
              ? `Kiểm tra khai báo Khóa ngoại tổ hợp (Composite FK) trên bảng ${tbl.name}: cặp cột phải tham chiếu đồng thời bảng cha!`
              : `Bảng ${tbl.name} có khóa chính tổ hợp (${tbl.pks.join(', ')}). Nếu đặt sai PK hoặc thừa UNIQUE đơn lẻ, dòng hợp lệ này sẽ bị chặn nhầm!`,
          });
        }
      }

      // 3c. Orphan Foreign Key Probes for every FK column (including Self-FK and Circular-FK)
      for (const col of tbl.columns) {
        const cUp = col.name.toUpperCase();
        const fkInfo = fkByCol[cUp];

        if (fkInfo) {
          const orphanObj = {};
          for (const c2 of tbl.columns) {
            const c2Up = c2.name.toUpperCase();
            if (c2Up === cUp) {
              orphanObj[c2Up] = c2.type.includes('INT') ? -999999 : '__MA_KHONG_TON_TAI__';
            } else if (fkByCol[c2Up]) {
              orphanObj[c2Up] = row1[c2Up];
            } else {
              orphanObj[c2Up] = makeSyntheticValue(c2, 7);
            }
          }
          scenarios.push({
            label: `Kiểm tra Khóa ngoại ${tbl.name}.${col.name} -> ${fkInfo.refTable}(${fkInfo.toCol})`,
            sql: buildInsertFromObj(orphanObj),
            hintIfMismatch: `Cột ${col.name} của bảng ${tbl.name} chưa khai báo đúng khóa ngoại tham chiếu ${fkInfo.refTable}(${fkInfo.toCol}).`,
          });
        } else if (!pkSetUp.has(cUp)) {
          const freeObj = {};
          let canMakeFreshPk = false;
          for (const c2 of tbl.columns) {
            const c2Up = c2.name.toUpperCase();
            if (pkSetUp.has(c2Up) && !fkByCol[c2Up]) {
              freeObj[c2Up] = makeSyntheticValue(c2, 8);
              canMakeFreshPk = true;
            } else if (c2Up === cUp) {
              freeObj[c2Up] = makeSyntheticValue(c2, 8);
            } else {
              freeObj[c2Up] = row1[c2Up];
            }
          }
          if (canMakeFreshPk) {
            scenarios.push({
              label: `Kiểm tra cột thường ${tbl.name}.${col.name} nhận dữ liệu tự do`,
              sql: buildInsertFromObj(freeObj),
              hintIfMismatch: `Cột ${col.name} của bảng ${tbl.name} bị gắn nhầm khóa ngoại hoặc ràng buộc thừa.`,
            });
          }
        }
      }

      // 3d. Parent row DELETE restriction
      const isReferenced = sortedTables.some((other) =>
        other.fks.some((fk) => fk.refTable.toUpperCase() === tKey)
      );
      if (isReferenced && tbl.pks.length > 0) {
        const wherePk1 = tbl.pks
          .map((pk) => `${pk} = ${sqlLit(row1[pk.toUpperCase()])}`)
          .join(' AND ');
        scenarios.push({
          label: `Kiểm tra chặn xóa dòng cha đang được tham chiếu trên ${tbl.name}`,
          sql: `DELETE FROM ${tbl.name} WHERE ${wherePk1};`,
          hintIfMismatch: `Thiếu ràng buộc khóa ngoại từ bảng con trỏ về ${tbl.name} (hoặc dùng sai tùy chọn ON DELETE).`,
        });
      }
    }

    // 4. Run differential scenarios
    for (let i = 0; i < scenarios.length; i++) {
      const sc = scenarios[i];
      const sp = `sp_ddl_${i}`;
      const oRes = runDdlProbeInSavepoint(dbOracle, sc.sql, allTableNames, sp);
      const uRes = runDdlProbeInSavepoint(dbUser, sc.sql, allTableNames, sp);

      if (uRes.outcome === 'RUNTIME_ERROR') {
        return {
          passed: false,
          status: 'Syntax / Runtime Error',
          summary: `Lỗi thực thi trên lược đồ tại [${sc.label}]: ${uRes.message}`,
          counterexample: {
            title: `Lỗi thực thi tại: ${sc.label}`,
            sql: sc.sql,
            oracleBehavior: oRes.outcome === 'ACCEPTED' ? 'Được chấp nhận' : 'Bị chặn bởi ràng buộc khóa',
            userBehavior: `Lỗi SQL: ${uRes.message}`,
            explanation: sc.hintIfMismatch,
          },
          testResults: [{ name: sc.label, passed: false, reason: uRes.message }],
          transpiledSql: transpiledUser,
        };
      }

      if (uRes.outcome !== oRes.outcome) {
        const oTxt =
          oRes.outcome === 'ACCEPTED'
            ? 'ĐƯỢC CHẤP NHẬN (Hợp lệ)'
            : `BỊ CHẶN (${oRes.subtype === 'FK' ? 'Vi phạm Khóa ngoại' : 'Vi phạm Khóa chính / UNIQUE'})`;
        const uTxt =
          uRes.outcome === 'ACCEPTED'
            ? 'ĐƯỢC CHẤP NHẬN (Cho lọt dữ liệu vi phạm khóa!)'
            : `BỊ CHẶN (${uRes.subtype || 'Chặn nhầm dữ liệu hợp lệ!'})`;

        return {
          passed: false,
          status: 'Wrong Answer',
          summary: `${sc.label}: ${sc.hintIfMismatch}`,
          counterexample: {
            title: `Phản ví dụ tìm được: ${sc.label}`,
            sql: sc.sql,
            oracleBehavior: oTxt,
            userBehavior: uTxt,
            explanation: sc.hintIfMismatch,
          },
          testResults: [
            { name: `Đã khớp ${i} kịch bản trước đó`, passed: true, reason: 'Tương đương đáp án chuẩn.' },
            { name: sc.label, passed: false, reason: sc.hintIfMismatch },
          ],
          transpiledSql: transpiledUser,
        };
      }

      if (oRes.outcome === 'ACCEPTED' && uRes.outcome === 'ACCEPTED') {
        const snapCmp = compareSnapshots(uRes.snap, oRes.snap, allTableNames);
        if (!snapCmp.passed) {
          return {
            passed: false,
            status: 'Wrong Answer',
            summary: snapCmp.reason,
            counterexample: {
              title: `Sai lệch dữ liệu lưu trữ sau thao tác: ${sc.label}`,
              sql: sc.sql,
              oracleBehavior: 'Dữ liệu bảng khớp chuẩn',
              userBehavior: snapCmp.reason,
              explanation: sc.hintIfMismatch,
            },
            testResults: [{ name: sc.label, passed: false, reason: snapCmp.reason }],
            transpiledSql: transpiledUser,
          };
        }
      }
    }

    return {
      passed: true,
      status: 'Accepted',
      summary: `Chính xác tuyệt đối! Lược đồ ${allTableNames.length} bảng đã vượt qua toàn bộ ${scenarios.length + sortedTables.length * 2} tình huống đối chiếu cấu trúc, khóa chính tổ hợp và khóa ngoại.`,
      testResults: [
        {
          name: `Cấu trúc ${allTableNames.length} bảng & toàn bộ thuộc tính`,
          passed: true,
          reason: `Đầy đủ các bảng: ${allTableNames.join(', ')}.`,
        },
        {
          name: `Kiểm thử vi sai hành vi PK đơn/tổ hợp & FK (${scenarios.length} tình huống)`,
          passed: true,
          reason: 'Đồng nhất 100% hành vi nhận/chặn với lược đồ chuẩn.',
        },
      ],
      transpiledSql: transpiledUser,
    };
  } finally {
    dbOracle.close();
    dbUser.close();
  }
}
