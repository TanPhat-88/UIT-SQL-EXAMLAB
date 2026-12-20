/**
 * Master SQL Execution & Differential Auto-Grading Client v2
 * Supports per-question grading AND full 9-question Exam grading (10.0pt scale).
 */

import { transpileTsqlToSqlite } from './tsqlTranspiler.js';
import {
  getSqlEngineUniversal,
  createSandboxDb,
  normalizeCell,
  compareResultSets,
} from './differentialCore.js';
import { gradeCheckDifferential } from './modules/checkDifferential.js';
import { gradeDdlDifferential } from './modules/ddlDifferential.js';
import { gradeTriggerDifferential } from './modules/triggerDifferential.js';
import { gradeSelectDifferential } from './modules/selectDifferential.js';

export { normalizeCell, compareResultSets };

const DEFAULT_TIMEOUT_MS = 3500;

let activeWorker = null;
let reqSeq = 1;
const pendingMap = new Map();

function getOrCreateWorker() {
  if (typeof Worker === 'undefined') return null;
  if (activeWorker) return activeWorker;

  try {
    const workerUrl = new URL('./grader.worker.js', import.meta.url);
    const w = new Worker(workerUrl, { type: 'module' });
    w.onmessage = (ev) => {
      const { reqId, ok, result, error } = ev.data || {};
      const entry = pendingMap.get(reqId);
      if (!entry) return;
      clearTimeout(entry.timer);
      pendingMap.delete(reqId);
      if (ok) entry.resolve(result);
      else entry.reject(new Error(error || 'Worker execution failed'));
    };
    w.onerror = (err) => {
      for (const [, entry] of pendingMap.entries()) {
        clearTimeout(entry.timer);
        entry.reject(new Error(err?.message || 'Worker crashed'));
      }
      pendingMap.clear();
      activeWorker = null;
    };
    activeWorker = w;
    return w;
  } catch {
    return null;
  }
}

function terminateHungWorker() {
  if (activeWorker) {
    try {
      activeWorker.terminate();
    } catch {
      // Ignore
    }
    activeWorker = null;
  }
}

function callWorkerWithTimeout(type, payload, timeoutMs = DEFAULT_TIMEOUT_MS) {
  const worker = getOrCreateWorker();
  if (!worker) return null;

  const reqId = reqSeq++;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      pendingMap.delete(reqId);
      terminateHungWorker();
      for (const [otherId, entry] of pendingMap.entries()) {
        clearTimeout(entry.timer);
        pendingMap.delete(otherId);
        entry.reject(new Error('TIMEOUT'));
      }
      reject(new Error('TIMEOUT'));
    }, timeoutMs);

    pendingMap.set(reqId, { resolve, reject, timer });
    worker.postMessage({ reqId, type, payload });
  });
}

export async function getSqlEngine() {
  const engine = await getSqlEngineUniversal();
  callWorkerWithTimeout('PING', {}, 5000)?.catch(() => {});
  return engine;
}

export async function createConfiguredDb(SQLOverride = null) {
  return createSandboxDb(SQLOverride);
}

export async function gradeQuestionDirect(question, schema, rawUserSql, SQLOverride = null) {
  switch (question.gradingType) {
    case 'CHECK':
      return gradeCheckDifferential(question, schema, rawUserSql, SQLOverride);
    case 'DDL':
      return gradeDdlDifferential(question, rawUserSql, SQLOverride);
    case 'TRIGGER':
      return gradeTriggerDifferential(question, schema, rawUserSql, SQLOverride);
    case 'SELECT':
    default:
      return gradeSelectDifferential(question, schema, rawUserSql, SQLOverride);
  }
}

export async function runUserQueryOnSample(schema, rawUserSql, options = {}) {
  const timeoutMs = options.timeoutMs || DEFAULT_TIMEOUT_MS;
  const workerPromise = callWorkerWithTimeout('RUN_SAMPLE', { schema, rawUserSql }, timeoutMs);

  if (workerPromise) {
    try {
      return await workerPromise;
    } catch (err) {
      if (err.message === 'TIMEOUT') {
        return {
          ok: false,
          error: `Quá thời gian chạy cho phép (${timeoutMs}ms)! Câu lệnh đã bị ngắt tự động — hãy kiểm tra lại đệ quy vô hạn hoặc CROSS JOIN quá lớn.`,
          transpiledSql: transpileTsqlToSqlite(rawUserSql),
          elapsedMs: timeoutMs,
        };
      }
    }
  }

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

export async function gradeQuestion(question, schema, rawUserSql, options = {}) {
  const timeoutMs = options.timeoutMs || DEFAULT_TIMEOUT_MS;
  const workerPromise = callWorkerWithTimeout(
    'GRADE',
    { question, schema, rawUserSql },
    timeoutMs
  );

  if (workerPromise) {
    try {
      return await workerPromise;
    } catch (err) {
      if (err.message === 'TIMEOUT') {
        return {
          passed: false,
          status: 'Time Limit Exceeded',
          summary: `Quá thời gian chấm cho phép (${timeoutMs}ms)! Tiến trình chạy SQL đã được cô lập và ngắt an toàn.`,
          counterexample: {
            title: 'Vượt quá giới hạn thời gian thực thi (Timeout)',
            sql: rawUserSql.trim(),
            oracleBehavior: 'Hoàn thành trong vài mili-giây',
            userBehavior: `Treo quá ${timeoutMs}ms (bị ngắt bởi Sandbox Worker)`,
            explanation:
              'Kiểm tra xem câu lệnh có đệ quy không điểm dừng hoặc kết thiếu điều kiện ON làm bùng nổ tổ hợp dòng không.',
          },
          testResults: [
            {
              name: 'Giới hạn thời gian thực thi Sandbox',
              passed: false,
              reason: `Vượt quá ${timeoutMs}ms`,
            },
          ],
          transpiledSql: transpileTsqlToSqlite(rawUserSql),
        };
      }
    }
  }

  return gradeQuestionDirect(question, schema, rawUserSql);
}

/**
 * Grade all 9 questions of an Exam and compute final UIT score on a 10.0 scale.
 */
export async function gradeFullExam(exam, getCodeForQuestion, onProgress = null) {
  const items = [];
  let earnedPoints = 0;
  let totalPoints = 0;

  for (let i = 0; i < exam.questions.length; i++) {
    const q = exam.questions[i];
    totalPoints += q.points;
    const rawSql = (getCodeForQuestion(q) || '').trim();
    if (onProgress) onProgress(i + 1, exam.questions.length, q);

    if (!rawSql) {
      items.push({
        question: q,
        passed: false,
        earned: 0,
        status: 'Chưa làm',
        summary: 'Chưa nhập bài làm cho câu này.',
        report: null,
      });
      continue;
    }

    const report = await gradeQuestion(q, exam.schema, rawSql);
    const earned = report.passed ? q.points : 0;
    earnedPoints += earned;
    items.push({
      question: q,
      passed: report.passed,
      earned,
      status: report.status,
      summary: report.summary,
      report,
    });
  }

  return {
    examId: exam.id,
    examCode: exam.code,
    earnedPoints: Number(earnedPoints.toFixed(2)),
    totalPoints: Number(totalPoints.toFixed(2)),
    passedCount: items.filter((x) => x.passed).length,
    totalCount: items.length,
    items,
  };
}
