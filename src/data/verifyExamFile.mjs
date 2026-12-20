/**
 * Automated Node.js Verifier for Exam Data Files (runs real sql.js WebAssembly + Differential Grader v2)
 * Usage: node src/data/verifyExamFile.mjs src/data/exams/lt01_04.js
 * Or verify all: node src/data/verifyExamFile.mjs --all
 */

import path from 'path';
import { pathToFileURL } from 'url';
import { getSqlEngineUniversal, createSandboxDb } from '../engine/differentialCore.js';
import { transpileTsqlToSqlite } from '../engine/tsqlTranspiler.js';
import { gradeQuestionDirect } from '../engine/sqlGrader.js';

async function verifyExamList(exams, SQL) {
  let totalQ = 0;
  let passedQ = 0;
  const failures = [];

  for (const exam of exams) {
    const schema = exam.schema;
    // 1. Validate points sum = 10.0 & 9 questions
    const sumPts = exam.questions.reduce((s, q) => s + q.points, 0);
    if (exam.questions.length !== 9 || Math.abs(sumPts - 10) > 1e-6) {
      failures.push(`[${exam.code}] Expected 9 questions summing to 10.0 pts, got ${exam.questions.length} (${sumPts})`);
    }

    // 2. Validate sampleSeedSql, hiddenSeedSql, zeroInjectSql execute cleanly with FK ON
    for (const [label, seed] of [
      ['sampleSeedSql', schema.sampleSeedSql],
      ['hiddenSeedSql', schema.hiddenSeedSql],
    ]) {
      const db = await createSandboxDb(SQL);
      try {
        db.run(transpileTsqlToSqlite(schema.ddlSql));
        if (!seed || !seed.trim()) throw new Error(`Missing ${label}`);
        db.run(transpileTsqlToSqlite(seed));
        if (label === 'hiddenSeedSql' && schema.zeroInjectSql) {
          db.run(transpileTsqlToSqlite(schema.zeroInjectSql));
        }
      } catch (e) {
        failures.push(`[${exam.code}] ${label} FAILED: ${e.message}`);
      } finally {
        db.close();
      }
    }

    // 3. Verify every question's Oracle solutionSql & non-empty SELECT results
    for (const q of exam.questions) {
      totalQ++;
      try {
        const report = await gradeQuestionDirect(q, schema, q.solutionSql, SQL);
        if (!report.passed) {
          failures.push(`[${exam.code} - ${q.qNum} (${q.id})] Oracle FAILED: ${report.summary}`);
          continue;
        }

        // Also test alternateOracleSqls if provided
        if (Array.isArray(q.alternateOracleSqls)) {
          for (let aIdx = 0; aIdx < q.alternateOracleSqls.length; aIdx++) {
            const altRep = await gradeQuestionDirect(q, schema, q.alternateOracleSqls[aIdx], SQL);
            if (!altRep.passed) {
              failures.push(`[${exam.code} - ${q.qNum} (${q.id})] Alternate Oracle #${aIdx + 1} FAILED: ${altRep.summary}`);
            }
          }
        }

        // Check SELECT returns >= 1 row on Sample DB AND Hidden DB
        if (q.gradingType === 'SELECT') {
          for (const [label, seed] of [
            ['Sample', schema.sampleSeedSql],
            ['Hidden', schema.hiddenSeedSql],
          ]) {
            const db = await createSandboxDb(SQL);
            try {
              db.run(transpileTsqlToSqlite(schema.ddlSql));
              db.run(transpileTsqlToSqlite(seed));
              const res = db.exec(transpileTsqlToSqlite(q.solutionSql));
              const rowCount = res.length ? res[res.length - 1].values.length : 0;
              if (rowCount === 0) {
                failures.push(`[${exam.code} - ${q.qNum} (${q.id})] Returns 0 rows on ${label} DB!`);
              }
            } finally {
              db.close();
            }
          }
        }

        // Check TRIGGER has at least 5 scenarios
        if (q.gradingType === 'TRIGGER' && (!q.triggerTests || q.triggerTests.length < 5)) {
          failures.push(`[${exam.code} - ${q.qNum} (${q.id})] Trigger needs >= 5 triggerTests (got ${q.triggerTests?.length || 0})`);
        }

        // Check CHECK has at least 4 hand-written tests
        if (q.gradingType === 'CHECK' && (!q.checkTests || q.checkTests.length < 4)) {
          failures.push(`[${exam.code} - ${q.qNum} (${q.id})] CHECK needs >= 4 checkTests (got ${q.checkTests?.length || 0})`);
        }

        passedQ++;
      } catch (err) {
        failures.push(`[${exam.code} - ${q.qNum} (${q.id})] CRASHED: ${err.message}`);
      }
    }
    console.log(`Checked ${exam.code} (${exam.schema.id}): 9 questions`);
  }

  console.log(`\n=== SUMMARY: ${passedQ}/${totalQ} questions verified, ${failures.length} failure(s) ===`);
  if (failures.length > 0) {
    for (const f of failures) console.error('  FAIL:', f);
    process.exitCode = 1;
  }
}

async function main() {
  const arg = process.argv[2];
  if (!arg) {
    console.error('Usage: node src/data/verifyExamFile.mjs <file.js | --all>');
    process.exit(1);
  }
  const SQL = await getSqlEngineUniversal();
  let exams = [];
  if (arg === '--all') {
    const mod = await import(pathToFileURL(path.resolve('src/data/exams/index.js')).href);
    exams = mod.EXAMS;
  } else {
    const mod = await import(pathToFileURL(path.resolve(arg)).href);
    exams = mod.EXAMS || Object.values(mod).find((v) => Array.isArray(v));
  }
  if (!Array.isArray(exams) || exams.length === 0) {
    throw new Error('Could not find exported exams array in module.');
  }
  await verifyExamList(exams, SQL);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
