/**
 * Differential Behavioral Grader for SELECT Queries v2
 * Evaluates Student SQL vs Oracle SQL across 6 generated database worlds:
 * 1. Public Sample Dataset (Sample DB)
 * 2. Hidden Edge-Case Dataset (Ties, 0-count groups, Fan-trap, partial divisions, near-miss boundaries)
 * 3. Anti-Hardcode & Reverse-Order Dataset (renames unprotected PKs/FKs safely incl. Self-FK/Circular-FK & reverses row order)
 * 4. Zero-Group & NULL Injection Dataset (schema.zeroInjectSql)
 * 5. Empty Transactions Dataset (clears schema.leafTables)
 * 6. White-Box Connected-Row Boundary Perturbation Datasets (auto-mutates extracted constants {c-1, c, c+1}, dates +-1 day)
 */

import { transpileTsqlToSqlite } from '../tsqlTranspiler.js';
import { extractDifferentialProbes } from '../sqlAstExtractor.js';
import { createSandboxDb, compareResultSets } from '../differentialCore.js';

function sqlLit(v) {
  if (v === null || v === undefined) return 'NULL';
  if (typeof v === 'number') return Number.isFinite(v) ? String(v) : '0';
  return `'${String(v).replace(/'/g, "''")}'`;
}

function runSelectOnDb(db, transpiledSql) {
  try {
    const res = db.exec(transpiledSql);
    if (!res || res.length === 0) {
      const stmt = db.prepare(transpiledSql);
      const cols = stmt.getColumnNames();
      stmt.free();
      return { ok: true, table: { columns: cols, values: [] } };
    }
    return { ok: true, table: res[res.length - 1] };
  } catch (err) {
    return { ok: false, error: err.message || String(err) };
  }
}

function applyAntiHardcodeAndReverseOrder(db, schema, protectedStringsSet) {
  db.run('PRAGMA foreign_keys = OFF;');
  try {
    const idRenameMap = new Map();

    // Pass 1: Collect single-column string PK values across tables
    for (const tbl of schema.tables) {
      const pks = tbl.columns.filter((c) => c.pk && !c.fk);
      if (pks.length !== 1) continue;
      const pkCol = pks[0];
      if (!/char|text/i.test(pkCol.type)) continue;

      const res = db.exec(`SELECT ${pkCol.name} FROM ${tbl.name};`);
      if (!res.length) continue;

      res[0].values.forEach((r, idx) => {
        const oldId = r[0];
        if (typeof oldId !== 'string') return;
        if (protectedStringsSet.has(oldId) || protectedStringsSet.has(oldId.toUpperCase())) return;
        const revTag = String(99 - (idx % 90)).padStart(2, '0');
        const prefix = oldId.slice(0, 2);
        idRenameMap.set(`${tbl.name.toUpperCase()}.${pkCol.name.toUpperCase()}:${oldId}`, `${prefix}X${revTag}`);
      });
    }

    // Pass 2: Apply renames to PKs AND all referencing FKs (including Self-FK & Circular-FK!)
    for (const tbl of schema.tables) {
      for (const col of tbl.columns) {
        let mapPrefix = null;
        if (col.pk && !col.fk) {
          mapPrefix = `${tbl.name.toUpperCase()}.${col.name.toUpperCase()}:`;
        } else if (col.fk) {
          const m = col.fk.match(/^([A-Za-z0-9_]+)\(([A-Za-z0-9_]+)\)$/);
          if (m) {
            mapPrefix = `${m[1].toUpperCase()}.${m[2].toUpperCase()}:`;
          }
        }
        if (!mapPrefix) continue;

        const relevantRenames = [];
        for (const [k, newVal] of idRenameMap.entries()) {
          if (k.startsWith(mapPrefix)) {
            relevantRenames.push([k.slice(mapPrefix.length), newVal]);
          }
        }
        if (!relevantRenames.length) continue;

        for (const [oldVal, newVal] of relevantRenames) {
          db.run(`UPDATE ${tbl.name} SET ${col.name} = ${sqlLit('__TMP_' + newVal)} WHERE ${col.name} = ${sqlLit(oldVal)};`);
        }
        for (const [, newVal] of relevantRenames) {
          db.run(`UPDATE ${tbl.name} SET ${col.name} = ${sqlLit(newVal)} WHERE ${col.name} = ${sqlLit('__TMP_' + newVal)};`);
        }
      }

      // Reverse physical row order to catch missing ORDER BY
      const allRows = db.exec(`SELECT * FROM ${tbl.name};`);
      if (allRows.length && allRows[0].values.length > 1) {
        const cols = allRows[0].columns;
        const revVals = [...allRows[0].values].reverse();
        db.run(`DELETE FROM ${tbl.name};`);
        const placeholders = cols.map(() => '?').join(', ');
        const stmt = db.prepare(`INSERT INTO ${tbl.name} (${cols.join(', ')}) VALUES (${placeholders});`);
        for (const row of revVals) stmt.run(row);
        stmt.free();
      }
    }
  } finally {
    db.run('PRAGMA foreign_keys = ON;');
  }
}

function applyZeroGroupAndNullInjection(db, schema) {
  if (!schema.zeroInjectSql) return;
  try {
    db.run(transpileTsqlToSqlite(schema.zeroInjectSql));
  } catch {
    // Ignore duplicate PK if already in hidden seed
  }
}

function applyEmptyLeafTransactions(db, schema) {
  const leafTables = Array.isArray(schema.leafTables)
    ? schema.leafTables
    : schema.tables.slice(-2).map((t) => t.name).reverse();
  for (const tbl of leafTables) {
    try {
      db.run(`DELETE FROM ${tbl};`);
    } catch {
      // Ignore if FK still references
    }
  }
}

function generateBoundaryPerturbationSuites(question, schema, dbSample, probes) {
  const suites = [];
  const mentionedUpper = new Set(probes.identifiers.map((x) => x.toUpperCase()));
  const skipCols = new Set((schema.derivedColumns || []).map((c) => c.toUpperCase()));

  const orderColsUpper = new Set();
  if (question.ordered) {
    const orderMatch = question.solutionSql.match(/ORDER\s+BY\s+([\s\S]+?)(?:;|$)/i);
    if (orderMatch) {
      const idMatches = orderMatch[1].match(/\b[A-Za-z_][A-Za-z0-9_]*\b/g) || [];
      idMatches.forEach((tok) => orderColsUpper.add(tok.toUpperCase()));
    }
  }

  for (const tbl of schema.tables) {
    const pkCols = tbl.columns.filter((c) => c.pk);
    if (pkCols.length === 0) continue;

    const rowsRes = dbSample.exec(`SELECT * FROM ${tbl.name} LIMIT 1;`);
    if (!rowsRes.length || !rowsRes[0].values.length) continue;
    const colNames = rowsRes[0].columns;
    const colIdx = Object.fromEntries(colNames.map((n, i) => [n.toUpperCase(), i]));

    for (const col of tbl.columns) {
      const cUp = col.name.toUpperCase();
      if (col.pk || col.fk) continue;
      if (!mentionedUpper.has(cUp)) continue;
      if (skipCols.has(cUp)) continue;
      if (question.ordered && orderColsUpper.has(cUp)) continue;

      const tLow = col.type.toLowerCase();
      const targetRow = rowsRes[0].values[0];
      const wherePk = pkCols
        .map((pk) => `${pk.name} = ${sqlLit(targetRow[colIdx[pk.name.toUpperCase()]])}`)
        .join(' AND ');

      if (
        tLow.includes('int') ||
        tLow.includes('float') ||
        tLow.includes('real') ||
        tLow.includes('money') ||
        tLow.includes('numeric')
      ) {
        const isFloat = tLow.includes('float') || tLow.includes('real');
        const candidateValues = new Set();
        for (const num of probes.numbers) {
          if (tLow.includes('money') && num >= 1980 && num <= 2030) continue;
          if (isFloat) {
            candidateValues.add(Number((num - 0.01).toFixed(4)));
            candidateValues.add(Number(num.toFixed(4)));
            candidateValues.add(Number((num + 0.01).toFixed(4)));
          } else {
            candidateValues.add(Math.round(num) - 1);
            candidateValues.add(Math.round(num));
            candidateValues.add(Math.round(num) + 1);
          }
        }
        for (const val of [...candidateValues].slice(0, 6)) {
          suites.push({
            name: `Đột biến biên: ${tbl.name}.${col.name} = ${val}`,
            patchSql: `UPDATE ${tbl.name} SET ${col.name} = ${sqlLit(val)} WHERE ${wherePk};`,
            focusDesc: `Gán ${tbl.name}.${col.name} = ${val} (${wherePk})`,
          });
        }
        continue;
      }

      if (tLow.includes('date') || tLow.includes('time')) {
        for (const dVal of probes.dateProbes.slice(0, 6)) {
          suites.push({
            name: `Đột biến biên ngày: ${tbl.name}.${col.name} = '${dVal}'`,
            patchSql: `UPDATE ${tbl.name} SET ${col.name} = ${sqlLit(dVal)} WHERE ${wherePk};`,
            focusDesc: `Gán ${tbl.name}.${col.name} = '${dVal}' (${wherePk})`,
          });
        }
        continue;
      }

      if (probes.userOnlyStrings.length > 0) {
        for (const uStr of probes.userOnlyStrings.slice(0, 3)) {
          suites.push({
            name: `Thử chuỗi từ code của bạn: ${tbl.name}.${col.name} = '${uStr}'`,
            patchSql: `UPDATE ${tbl.name} SET ${col.name} = ${sqlLit(uStr)} WHERE ${wherePk};`,
            focusDesc: `Gán ${tbl.name}.${col.name} = N'${uStr}' (${wherePk})`,
          });
        }
      }
    }
  }

  return suites.slice(0, 16);
}

export async function gradeSelectDifferential(question, schema, rawUserSql, SQLOverride = null) {
  const transpiledUser = transpileTsqlToSqlite(rawUserSql);
  if (!transpiledUser) {
    return {
      passed: false,
      status: 'Empty Error',
      summary: 'Bạn chưa nhập câu truy vấn SQL.',
      testResults: [],
    };
  }

  if (/^\s*(?:DROP|ALTER|CREATE|INSERT|UPDATE|DELETE)\b/i.test(transpiledUser)) {
    return {
      passed: false,
      status: 'Invalid Statement',
      summary: 'Câu hỏi này yêu cầu viết câu truy vấn dữ liệu (SELECT / WITH ... SELECT), không dùng lệnh thay đổi dữ liệu.',
      testResults: [],
    };
  }

  const transpiledOracle = transpileTsqlToSqlite(question.solutionSql);
  const baseDdl = transpileTsqlToSqlite(schema.ddlSql);
  const sampleSeed = transpileTsqlToSqlite(schema.sampleSeedSql);
  const hiddenSeed = transpileTsqlToSqlite(schema.hiddenSeedSql || schema.sampleSeedSql);

  const probes = extractDifferentialProbes([question.solutionSql], rawUserSql);

  const protectedStrings = new Set(probes.oracleStrings);
  for (const s of probes.oracleStrings) protectedStrings.add(s.toUpperCase());
  const promptQuotes = question.prompt.match(/['‘’“”"]([^'‘’“”"]+)['‘’“”"]/g) || [];
  for (const pq of promptQuotes) {
    const clean = pq.slice(1, -1).trim();
    protectedStrings.add(clean);
    protectedStrings.add(clean.toUpperCase());
  }

  let perturbationSuites = [];
  const dbInspect = await createSandboxDb(SQLOverride);
  try {
    dbInspect.run(baseDdl);
    dbInspect.run(sampleSeed);
    perturbationSuites = generateBoundaryPerturbationSuites(question, schema, dbInspect, probes);
  } finally {
    dbInspect.close();
  }

  const worlds = [
    {
      name: '1. Bộ dữ liệu mẫu (Sample DB)',
      category: 'Dữ liệu mẫu công khai',
      setupFn: (db) => db.run(sampleSeed),
      scenarioDesc: 'Chạy trên bộ dữ liệu mẫu công khai.',
    },
    {
      name: '2. Bộ dữ liệu bẫy & đồng hạng (Hidden Edge-Case DB)',
      category: 'Dữ liệu bẫy & đồng hạng',
      setupFn: (db) => db.run(hiddenSeed),
      scenarioDesc: 'Chạy trên bộ dữ liệu ẩn có đồng hạng WITH TIES, nhóm 0 phần tử, Fan-trap và phép chia thiếu 1 phần tử.',
    },
    {
      name: '3. Bộ dữ liệu đổi mã & đảo thứ tự (Anti-Hardcode & Order Check)',
      category: 'Chống gài cứng mã & Kiểm tra ORDER BY',
      setupFn: (db) => {
        db.run(hiddenSeed);
        applyAntiHardcodeAndReverseOrder(db, schema, protectedStrings);
        if (question.ordered) {
          db.run('PRAGMA reverse_unordered_selects = ON;');
        }
      },
      scenarioDesc: 'Đổi toàn bộ mã định danh không cố định và đảo chiều quét B-Tree (bắt lỗi hardcode hoặc thiếu ORDER BY).',
    },
    {
      name: '4. Bộ dữ liệu tiêm nhóm rỗng & NULL (LEFT JOIN / NULL Stress)',
      category: 'Kiểm tra nhóm 0 phần tử & giá trị NULL',
      setupFn: (db) => {
        db.run(hiddenSeed);
        applyZeroGroupAndNullInjection(db, schema);
      },
      scenarioDesc: 'Tiêm thêm bản ghi cha chưa có giao dịch con và giá trị NULL (bắt lỗi INNER JOIN, COUNT(*), thiếu ISNULL).',
    },
    {
      name: '5. Bộ dữ liệu giao dịch rỗng (Empty Transactions Check)',
      category: 'Kiểm tra tập giao dịch rỗng',
      setupFn: (db) => {
        db.run(sampleSeed);
        applyEmptyLeafTransactions(db, schema);
      },
      scenarioDesc: 'Xóa rỗng bảng giao dịch lá, giữ bảng danh mục để kiểm tra xử lý tập rỗng.',
    },
    ...perturbationSuites.map((ps, idx) => ({
      name: `Biên #${idx + 1}: ${ps.name}`,
      category: 'Tự sinh đột biến mốc biên',
      setupFn: (db) => {
        db.run(sampleSeed);
        db.run(ps.patchSql);
      },
      scenarioDesc: ps.focusDesc,
      patchSql: ps.patchSql,
    })),
  ];

  const summaryTestResults = [];
  let boundaryPassCount = 0;

  for (let wIdx = 0; wIdx < worlds.length; wIdx++) {
    const world = worlds[wIdx];
    const dbOracle = await createSandboxDb(SQLOverride);
    const dbUser = await createSandboxDb(SQLOverride);

    try {
      dbOracle.run(baseDdl);
      world.setupFn(dbOracle);

      dbUser.run(baseDdl);
      world.setupFn(dbUser);

      const oracleOut = runSelectOnDb(dbOracle, transpiledOracle);
      if (!oracleOut.ok) continue;

      const userOut = runSelectOnDb(dbUser, transpiledUser);
      if (!userOut.ok) {
        return {
          passed: false,
          status: 'Syntax / Runtime Error',
          summary: `Lỗi cú pháp / thực thi SQL: ${userOut.error}`,
          counterexample: {
            title: `Lỗi thực thi SQL trên [${world.name}]`,
            focus: world.scenarioDesc,
            sql: world.patchSql || '-- Chạy câu truy vấn SELECT của bạn',
            oracleBehavior: `Trả về ${oracleOut.table.values.length} dòng hợp lệ`,
            userBehavior: `Lỗi SQL: ${userOut.error}`,
            explanation: 'Kiểm tra lại tên cột, bí danh bảng (alias), cú pháp GROUP BY, HAVING hoặc hàm SQL.',
          },
          testResults: [
            ...summaryTestResults,
            { name: world.name, passed: false, reason: `Lỗi SQL: ${userOut.error}`, expected: oracleOut.table, actual: null },
          ],
          transpiledSql: transpiledUser,
        };
      }

      const cmp = compareResultSets(userOut.table, oracleOut.table, Boolean(question.ordered));
      if (!cmp.passed) {
        return {
          passed: false,
          status: 'Wrong Answer',
          summary: `Phát hiện sai lệch tại [${world.name}]: ${cmp.reason}`,
          counterexample: {
            title: `Phản ví dụ tìm được (${world.category})`,
            focus: world.scenarioDesc,
            sql: world.patchSql || null,
            oracleBehavior: `Trả về ${oracleOut.table.values.length} dòng chuẩn`,
            userBehavior: cmp.reason,
            explanation:
              wIdx === 2
                ? 'Truy vấn bị sai khi đổi mã hoặc đảo thứ tự lưu trữ (kiểm tra gài cứng mã hoặc thiếu ORDER BY).'
                : wIdx === 3
                ? 'Truy vấn xử lý sai với đối tượng có số lượng = 0 hoặc giá trị NULL (kiểm tra LEFT JOIN, điều kiện ở ON vs WHERE, COUNT(PK), ISNULL).'
                : world.patchSql
                ? 'Truy vấn bị lệch ngay tại mốc giá trị biên (kiểm tra > vs >=, < vs <=, hoặc khoảng ngày/năm).'
                : 'Tập kết quả trả về chưa khớp với yêu cầu đề bài.',
          },
          testResults: [
            ...summaryTestResults,
            { name: world.name, passed: false, reason: cmp.reason, expected: oracleOut.table, actual: userOut.table },
          ],
          transpiledSql: transpiledUser,
        };
      }

      if (wIdx < 5) {
        summaryTestResults.push({
          name: world.name,
          passed: true,
          reason: `Khớp 100% (${oracleOut.table.values.length} dòng).`,
          expected: wIdx <= 1 ? oracleOut.table : undefined,
          actual: wIdx <= 1 ? userOut.table : undefined,
        });
      } else {
        boundaryPassCount++;
      }
    } finally {
      dbOracle.close();
      dbUser.close();
    }
  }

  if (boundaryPassCount > 0) {
    summaryTestResults.push({
      name: `6. Đột biến mốc biên tự sinh (${boundaryPassCount} CSDL quanh mốc đề & code của bạn)`,
      passed: true,
      reason: 'Đồng nhất kết quả trên toàn bộ phép thử biên số học, ngày tháng & chuỗi.',
    });
  }

  return {
    passed: true,
    status: 'Accepted',
    summary: `Xuất sắc! Truy vấn vượt qua toàn bộ ${5 + boundaryPassCount} kịch bản CSDL đối chiếu (Mẫu, Bẫy ẩn, Chống Hardcode, Nhóm rỗng/NULL, Giao dịch rỗng & ${boundaryPassCount} phép đột biến biên).`,
    testResults: summaryTestResults,
    transpiledSql: transpiledUser,
  };
}
