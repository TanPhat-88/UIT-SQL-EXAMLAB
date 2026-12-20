/**
 * Isolated Web Worker for SQL Execution & Differential Auto-Grading
 */

import { transpileTsqlToSqlite } from './tsqlTranspiler.js';
import { getSqlEngineUniversal, createSandboxDb } from './differentialCore.js';
import { gradeCheckDifferential } from './modules/checkDifferential.js';
import { gradeDdlDifferential } from './modules/ddlDifferential.js';
import { gradeTriggerDifferential } from './modules/triggerDifferential.js';
import { gradeSelectDifferential } from './modules/selectDifferential.js';

async function handleRunSample(schema, rawUserSql) {
  const start = performance.now();
  const db = await createSandboxDb();
  try {
    db.run(transpileTsqlToSqlite(schema.ddlSql));
    if (schema.sampleSeedSql) {
      db.run(transpileTsqlToSqlite(schema.sampleSeedSql));
    }
    const transpiledSql = transpileTsqlToSqlite(rawUserSql);
    if (!transpiledSql) {
      return {
        ok: false,
        error: 'Vui lòng nhập câu lệnh SQL trước khi chạy.',
        transpiledSql: '',
        elapsedMs: Math.round(performance.now() - start),
      };
    }
    const results = db.exec(transpiledSql);
    return {
      ok: true,
      results,
      transpiledSql,
      elapsedMs: Math.round(performance.now() - start),
    };
  } catch (err) {
    return {
      ok: false,
      error: err.message || String(err),
      transpiledSql: transpileTsqlToSqlite(rawUserSql),
      elapsedMs: Math.round(performance.now() - start),
    };
  } finally {
    db.close();
  }
}

async function handleGrade(question, schema, rawUserSql) {
  switch (question.gradingType) {
    case 'CHECK':
      return gradeCheckDifferential(question, schema, rawUserSql);
    case 'DDL':
      return gradeDdlDifferential(question, rawUserSql);
    case 'TRIGGER':
      return gradeTriggerDifferential(question, schema, rawUserSql);
    case 'SELECT':
    default:
      return gradeSelectDifferential(question, schema, rawUserSql);
  }
}

self.onmessage = async (event) => {
  const { reqId, type, payload } = event.data || {};
  try {
    if (type === 'PING') {
      await getSqlEngineUniversal();
      self.postMessage({ reqId, ok: true, result: { ready: true } });
      return;
    }
    if (type === 'RUN_SAMPLE') {
      const result = await handleRunSample(payload.schema, payload.rawUserSql);
      self.postMessage({ reqId, ok: true, result });
      return;
    }
    if (type === 'GRADE') {
      const result = await handleGrade(payload.question, payload.schema, payload.rawUserSql);
      self.postMessage({ reqId, ok: true, result });
      return;
    }
    self.postMessage({ reqId, ok: false, error: `Unknown worker message type: ${type}` });
  } catch (err) {
    self.postMessage({ reqId, ok: false, error: err?.message || String(err) });
  }
};
