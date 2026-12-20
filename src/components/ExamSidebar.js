import { html, useMemo } from '../utils/html.js?v=4';

export function computeExamScore(exam, progress) {
  let earned = 0;
  let solvedCount = 0;
  let attemptedCount = 0;
  for (const q of exam.questions) {
    const st = progress[q.id]?.status;
    if (st === 'solved') {
      earned += q.points;
      solvedCount++;
    } else if (st === 'attempted') {
      attemptedCount++;
    }
  }
  return {
    earned: Number(earned.toFixed(1)),
    solvedCount,
    attemptedCount,
    total: exam.questions.length,
    isPerfect: solvedCount === exam.questions.length,
  };
}

export function ExamSidebar({
  exams,
  progress,
  activeExamId,
  onSelectExam,
  tierFilter,
  onTierFilterChange,
  searchQuery,
  onSearchChange,
}) {
  const stats = useMemo(() => {
    let totalQuestions = 0;
    let totalSolved = 0;
    let completedExams = 0;
    let standardSolvedExams = 0;
    let hardcoreSolvedExams = 0;

    for (const ex of exams) {
      totalQuestions += ex.questions.length;
      const sc = computeExamScore(ex, progress);
      totalSolved += sc.solvedCount;
      if (sc.isPerfect) {
        completedExams++;
        if (ex.tier === 'standard') standardSolvedExams++;
        else hardcoreSolvedExams++;
      }
    }
    return { totalQuestions, totalSolved, completedExams, standardSolvedExams, hardcoreSolvedExams };
  }, [exams, progress]);

  const filteredExams = useMemo(() => {
    const kw = searchQuery.trim().toLowerCase();
    return exams.filter((ex) => {
      if (tierFilter !== 'ALL' && ex.tier !== tierFilter) return false;
      if (kw) {
        const hay = `${ex.id} ${ex.code} ${ex.dbName} ${ex.title} ${(ex.highlights || []).join(' ')}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
  }, [exams, tierFilter, searchQuery]);

  const standardCount = exams.filter((e) => e.tier === 'standard').length;
  const hardcoreCount = exams.filter((e) => e.tier === 'hardcore').length;

  return html`
    <aside className="w-80 shrink-0 h-full flex flex-col border-r border-slate-200 dark:border-slate-800/90 bg-white dark:bg-obsidian-900 select-none">
      <!-- Overall Progress Card -->
      <div className="p-3.5 border-b border-slate-200 dark:border-slate-800/80 space-y-3">
        <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-50 via-white to-violet-50 dark:from-indigo-950/50 dark:via-obsidian-850 dark:to-violet-950/40 border border-indigo-200/70 dark:border-indigo-500/20">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-semibold text-slate-700 dark:text-slate-200">Tiến độ luyện ${exams.length} bộ đề</span>
            <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
              ${stats.totalSolved}/${stats.totalQuestions} câu
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-200/90 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-500 transition-all duration-300"
              style=${{ width: `${stats.totalQuestions ? (stats.totalSolved / stats.totalQuestions) * 100 : 0}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
            <span>Đạt 10/10: <strong className="text-emerald-600 dark:text-emerald-400">${stats.completedExams}</strong>/${exams.length} đề</span>
            <span>${Math.round(stats.totalQuestions ? (stats.totalSolved / stats.totalQuestions) * 100 : 0)}% hoàn thành</span>
          </div>
        </div>

        <!-- Tier Segmented Tabs -->
        <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-obsidian-950 border border-slate-200/70 dark:border-slate-800">
          <button
            onClick=${() => onTierFilterChange('ALL')}
            className=${`py-1.5 px-2 rounded-lg text-[11px] font-semibold transition-all ${
              tierFilter === 'ALL'
                ? 'bg-white dark:bg-obsidian-800 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            Tất cả (${exams.length})
          </button>
          <button
            onClick=${() => onTierFilterChange('standard')}
            className=${`py-1.5 px-2 rounded-lg text-[11px] font-semibold transition-all ${
              tierFilter === 'standard'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400'
            }`}
          >
            Chuẩn (${standardCount})
          </button>
          <button
            onClick=${() => onTierFilterChange('hardcore')}
            className=${`py-1.5 px-2 rounded-lg text-[11px] font-semibold transition-all ${
              tierFilter === 'hardcore'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400'
            }`}
          >
            Khó (${hardcoreCount})
          </button>
        </div>

        <!-- Search Input -->
        <div className="relative">
          <svg
            className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            value=${searchQuery}
            onChange=${(e) => onSearchChange(e.target.value)}
            placeholder="Tìm mã đề (HC05, LT01), tên CSDL, chủ đề..."
            className="w-full pl-8 pr-7 py-1.5 text-xs rounded-lg bg-slate-100/90 dark:bg-obsidian-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500"
          />
          ${searchQuery &&
          html`
            <button
              onClick=${() => onSearchChange('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs px-1"
            >
              ×
            </button>
          `}
        </div>
      </div>

      <!-- Exam List -->
      <div className="flex-1 overflow-y-auto p-2.5 space-y-2">
        ${filteredExams.length === 0
          ? html`
              <div className="text-center py-10 px-4 text-xs text-slate-400">
                Không tìm thấy bộ đề phù hợp với từ khóa "${searchQuery}".
              </div>
            `
          : filteredExams.map((ex) => {
              const isActive = ex.id === activeExamId;
              const sc = computeExamScore(ex, progress);
              const isHardcore = ex.tier === 'hardcore';
              const scoreBadgeColor =
                sc.earned >= 9
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                  : sc.earned >= 5
                  ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
                  : sc.earned > 0
                  ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30'
                  : 'bg-slate-100 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700/70';

              return html`
                <button
                  key=${ex.id}
                  onClick=${() => onSelectExam(ex.id)}
                  className=${`w-full text-left p-2.5 rounded-xl border transition-all duration-150 ${
                    isActive
                      ? isHardcore
                        ? 'bg-rose-50/90 dark:bg-rose-950/30 border-rose-400 dark:border-rose-500/60 shadow-sm ring-1 ring-rose-500/20'
                        : 'bg-indigo-50/90 dark:bg-indigo-950/35 border-indigo-400 dark:border-indigo-500/60 shadow-sm ring-1 ring-indigo-500/20'
                      : 'bg-white dark:bg-obsidian-850/70 border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-obsidian-800'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span
                        className=${`px-1.5 py-0.5 rounded-md font-mono text-[10px] font-bold tracking-tight shrink-0 ${
                          isHardcore
                            ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30'
                            : 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30'
                        }`}
                      >
                        ${ex.id}
                      </span>
                      <span className="font-mono text-[10.5px] font-semibold text-slate-500 dark:text-slate-400 truncate">
                        ${ex.dbName}
                      </span>
                      ${isHardcore &&
                      html`<span className="text-[9.5px] font-bold uppercase px-1 py-0.2 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300">Khó</span>`}
                    </div>
                    <span className=${`px-1.5 py-0.5 rounded-md font-mono text-[10.5px] font-bold border shrink-0 ${scoreBadgeColor}`}>
                      ${sc.earned.toFixed(1)}/10
                    </span>
                  </div>

                  <div className="text-[12.5px] font-semibold text-slate-800 dark:text-slate-100 leading-snug line-clamp-1 mb-2">
                    ${ex.title}
                  </div>

                  <!-- 9-segment question progress bar -->
                  <div className="grid grid-cols-9 gap-1">
                    ${ex.questions.map((q) => {
                      const st = progress[q.id]?.status || 'todo';
                      const cls =
                        st === 'solved'
                          ? 'bg-emerald-500'
                          : st === 'attempted'
                          ? 'bg-amber-400 dark:bg-amber-500'
                          : 'bg-slate-200 dark:bg-slate-700/80';
                      return html`
                        <div
                          key=${q.id}
                          title=${`Câu ${q.qNum} (${q.points}đ): ${st === 'solved' ? 'Đạt' : st === 'attempted' ? 'Đang làm' : 'Chưa làm'}`}
                          className=${`h-1.5 rounded-full ${cls}`}
                        />
                      `;
                    })}
                  </div>
                </button>
              `;
            })}
      </div>
    </aside>
  `;
}
