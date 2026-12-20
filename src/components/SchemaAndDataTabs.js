import { html, useEffect, useState } from '../utils/html.js?v=4';
import { createConfiguredDb } from '../engine/sqlGrader.js';
import { transpileTsqlToSqlite } from '../engine/tsqlTranspiler.js';

export function SchemaViewerTab({ schema }) {
  return html`
    <div className="space-y-4">
      <div className="p-3.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/70 dark:border-indigo-500/25">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="text-sm font-bold text-slate-900 dark:text-white">${schema.name}</div>
          <span className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-white dark:bg-obsidian-900 border border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300 font-semibold">
            ${schema.tables.length} bảng quan hệ
          </span>
        </div>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">${schema.description}</p>
      </div>

      <!-- Authentic UIT 4-column table layout -->
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-obsidian-900 shadow-sm">
        <table className="w-full text-left border-collapse text-xs">
          <thead className="bg-slate-100 dark:bg-obsidian-800 text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700">
            <tr>
              <th className="py-2 px-3 font-bold w-[24%] border-r border-slate-200 dark:border-slate-700">QUAN HỆ</th>
              <th className="py-2 px-3 font-bold w-[22%] border-r border-slate-200 dark:border-slate-700">THUỘC TÍNH</th>
              <th className="py-2 px-3 font-bold w-[38%] border-r border-slate-200 dark:border-slate-700">DIỄN GIẢI</th>
              <th className="py-2 px-3 font-bold w-[16%]">KIỂU DỮ LIỆU</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
            ${schema.tables.map((tbl) =>
              tbl.columns.map((col, idx) => html`
                <tr key=${`${tbl.name}_${col.name}`} className="hover:bg-slate-50/80 dark:hover:bg-obsidian-850/60">
                  ${idx === 0 &&
                  html`
                    <td
                      rowSpan=${tbl.columns.length}
                      className="py-2.5 px-3 align-top border-r border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-obsidian-850/40"
                    >
                      <div className="font-mono font-bold text-indigo-700 dark:text-indigo-300 text-[12px]">
                        ${tbl.name}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-snug">
                        ${tbl.description}
                      </div>
                    </td>
                  `}
                  <td className="py-1.5 px-3 border-r border-slate-200/70 dark:border-slate-800">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span
                        className=${`font-mono ${
                          col.pk
                            ? 'font-bold underline decoration-2 decoration-amber-500 text-slate-900 dark:text-white'
                            : 'text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        ${col.name}
                      </span>
                      ${col.pk &&
                      html`<span className="px-1 py-0.2 text-[9px] font-bold rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">PK</span>`}
                      ${col.fk &&
                      html`<span title=${`Tham chiếu ${col.fk}`} className="px-1 py-0.2 text-[9px] font-bold rounded bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30">FK</span>`}
                    </div>
                    ${col.fk &&
                    html`<div className="text-[10px] font-mono text-sky-600 dark:text-sky-400 mt-0.5">→ ${col.fk}</div>`}
                  </td>
                  <td className="py-1.5 px-3 text-slate-600 dark:text-slate-300 border-r border-slate-200/70 dark:border-slate-800">
                    ${col.desc}
                  </td>
                  <td className="py-1.5 px-3 font-mono text-[11px] text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    ${col.type}
                  </td>
                </tr>
              `)
            )}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

export function SampleDataTab({ schema }) {
  const [selectedTable, setSelectedTable] = useState(schema.tables[0]?.name || '');
  const [tableData, setTableData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    setSelectedTable(schema.tables[0]?.name || '');
  }, [schema.id]);

  useEffect(() => {
    let cancelled = false;
    if (!selectedTable) return;
    setError(null);
    setTableData(null);

    (async () => {
      let db = null;
      try {
        db = await createConfiguredDb();
        db.run(transpileTsqlToSqlite(schema.ddlSql));
        if (schema.sampleSeedSql) {
          db.run(transpileTsqlToSqlite(schema.sampleSeedSql));
        }
        const res = db.exec(`SELECT * FROM ${selectedTable};`);
        if (cancelled) return;
        if (res.length) {
          setTableData(res[0]);
        } else {
          const st = db.prepare(`SELECT * FROM ${selectedTable};`);
          const cols = st.getColumnNames();
          st.free();
          setTableData({ columns: cols, values: [] });
        }
      } catch (err) {
        if (!cancelled) setError(err.message || String(err));
      } finally {
        if (db) db.close();
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [schema.id, selectedTable]);

  return html`
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="text-xs text-slate-500 dark:text-slate-400">
          Dữ liệu mẫu công khai (<strong className="text-slate-700 dark:text-slate-200">Sample DB</strong>) — khi Nộp bài, máy chấm chạy thêm <strong>Hidden Edge DB</strong> và 5 thế giới đối chứng.
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        ${schema.tables.map((t) => html`
          <button
            key=${t.name}
            onClick=${() => setSelectedTable(t.name)}
            className=${`px-2.5 py-1.5 rounded-lg font-mono text-xs font-semibold border transition-all ${
              selectedTable === t.name
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                : 'bg-white dark:bg-obsidian-850 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
            }`}
          >
            ${t.name}
          </button>
        `)}
      </div>

      ${error &&
      html`
        <div className="p-3 rounded-xl border border-rose-500/40 bg-rose-500/10 text-xs text-rose-700 dark:text-rose-300 font-mono">
          Lỗi tải dữ liệu mẫu: ${error}
        </div>
      `}

      ${!tableData && !error &&
      html`<div className="py-8 text-center text-xs text-slate-400">Đang tải bảng ${selectedTable}...</div>`}

      ${tableData &&
      html`
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-auto bg-white dark:bg-obsidian-900 shadow-sm max-h-[58vh]">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="sticky top-0 bg-slate-100 dark:bg-obsidian-800 border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="py-2 px-2.5 font-mono text-[10px] text-slate-400 w-8">#</th>
                ${tableData.columns.map(
                  (col) => html`
                    <th key=${col} className="py-2 px-3 font-mono font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">
                      ${col}
                    </th>
                  `
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              ${tableData.values.length === 0
                ? html`
                    <tr>
                      <td colSpan=${tableData.columns.length + 1} className="py-6 text-center text-slate-400 italic">
                        (Bảng trống)
                      </td>
                    </tr>
                  `
                : tableData.values.map(
                    (row, idx) => html`
                      <tr key=${idx} className="hover:bg-slate-50 dark:hover:bg-obsidian-850/60">
                        <td className="py-1.5 px-2.5 font-mono text-[10px] text-slate-400">${idx + 1}</td>
                        ${row.map(
                          (cell, ci) => html`
                            <td key=${ci} className="py-1.5 px-3 font-mono text-[11px] whitespace-nowrap text-slate-700 dark:text-slate-200">
                              ${cell === null
                                ? html`<span className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-400 italic text-[10px]">NULL</span>`
                                : typeof cell === 'number' && Math.abs(cell) >= 10000
                                ? cell.toLocaleString('en-US')
                                : String(cell)}
                            </td>
                          `
                        )}
                      </tr>
                    `
                  )}
            </tbody>
          </table>
        </div>
        <div className="text-[11px] text-slate-400 font-mono text-right">
          Hiển thị ${tableData.values.length} dòng trong bảng ${selectedTable}
        </div>
      `}
    </div>
  `;
}
