import { html } from '../utils/html.js?v=4';

const TYPE_PILL = {
  DDL: 'text-violet-600 dark:text-violet-300',
  CHECK: 'text-fuchsia-600 dark:text-fuchsia-300',
  TRIGGER: 'text-rose-600 dark:text-rose-300',
  SELECT: 'text-sky-600 dark:text-sky-300',
};

export function QuestionNavigator({
  exam,
  activeQuestionId,
  progress,
  onSelectQuestion,
  examMode = 'practice',
}) {
  const activeIdx = exam.questions.findIndex((q) => q.id === activeQuestionId);
  const isExamMode = examMode === 'exam';

  const goPrev = () => {
    if (activeIdx > 0) onSelectQuestion(exam.questions[activeIdx - 1].id);
  };
  const goNext = () => {
    if (activeIdx < exam.questions.length - 1) onSelectQuestion(exam.questions[activeIdx + 1].id);
  };

  return html`
    <div className="shrink-0 px-3.5 py-2 border-b border-slate-200 dark:border-slate-800/90 bg-white/95 dark:bg-obsidian-900/95 flex items-center justify-between gap-2 overflow-x-auto">
      <div className="flex items-center gap-1.5 min-w-max">
        <div className="flex items-center gap-1.5 mr-2 pr-2.5 border-r border-slate-200 dark:border-slate-800">
          <span
            className=${`px-2 py-0.5 rounded-md font-mono text-xs font-bold ${
              exam.tier === 'hardcore'
                ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30'
                : 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30'
            }`}
          >
            ${exam.code}
          </span>
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 hidden xl:inline">
            ${exam.title}
          </span>
        </div>

        ${exam.questions.map((q) => {
          const isCurrent = q.id === activeQuestionId;
          const st = progress[q.id]?.status || 'todo';

          let dotClass = 'bg-slate-300 dark:bg-slate-600';
          if (st === 'solved') dotClass = 'bg-emerald-500';
          else if (st === 'attempted') dotClass = 'bg-amber-400';

          return html`
            <button
              key=${q.id}
              onClick=${() => onSelectQuestion(q.id)}
              title=${isExamMode ? `Câu ${q.qNum} (${q.points}đ)` : `Câu ${q.qNum} (${q.points}đ) — ${q.title}`}
              className=${`group flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                isCurrent
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm shadow-indigo-500/20'
                  : st === 'solved'
                  ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200 border-emerald-200 dark:border-emerald-800/70 hover:border-emerald-400'
                  : 'bg-slate-50 dark:bg-obsidian-850 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-400/60 dark:hover:border-indigo-500/50'
              }`}
            >
              <span className=${`w-2 h-2 rounded-full shrink-0 ${isCurrent ? 'bg-white' : dotClass}`} />
              <span className="font-mono font-bold">C${q.qNum}</span>
              <span
                className=${`text-[10px] font-mono ${
                  isCurrent
                    ? 'text-indigo-100'
                    : isExamMode
                    ? 'text-slate-400 dark:text-slate-400'
                    : TYPE_PILL[q.gradingType] || 'text-slate-400'
                }`}
              >
                ${q.points}đ
              </span>
            </button>
          `;
        })}
      </div>

      <div className="flex items-center gap-1 shrink-0 ml-2">
        <button
          onClick=${goPrev}
          disabled=${activeIdx <= 0}
          className="px-2 py-1 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-850 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-obsidian-800 disabled:opacity-35 disabled:pointer-events-none"
        >
          ← Trước
        </button>
        <button
          onClick=${goNext}
          disabled=${activeIdx >= exam.questions.length - 1}
          className="px-2 py-1 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-850 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-obsidian-800 disabled:opacity-35 disabled:pointer-events-none"
        >
          Tiếp →
        </button>
      </div>
    </div>
  `;
}
