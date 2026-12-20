/**
 * Multi-Oracle Differential Behavioral Grader for TRIGGER Questions v2
 * Fully data-driven across all 32 exams (LT01-LT12 + HC01-HC20):
 * - Supports T-SQL triggers (inserted / deleted, IF EXISTS, ROLLBACK, RAISERROR, THROW, RETURN, UPDATE) & Native SQLite triggers
 * - Supports Multi-Oracle (question.alternateOracleSqls) for questions accepting both Check+ROLLBACK and Auto-UPDATE schools
 * - Strictly separates TriggerAbortSignal from TriggerRuntimeError
 * - Compares BOTH accept/rollback outcome AND full post-transaction DB snapshots across all 6 tables!
 */

import { transpileTsqlToSqlite } from '../tsqlTranspiler.js';
import {
  createSandboxDb,
  classifySqlError,
  snapshotDatabase,
  compareSnapshots,
  parseTsqlTrigger,
  runDmlWithTrigger,
} from '../differentialCore.js';

function compileTriggerMeta(rawSql) {
  const isNativeSqlite =
    /\bCREATE\s+TRIGGER\b/i.test(rawSql) &&
    /\b(?:BEFORE|AFTER|INSTEAD\s+OF)\s+(?:INSERT|UPDATE|DELETE)\s+ON\b/i.test(rawSql) &&
    !/\binserted\b|\bdeleted\b/i.test(rawSql);

  if (isNativeSqlite) {
    return { isNativeSqlite: true, rawSql };
  }

  const parsed = parseTsqlTrigger(rawSql);
  if (!parsed) return null;
  return { isNativeSqlite: false, parsed, rawSql };
}

function getOracleTriggerSqls(question) {
  const oracles = [question.solutionSql];
  if (Array.isArray(question.alternateOracleSqls)) {
    oracles.push(...question.alternateOracleSqls);
  }
  return oracles;
}

async function executeTriggerScenario(schema, seedSql, triggerMeta, actions, allTableNames, SQLOverride) {
  const db = await createSandboxDb(SQLOverride);
  try {
    db.run(transpileTsqlToSqlite(schema.ddlSql));
    if (seedSql) {
      db.run(transpileTsqlToSqlite(seedSql));
    }

    if (triggerMeta.isNativeSqlite) {
      try {
        db.run(transpileTsqlToSqlite(triggerMeta.rawSql, { mergeAlter: false }));
      } catch (compileErr) {
        return { outcome: 'RUNTIME_ERROR', message: `Lỗi biên dịch Trigger: ${compileErr.message}` };
      }
    }

    for (const act of actions) {
      try {
        runDmlWithTrigger(db, triggerMeta, act);
      } catch (err) {
        const cls = classifySqlError(err, { allowUserRaiseAbort: triggerMeta.isNativeSqlite });
        if (cls.kind === 'CONSTRAINT_REJECT') {
          return {
            outcome: 'REJECTED',
            message: cls.message,
            snap: snapshotDatabase(db, allTableNames),
          };
        }
        return {
          outcome: 'RUNTIME_ERROR',
          message: cls.message,
        };
      }
    }

    return {
      outcome: 'ACCEPTED',
      message: 'Thực thi thành công',
      snap: snapshotDatabase(db, allTableNames),
    };
  } finally {
    db.close();
  }
}

export async function gradeTriggerDifferential(question, schema, rawUserSql, SQLOverride = null) {
  if (!rawUserSql || !rawUserSql.trim()) {
    return {
      passed: false,
      status: 'Empty Error',
      summary: 'Bạn chưa nhập câu lệnh CREATE TRIGGER.',
      testResults: [],
    };
  }

  const userMeta = compileTriggerMeta(rawUserSql);
  if (!userMeta) {
    return {
      passed: false,
      status: 'Syntax Error',
      summary:
        'Cú pháp CREATE TRIGGER chưa hợp lệ. Hãy dùng chuẩn T-SQL (CREATE TRIGGER Ten ON Bang FOR INSERT/UPDATE/DELETE AS ...) hoặc chuẩn SQLite.',
      testResults: [],
    };
  }

  const oracleSqlList = getOracleTriggerSqls(question);
  const oracleMetas = oracleSqlList.map(compileTriggerMeta).filter(Boolean);
  const scenarios = (question.triggerTests || []).map((tc) => ({
    category: tc.category || 'Kịch bản nghiệp vụ & Multi-row',
    label: tc.name,
    seedSql: tc.seedSql || null,
    actions: tc.actions,
  }));
  const allTableNames = schema.tables.map((t) => t.name);

  if (scenarios.length === 0) {
    return {
      passed: false,
      status: 'Internal Error',
      summary: 'Chưa cấu hình kịch bản test cho câu Trigger này.',
      testResults: [],
    };
  }

  const oracleTrackers = oracleMetas.map((_, idx) => ({
    oracleIdx: idx,
    mismatches: [],
  }));

  const perScenarioSummary = [];

  for (let i = 0; i < scenarios.length; i++) {
    const sc = scenarios[i];
    const seed = sc.seedSql || schema.sampleSeedSql;

    const userRes = await executeTriggerScenario(
      schema,
      seed,
      userMeta,
      sc.actions,
      allTableNames,
      SQLOverride
    );

    if (userRes.outcome === 'RUNTIME_ERROR') {
      return {
        passed: false,
        status: 'Syntax / Runtime Error',
        summary: `Lỗi thực thi bên trong Trigger: ${userRes.message}`,
        counterexample: {
          title: `Lỗi code Trigger khi chạy: ${sc.label}`,
          sql: sc.actions.join('\n'),
          oracleBehavior: 'Thực thi an toàn (không lỗi cú pháp / tên cột)',
          userBehavior: `Lỗi Runtime: ${userRes.message}`,
          explanation: 'Máy chấm phát hiện lỗi cú pháp hoặc sai tên bảng/cột bên trong thân Trigger (không được tính là chặn đúng).',
        },
        testResults: [
          ...perScenarioSummary,
          { name: sc.label, passed: false, reason: userRes.message },
        ],
        transpiledSql: rawUserSql.trim(),
      };
    }

    let anyMatchedHere = false;
    for (const tracker of oracleTrackers) {
      if (tracker.mismatches.length > 0) continue;

      const oracleRes = await executeTriggerScenario(
        schema,
        seed,
        oracleMetas[tracker.oracleIdx],
        sc.actions,
        allTableNames,
        SQLOverride
      );

      if (oracleRes.outcome === 'RUNTIME_ERROR') {
        tracker.mismatches.push({
          scenarioIndex: i,
          scenario: sc,
          oracleRes,
          userRes,
          kind: 'ORACLE_ERROR',
        });
        continue;
      }

      if (userRes.outcome !== oracleRes.outcome) {
        tracker.mismatches.push({
          scenarioIndex: i,
          scenario: sc,
          oracleRes,
          userRes,
          kind: 'OUTCOME_MISMATCH',
        });
        continue;
      }

      const snapDiff = compareSnapshots(userRes.snap, oracleRes.snap, allTableNames);
      if (!snapDiff.passed) {
        tracker.mismatches.push({
          scenarioIndex: i,
          scenario: sc,
          oracleRes,
          userRes,
          kind: 'STATE_MISMATCH',
          snapDiff,
        });
      } else {
        anyMatchedHere = true;
      }
    }

    if (anyMatchedHere) {
      perScenarioSummary.push({
        name: sc.label,
        passed: true,
        reason: userRes.outcome === 'ACCEPTED' ? 'Chấp nhận & cập nhật DB chuẩn xác.' : 'Chặn & ROLLBACK đúng quy định.',
      });
    }

    if (oracleTrackers.every((t) => t.mismatches.length > 0)) {
      break;
    }
  }

  const matchedOracle = oracleTrackers.find((t) => t.mismatches.length === 0);
  if (matchedOracle) {
    return {
      passed: true,
      status: 'Accepted',
      summary: `Xuất sắc! Hành vi và toàn bộ snapshot CSDL sau thực thi của Trigger khớp 100% qua ${scenarios.length} kịch bản (biên, đơn dòng, đa dòng batch & xóa/rollback).`,
      testResults: perScenarioSummary,
      transpiledSql: rawUserSql.trim(),
    };
  }

  oracleTrackers.sort((a, b) => b.mismatches[0].scenarioIndex - a.mismatches[0].scenarioIndex);
  const bestFail = oracleTrackers[0].mismatches[0];
  const sc = bestFail.scenario;

  if (bestFail.kind === 'OUTCOME_MISMATCH') {
    const oTxt =
      bestFail.oracleRes.outcome === 'ACCEPTED'
        ? 'CHO PHÉP giao dịch thành công'
        : 'CHẶN & ROLLBACK giao dịch vi phạm';
    const uTxt =
      bestFail.userRes.outcome === 'ACCEPTED'
        ? 'CHO PHÉP (Không chặn dữ liệu vi phạm!)'
        : 'CHẶN & ROLLBACK (Chặn nhầm giao dịch hợp lệ!)';

    return {
      passed: false,
      status: 'Wrong Answer',
      summary: `Sai hành vi tại [${sc.label}]: Đáp án chuẩn ${oTxt}, nhưng Trigger của bạn ${uTxt}.`,
      counterexample: {
        title: `Phản ví dụ tìm được (${sc.category})`,
        focus: sc.label,
        sql: sc.actions.join('\n'),
        oracleBehavior: oTxt,
        userBehavior: uTxt,
        explanation:
          bestFail.userRes.outcome === 'ACCEPTED'
            ? 'Trigger của bạn chưa bắt được trường hợp vi phạm này (kiểm tra điều kiện IF EXISTS, dấu biên, xử lý đa dòng hoặc sự kiện FOR INSERT/UPDATE/DELETE).'
            : 'Trigger của bạn chặn nhầm thao tác hợp lệ (kiểm tra ngược dấu, thiếu loại trừ chính bản ghi đang sửa hoặc thiếu điều kiện trạng thái).',
      },
      testResults: [
        ...perScenarioSummary,
        { name: `Phản ví dụ: ${sc.label}`, passed: false, reason: `Chuẩn: ${oTxt} ≠ Bạn: ${uTxt}` },
      ],
      transpiledSql: rawUserSql.trim(),
    };
  }

  const diff = bestFail.snapDiff || { table: '?', reason: bestFail.oracleRes?.message || 'Lỗi đối chiếu' };
  return {
    passed: false,
    status: 'Wrong Answer',
    summary: `Sai dữ liệu sau khi Trigger chạy tại [${sc.label}]: ${diff.reason}`,
    counterexample: {
      title: `Phản ví dụ sai lệch dữ liệu (${sc.category})`,
      focus: `${sc.label} → Bảng ${diff.table}`,
      sql: sc.actions.join('\n'),
      oracleBehavior: `Bảng ${diff.table} được cập nhật đầy đủ, chính xác`,
      userBehavior: diff.reason,
      explanation:
        'Kiểm tra xem bạn có dùng biến đơn (@var) bỏ sót dòng khi xử lý batch nhiều dòng, quên ISNULL(SUM(...), 0) khi xóa hết chi tiết, hoặc quên cập nhật cột phụ liên quan không.',
    },
    testResults: [
      ...perScenarioSummary,
      {
        name: `Phản ví dụ dữ liệu: ${sc.label}`,
        passed: false,
        reason: diff.reason,
        expected: diff.oracleTable,
        actual: diff.userTable,
      },
    ],
    transpiledSql: rawUserSql.trim(),
  };
}
