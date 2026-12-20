import { html, useState } from '../utils/html.js?v=4';

function ResultDataGrid({ table, maxHeight = 'max-h-52' }) {
  if (!table || !table.columns || table.columns.length === 0) {
    return html`<div className="text-xs text-slate-400 italic py-2">Không có cột dữ liệu trả về.</div>`;
  }
  return html`
    <div className=${`overflow-auto rounded-lg border border-slate-200 dark:border-slate-700/80 ${maxHeight}`}>
      <table className="w-full text-left border-collapse text-xs">
        <thead className="sticky top-0 bg-slate-100 dark:bg-obsidian-800">
          <tr className="border-b border-slate-200 dark:border-slate-700">
            <th className="py-1.5 px-2.5 font-mono text-[10px] text-slate-400 w-8">#</th>
            ${table.columns.map(
              (col, i) => html`
                <th key=${i} className="py-1.5 px-3 font-mono font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">
                  ${col}
                </th>
              `
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-obsidian-900">
          ${table.values.length === 0
            ? html`
                <tr>
                  <td colSpan=${table.columns.length + 1} className="py-4 text-center text-slate-400 italic">
                    (0 dòng trả về)
                  </td>
                </tr>
              `
            : table.values.map(
                (row, rIdx) => html`
                  <tr key=${rIdx} className="hover:bg-slate-50 dark:hover:bg-obsidian-850/60">
                    <td className="py-1.5 px-2.5 font-mono text-[10px] text-slate-400">${rIdx + 1}</td>
                    ${row.map(
                      (cell, cIdx) => html`
                        <td key=${cIdx} className="py-1.5 px-3 font-mono text-[11px] whitespace-nowrap text-slate-700 dark:text-slate-200">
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
  `;
}

function CounterexampleCard({ ce }) {
  if (!ce) return null;
  return html`
    <div className="p-3.5 rounded-xl border border-amber-500/40 bg-amber-50/70 dark:bg-amber-950/20 space-y-2.5">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="text-xs font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
          <span>⚡</span>
          <span>${ce.title}</span>
        </div>
        ${ce.focus &&
        html`<span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-800 dark:text-amber-200">${ce.focus}</span>`}
      </div>

      ${ce.sql &&
      html`
        <pre className="p-2.5 rounded-lg bg-slate-900 text-slate-100 text-[11px] font-mono overflow-x-auto border border-slate-700/80 whitespace-pre-wrap">${ce.sql}</pre>
      `}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
        <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/25">
          <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-0.5">
            Đáp án chuẩn (Oracle)
          </div>
          <div className="text-slate-800 dark:text-slate-100 font-medium">${ce.oracleBehavior}</div>
        </div>
        <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/25">
          <div className="text-[10px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400 mb-0.5">
            Code của bạn
          </div>
          <div className="text-slate-800 dark:text-slate-100 font-medium">${ce.userBehavior}</div>
        </div>
      </div>

      ${ce.explanation &&
      html`
        <div className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
          <strong>Phân tích:</strong> ${ce.explanation}
        </div>
      `}
    </div>
  `;
}

export function OutputConsole({ mode, runOutput, gradeReport, isBusy, onNextQuestion }) {
  const [showTranspiled, setShowTranspiled] = useState(false);

  if (isBusy) {
    return html`
      <div className="h-full flex items-center justify-center gap-2.5 text-xs text-slate-500 dark:text-slate-400">
        <div className="w-4 h-4 border-2 border-slate-300 dark:border-slate-700 border-t-indigo-500 rounded-full animate-spin" />
        <span>Đang chạy đối chiếu SQLite WebAssembly trong Worker cô lập...</span>
      </div>
    `;
  }

  if (!mode) {
    return html`
      <div className="h-full flex flex-col items-center justify-center text-center px-6 py-4 text-slate-400 dark:text-slate-500">
        <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Nhấn <kbd className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-mono text-[10.5px]">Ctrl + Enter</kbd> để <strong>Chạy thử</strong> trên Sample DB, hoặc <kbd className="px-1.5 py-0.5 mx-0.5 rounded bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 font-mono text-[10.5px]">Ctrl + Shift + Enter</kbd> để <strong>Nộp & Chấm tự động</strong>.
        </div>
      </div>
    `;
  }

  if (mode === 'run' && runOutput) {
    return html`
      <div className="h-full overflow-y-auto p-3.5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className=${`px-2 py-0.5 rounded-md text-xs font-bold ${
                runOutput.ok
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
              }`}
            >
              ${runOutput.ok ? 'Chạy thành công (Sample DB)' : 'Lỗi thực thi SQL'}
            </span>
            <span className="text-[11px] font-mono text-slate-400">${runOutput.elapsedMs ?? 0}ms</span>
          </div>
          ${runOutput.transpiledSql &&
          html`
            <button
              onClick=${() => setShowTranspiled((v) => !v)}
              className="text-[11px] text-slate-500 hover:text-indigo-500 font-mono underline"
            >
              ${showTranspiled ? 'Ẩn SQLite dịch' : 'Xem SQLite đã dịch'}
            </button>
          `}
        </div>

        ${showTranspiled && runOutput.transpiledSql &&
        html`<pre className="p-2.5 rounded-lg bg-slate-900 text-indigo-200 text-[11px] font-mono overflow-x-auto">${runOutput.transpiledSql}</pre>`}

        ${!runOutput.ok
          ? html`
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-500/30 font-mono text-xs text-rose-700 dark:text-rose-300 whitespace-pre-wrap">
                ${runOutput.error}
              </div>
            `
          : runOutput.results && runOutput.results.length > 0
          ? html`
              <div className="space-y-3">
                ${runOutput.results.map(
                  (tbl, i) => html`
                    <div key=${i} className="space-y-1">
                      <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        Kết quả #${i + 1} (${tbl.values.length} dòng)
                      </div>
                      <${ResultDataGrid} table=${tbl} />
                    </div>
                  `
                )}
              </div>
            `
          : html`
              <div className="p-3 rounded-xl bg-slate-100 dark:bg-obsidian-850 text-xs text-slate-600 dark:text-slate-300">
                Câu lệnh thực thi xong và không trả về bảng kết quả (0 dòng hoặc lệnh DDL/DML).
              </div>
            `}
      </div>
    `;
  }

  if (mode === 'grade' && gradeReport) {
    const isPassed = Boolean(gradeReport.passed);
    return html`
      <div className="h-full overflow-y-auto p-3.5 space-y-3">
        <!-- Verdict Banner -->
        <div
          className=${`p-3 rounded-xl border flex items-start justify-between gap-3 flex-wrap ${
            isPassed
              ? 'bg-emerald-50/90 dark:bg-emerald-950/25 border-emerald-300 dark:border-emerald-500/40'
              : 'bg-rose-50/90 dark:bg-rose-950/25 border-rose-300 dark:border-rose-500/40'
          }`}
        >
          <div className="space-y-1 min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span
                className=${`px-2 py-0.5 rounded-md text-xs font-extrabold tracking-wide uppercase ${
                  isPassed
                    ? 'bg-emerald-600 text-white'
                    : 'bg-rose-600 text-white'
                }`}
              >
                ${gradeReport.status || (isPassed ? 'Accepted' : 'Wrong Answer')}
              </span>
              ${gradeReport.transpiledSql &&
              html`
                <button
                  onClick=${() => setShowTranspiled((v) => !v)}
                  className="text-[11px] text-slate-500 dark:text-slate-400 hover:text-indigo-500 font-mono underline"
                >
                  ${showTranspiled ? 'Ẩn SQLite' : 'Xem SQLite'}
                </button>
              `}
            </div>
            <div className="text-xs font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
              ${gradeReport.summary}
            </div>
          </div>

          ${isPassed && onNextQuestion &&
          html`
            <button
              onClick=${onNextQuestion}
              className="shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-colors"
            >
              Câu tiếp theo →
            </button>
          `}
        </div>

        ${showTranspiled && gradeReport.transpiledSql &&
        html`<pre className="p-2.5 rounded-lg bg-slate-900 text-indigo-200 text-[11px] font-mono overflow-x-auto">${gradeReport.transpiledSql}</pre>`}

        ${gradeReport.counterexample && html`<${CounterexampleCard} ce=${gradeReport.counterexample} />`}

        <!-- Detailed test cases -->
        ${Array.isArray(gradeReport.testResults) && gradeReport.testResults.length > 0 &&
        html`
          <div className="space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Chi tiết kiểm thử đối chứng (${gradeReport.testResults.length})
            </div>
            ${gradeReport.testResults.map(
              (tr, idx) => html`
                <div
                  key=${idx}
                  className=${`p-2.5 rounded-xl border text-xs space-y-2 ${
                    tr.passed
                      ? 'bg-white dark:bg-obsidian-850/70 border-slate-200 dark:border-slate-800'
                      : 'bg-rose-50/40 dark:bg-rose-950/15 border-rose-200 dark:border-rose-800/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-100">
                      <span className=${tr.passed ? 'text-emerald-500' : 'text-rose-500'}>
                        ${tr.passed ? '✔' : '✘'}
                      </span>
                      <span>${tr.name}</span>
                    </div>
                  </div>
                  <div className="text-[11.5px] text-slate-600 dark:text-slate-300 pl-5">${tr.reason}</div>

                  ${!tr.passed && (tr.expected || tr.actual) &&
                  html`
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-2.5 pt-1 pl-5">
                      ${tr.expected &&
                      html`
                        <div className="space-y-1">
                          <div className="text-[10.5px] font-bold text-emerald-600 dark:text-emerald-400">
                            Đáp án chuẩn (${tr.expected.values?.length || 0} dòng)
                          </div>
                          <${ResultDataGrid} table=${tr.expected} maxHeight="max-h-40" />
                        </div>
                      `}
                      ${tr.actual &&
                      html`
                        <div className="space-y-1">
                          <div className="text-[10.5px] font-bold text-rose-600 dark:text-rose-400">
                            Kết quả của bạn (${tr.actual.values?.length || 0} dòng)
                          </div>
                          <${ResultDataGrid} table=${tr.actual} maxHeight="max-h-40" />
                        </div>
                      `}
                    </div>
                  `}
                </div>
              `
            )}
          </div>
        `}
      </div>
    `;
  }

  return null;
}
