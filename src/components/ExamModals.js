import { html } from '../utils/html.js?v=4';
import { computeExamScore } from './ExamSidebar.js';

export function ExamSummaryModal({
  summary,
  isGradingAll,
  gradingProgress,
  onClose,
  onJumpToQuestion,
}) {
  if (!summary && !isGradingAll) return null;

  const gradeBadge = (score) => {
    if (score >= 9.0) return { label: 'Xuất sắc (Đạt chuẩn 10/10 UIT)', color: 'text-emerald-600 dark:text-emerald-400' };
    if (score >= 8.0) return { label: 'Giỏi — Rất vững tay!', color: 'text-indigo-600 dark:text-indigo-400' };
    if (score >= 6.5) return { label: 'Khá — Xem lại các câu sai', color: 'text-amber-600 dark:text-amber-400' };
    return { label: 'Cần ôn thêm câu bị sai', color: 'text-rose-600 dark:text-rose-400' };
  };

  return html`
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 shadow-2xl overflow-hidden">
        ${isGradingAll
          ? html`
              <div className="p-8 text-center space-y-4">
                <div className="w-10 h-10 mx-auto border-3 border-slate-200 dark:border-slate-700 border-t-indigo-500 rounded-full animate-spin" />
                <div className="text-base font-bold text-slate-900 dark:text-white">
                  Đang chấm toàn bộ đề thi (9 câu)...
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                  ${gradingProgress
                    ? `Đang đối chiếu Câu ${gradingProgress.q.qNum} (${gradingProgress.step}/${gradingProgress.total})...`
                    : 'Đang khởi tạo Sandbox SQLite WebAssembly...'}
                </div>
              </div>
            `
          : html`
              <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-obsidian-850">
                <div>
                  <div className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    PHIẾU CHẤM ĐIỂM TỔNG KẾT · ${summary.examCode}
                  </div>
                  <div className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                    Kết quả bài thi thực hành
                  </div>
                </div>
                <button
                  onClick=${onClose}
                  className="px-2.5 py-1 rounded-lg text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800 text-sm font-bold"
                >
                  ✕
                </button>
              </div>

              <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
                <!-- Big Score Card -->
                <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-emerald-500/10 border border-indigo-500/20 flex items-center justify-between gap-4 flex-wrap">
                  <div>
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Tổng điểm đạt được</div>
                    <div className="flex items-baseline gap-1.5 mt-0.5">
                      <span className="text-4xl font-extrabold font-mono text-slate-900 dark:text-white">
                        ${summary.earnedPoints.toFixed(1)}
                      </span>
                      <span className="text-lg font-mono font-bold text-slate-400">/ ${summary.totalPoints.toFixed(1)}</span>
                    </div>
                    <div className=${`text-xs font-bold mt-1 ${gradeBadge(summary.earnedPoints).color}`}>
                      ${gradeBadge(summary.earnedPoints).label}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-500 dark:text-slate-400">Số câu chính xác</div>
                    <div className="text-2xl font-mono font-bold text-emerald-600 dark:text-emerald-400">
                      ${summary.passedCount} / ${summary.totalCount}
                    </div>
                  </div>
                </div>

                <!-- 9 Question Breakdown -->
                <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                  ${summary.items.map(
                    (it) => html`
                      <div
                        key=${it.question.id}
                        className="px-3.5 py-2.5 flex items-center justify-between gap-3 bg-white dark:bg-obsidian-900 hover:bg-slate-50 dark:hover:bg-obsidian-850"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span
                              className=${`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                                it.passed
                                  ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                                  : it.status === 'Chưa làm'
                                  ? 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                                  : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                              }`}
                            >
                              ${it.passed ? '✔' : it.status === 'Chưa làm' ? '–' : '✘'}
                            </span>
                            <span className="font-mono text-xs font-bold text-slate-800 dark:text-slate-100 whitespace-nowrap shrink-0">
                              Câu ${it.question.qNum}
                            </span>
                            <span className="text-xs text-slate-600 dark:text-slate-300 truncate">
                              ${it.question.title}
                            </span>
                          </div>
                          ${!it.passed &&
                          html`<div className="text-[11px] text-slate-500 dark:text-slate-400 pl-7 mt-0.5 truncate">${it.summary}</div>`}
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span
                            className=${`font-mono text-xs font-bold ${
                              it.passed ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'
                            }`}
                          >
                            ${it.earned.toFixed(1)} / ${it.question.points.toFixed(1)}đ
                          </span>
                          <button
                            onClick=${() => {
                              onJumpToQuestion(it.question.id, it.report);
                              onClose();
                            }}
                            className="px-2 py-1 rounded-md text-[11px] font-semibold border border-slate-200 dark:border-slate-700 hover:border-indigo-500 text-slate-700 dark:text-slate-200"
                          >
                            Xem
                          </button>
                        </div>
                      </div>
                    `
                  )}
                </div>
              </div>

              <div className="px-5 py-3 border-t border-slate-200 dark:border-slate-800 flex justify-end bg-slate-50/70 dark:bg-obsidian-850">
                <button
                  onClick=${onClose}
                  className="px-4 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white"
                >
                  Đóng phiếu điểm
                </button>
              </div>
            `}
      </div>
    </div>
  `;
}

export function OverviewModal({
  open,
  exams,
  progress,
  onClose,
  onSelectExam,
  onExportJson,
  onTriggerImport,
  onResetAll,
}) {
  if (!open) return null;

  return html`
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-4xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/80 dark:bg-obsidian-850">
          <div>
            <div className="text-base font-bold text-slate-900 dark:text-white">
              Bảng tổng quan ${exams.length} Bộ Đề Thực Hành UIT (${exams.length * 9} câu)
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              ${exams.filter((e) => e.tier === 'standard').length} Đề Chuẩn Form 2024–2025 + ${exams.filter((e) => e.tier === 'hardcore').length} Đề Nâng Cao Hardcore
            </div>
          </div>
          <button
            onClick=${onClose}
            className="px-2.5 py-1 rounded-lg text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800 text-sm font-bold"
          >
            ✕
          </button>
        </div>

        <div className="p-5 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          ${exams.map((ex) => {
            const sc = computeExamScore(ex, progress);
            return html`
              <button
                key=${ex.id}
                onClick=${() => {
                  onSelectExam(ex.id);
                  onClose();
                }}
                className="text-left p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-obsidian-850/70 hover:border-indigo-500 transition-all"
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span
                    className=${`font-mono text-[11px] font-bold px-1.5 py-0.5 rounded ${
                      ex.tier === 'hardcore'
                        ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                        : 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300'
                    }`}
                  >
                    ${ex.id}
                  </span>
                  <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    ${sc.earned.toFixed(1)}/10
                  </span>
                </div>
                <div className="text-xs font-semibold text-slate-800 dark:text-slate-100 line-clamp-1">${ex.title}</div>
                <div className="text-[10.5px] font-mono text-slate-400 mt-0.5">
                  ${ex.dbName} · ${sc.solvedCount}/9 câu
                </div>
              </button>
            `;
          })}
        </div>

        <div className="px-5 py-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 flex-wrap bg-slate-50/80 dark:bg-obsidian-850">
          <div className="flex items-center gap-2">
            <button
              onClick=${onExportJson}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-obsidian-900 text-slate-700 dark:text-slate-200 hover:border-indigo-500"
            >
              Xuất tiến độ (.json)
            </button>
            <button
              onClick=${onTriggerImport}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-obsidian-900 text-slate-700 dark:text-slate-200 hover:border-indigo-500"
            >
              Nhập tiến độ (.json)
            </button>
          </div>
          <button
            onClick=${onResetAll}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10"
          >
            Xóa toàn bộ tiến độ
          </button>
        </div>
      </div>
    </div>
  `;
}
