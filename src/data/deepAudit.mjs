import { EXAMS } from './exams/index.js';
import { getSqlEngineUniversal, createSandboxDb } from '../engine/differentialCore.js';
import { transpileTsqlToSqlite } from '../engine/tsqlTranspiler.js';
import { gradeQuestionDirect } from '../engine/sqlGrader.js';

async function main() {
  const SQL = await getSqlEngineUniversal();
  const warnings = [];
  const errors = [];

  // 1. Check all 32 exams: sampleSeed & hiddenSeed must satisfy BOTH Q2.1 and Q2.2 CHECK constraints!
  for (const exam of EXAMS) {
    const schema = exam.schema;
    const q21 = exam.questions.find((q) => q.qNum === '2.1');
    const q22 = exam.questions.find((q) => q.qNum === '2.2');
    const combinedDdl = transpileTsqlToSqlite(`${schema.ddlSql}\n;\n${q21.solutionSql}\n;\n${q22.solutionSql}`);

    for (const [label, seed] of [
      ['sampleSeedSql', schema.sampleSeedSql],
      ['hiddenSeedSql', schema.hiddenSeedSql],
    ]) {
      const db = await createSandboxDb(SQL);
      try {
        db.run(combinedDdl);
        db.run(transpileTsqlToSqlite(seed));
      } catch (e) {
        errors.push(`[${exam.id}] ${label} violates Q2.1/Q2.2 CHECK: ${e.message}`);
      } finally {
        db.close();
      }
    }

    // Check every CHECK question has >= 1 ACCEPTED and >= 1 REJECTED in its tests
    for (const q of [q21, q22]) {
      const rep = await gradeQuestionDirect(q, schema, q.solutionSql, SQL);
      const summary = rep.summary || '';
      const m = summary.match(/\((\d+)\s+hợp lệ,\s+(\d+)\s+vi phạm\)/);
      if (m) {
        const acc = Number(m[1]);
        const rej = Number(m[2]);
        if (acc === 0 || rej === 0) {
          errors.push(`[${exam.id} Q${q.qNum}] Degenerate CHECK test coverage: ${acc} accepted, ${rej} rejected`);
        }
      }
    }

    // Check every TRIGGER has >= 5 testResults and actually distinguishes a broken empty trigger
    const q23 = exam.questions.find((q) => q.qNum === '2.3');
    const tblMatch = q23.solutionSql.match(/\bON\s+\[?([A-Za-z_][A-Za-z0-9_]*)\]?/i);
    if (tblMatch) {
      const noopTrg = `CREATE TRIGGER TRG_NOOP ON ${tblMatch[1]} FOR INSERT, UPDATE, DELETE AS BEGIN PRINT 'ok'; END;`;
      const noopRep = await gradeQuestionDirect(q23, schema, noopTrg, SQL);
      if (noopRep.passed) {
        errors.push(`[${exam.id} Q2.3] CRITICAL: No-op trigger PASSED! Trigger tests did not catch missing logic.`);
      }
    }
  }

  // 2. Targeted True-Negative checks on HC05-HC20 (must all FAIL with counterexamples!)
  const examById = Object.fromEntries(EXAMS.map((e) => [e.id, e]));
  const negativeCases = [
    {
      name: 'HC05 Q1: Missing Circular FK PHONGBAN.MaTruongPhong',
      examId: 'HC05',
      qNum: '1',
      sql: examById.HC05.questions[0].solutionSql.replace(/ALTER\s+TABLE\s+PHONGBAN[\s\S]*?;/gi, ''),
    },
    {
      name: 'HC06 Q2.3: Interval overlap trigger missing self-row exclusion (MaHD <> MaHD) on UPDATE',
      examId: 'HC06',
      qNum: '2.3',
      sql: `CREATE TRIGGER TRG_BAD ON HOPDONGTHUE FOR INSERT, UPDATE AS
        BEGIN
          IF EXISTS (
            SELECT 1 FROM inserted i JOIN HOPDONGTHUE h ON i.MaXe = h.MaXe
            WHERE i.TrangThaiHD <> N'Đã hủy' AND h.TrangThaiHD <> N'Đã hủy'
              AND i.NgayNhanXe <= h.NgayTraXe AND i.NgayTraXe >= h.NgayNhanXe
          ) ROLLBACK TRANSACTION;
        END;`,
    },
    {
      name: 'HC11 Q2.1: Missing NULL constraint on NgayThanhToan',
      examId: 'HC11',
      qNum: '2.1',
      sql: `ALTER TABLE HOADONTHANG ADD CONSTRAINT CK_BAD CHECK (Thang BETWEEN 1 AND 12);`,
    },
    {
      name: 'HC14 Q2.1: Missing same-day check (only checks >= 60 min)',
      examId: 'HC14',
      qNum: '2.1',
      sql: `ALTER TABLE PHIEUDAT ADD CONSTRAINT CK_BAD CHECK (DATEDIFF(MINUTE, ThoiGianBD, ThoiGianKT) >= 60);`,
    },
    {
      name: 'HC18 Q3.4: INNER JOIN instead of LEFT JOIN drops zero-movement items',
      examId: 'HC18',
      qNum: '3.4',
      sql: `SELECT hh.MaHH, hh.TenHH,
        SUM(CASE WHEN pk.LoaiPhieu = N'Nhập kho' THEN ct.SoLuong ELSE 0 END) AS TongNhap,
        SUM(CASE WHEN pk.LoaiPhieu = N'Xuất kho' THEN ct.SoLuong ELSE 0 END) AS TongXuat,
        SUM(CASE WHEN pk.LoaiPhieu = N'Nhập kho' THEN ct.SoLuong ELSE -ct.SoLuong END) AS TonKho
      FROM HANGHOA hh
      INNER JOIN CHITIETPK ct ON hh.MaHH = ct.MaHH
      INNER JOIN PHIEUKHO pk ON ct.MaPhieu = pk.MaPhieu
      WHERE hh.NhomHH = N'Linh kiện' AND YEAR(pk.NgayLap) = 2025
      GROUP BY hh.MaHH, hh.TenHH;`,
    },
    {
      name: 'HC20 Q3.5: Only TOP 1 overall instead of Top 1 per ThanhPho',
      examId: 'HC20',
      qNum: '3.5',
      sql: `SELECT TOP 1 ts.MaTram, ts.TenTram, SUM(ps.TongTienTT) AS TongDoanhThu
      FROM TRAMSAC ts
      JOIN TRUSAC tr ON ts.MaTram = tr.MaTram
      JOIN PHIENSAC ps ON tr.MaTru = ps.MaTru
      WHERE ps.TinhTrangTT = N'Đã thanh toán' AND YEAR(ps.ThoiGianBD) = 2025
      GROUP BY ts.MaTram, ts.TenTram
      ORDER BY SUM(ps.TongTienTT) DESC;`,
    },
  ];

  let negPassed = 0;
  for (const nc of negativeCases) {
    const ex = examById[nc.examId];
    const q = ex.questions.find((x) => x.qNum === nc.qNum);
    const rep = await gradeQuestionDirect(q, ex.schema, nc.sql, SQL);
    if (rep.passed) {
      errors.push(`[TRUE-NEGATIVE FAILED] ${nc.name} was supposed to FAIL but PASSED!`);
    } else {
      negPassed++;
    }
  }

  console.log(`Deep Audit Complete: 32 exams CHECK-seed consistency + 32 No-op Trigger rejections + ${negPassed}/${negativeCases.length} Adversarial True-Negatives caught.`);
  if (warnings.length) console.log('Warnings:', warnings);
  if (errors.length) {
    console.error(`FOUND ${errors.length} ISSUE(S):`);
    for (const e of errors) console.error('  -', e);
    process.exitCode = 1;
  } else {
    console.log('ALL DEEP AUDIT CHECKS PASSED WITH 0 ERRORS!');
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
