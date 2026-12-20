import { html, useState, useEffect, useMemo, useRef, useCallback } from './utils/html.js?v=4';
import { EXAMS, EXAM_MAP } from './data/exams/index.js?v=6';
import {
  runUserQueryOnSample,
  gradeQuestion,
  gradeFullExam,
  getSqlEngine,
} from './engine/sqlGrader.js';
import {
  loadProgress,
  saveProgress,
  loadPrefs,
  savePrefs,
  exportProgressJson,
} from './utils/storage.js';
import { ExamSidebar, computeExamScore } from './components/ExamSidebar.js?v=6';
import { QuestionNavigator } from './components/QuestionNavigator.js?v=5';
import { SchemaViewerTab, SampleDataTab } from './components/SchemaAndDataTabs.js?v=4';
import { MonacoSqlEditor } from './components/MonacoSqlEditor.js?v=4';
import { OutputConsole } from './components/OutputConsole.js?v=4';
import { ExamSummaryModal, OverviewModal } from './components/ExamModals.js?v=6';

const TYPE_BADGE = {
  DDL: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30',
  CHECK: 'bg-fuchsia-500/15 text-fuchsia-700 dark:text-fuchsia-300 border-fuchsia-500/30',
  TRIGGER: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
  SELECT: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
};

function formatTimer(sec) {
  const s = Math.max(0, sec);
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

export function App() {
  const initialPrefs = useMemo(() => loadPrefs(), []);
  const [progress, setProgress] = useState(() => loadProgress());
  const [theme, setTheme] = useState(initialPrefs.theme || 'dark');
  const [sidebarOpen, setSidebarOpen] = useState(initialPrefs.sidebarOpen !== false);
  const [examMode, setExamMode] = useState(initialPrefs.examMode || 'practice'); // 'practice' | 'exam'

  // Active Exam & Question
  const [activeExamId, setActiveExamId] = useState(() =>
    EXAM_MAP[initialPrefs.lastExamId] ? initialPrefs.lastExamId : EXAMS[0].id
  );
  const activeExam = EXAM_MAP[activeExamId] || EXAMS[0];

  const [activeQuestionId, setActiveQuestionId] = useState(() => {
    const found = activeExam.questions.find((q) => q.id === initialPrefs.lastQuestionId);
    return found ? found.id : activeExam.questions[0].id;
  });
  const activeQuestion =
    activeExam.questions.find((q) => q.id === activeQuestionId) || activeExam.questions[0];
  const activeSchema = activeExam.schema;

  // Sidebar Filters
  const [tierFilter, setTierFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Left Tabs & Spoilers
  const [leftTab, setLeftTab] = useState('problem'); // 'problem' | 'schema' | 'data'
  const [showHint, setShowHint] = useState(false);
  const [showTrap, setShowTrap] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  // Timer (75 minutes = 4500s)
  const [secondsLeft, setSecondsLeft] = useState(75 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Modals & Grading All
  const [showOverview, setShowOverview] = useState(false);
  const [isGradingAll, setIsGradingAll] = useState(false);
  const [gradingProgress, setGradingProgress] = useState(null);
  const [examSummary, setExamSummary] = useState(null);

  // Editor & Console
  const [code, setCode] = useState(
    () => progress[activeQuestion.id]?.savedSql ?? activeQuestion.starterSql ?? ''
  );
  const [consoleMode, setConsoleMode] = useState(null); // null | 'run' | 'grade'
  const [runOutput, setRunOutput] = useState(null);
  const [gradeReport, setGradeReport] = useState(null);
  const [isBusy, setIsBusy] = useState(false);
  const [engineReady, setEngineReady] = useState(false);

  // Split Pane Ratios
  const [leftWidthPct, setLeftWidthPct] = useState(44);
  const [editorHeightPct, setEditorHeightPct] = useState(55);
  const workspaceRef = useRef(null);
  const rightPaneRef = useRef(null);
  const fileInputRef = useRef(null);

  // Pre-warm SQLite WASM
  useEffect(() => {
    getSqlEngine()
      .then(() => setEngineReady(true))
      .catch(() => setEngineReady(false));
  }, []);

  // Sync Dark/Light Mode + Preferences
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    savePrefs({
      theme,
      sidebarOpen,
      lastExamId: activeExamId,
      lastQuestionId: activeQuestionId,
      examMode,
    });
  }, [theme, sidebarOpen, activeExamId, activeQuestionId, examMode]);

  // Countdown Timer tick
  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  // Switch active question -> restore saved draft & reset console/spoilers
  useEffect(() => {
    const saved = progress[activeQuestion.id]?.savedSql;
    setCode(saved !== undefined ? saved : activeQuestion.starterSql || '');
    setShowHint(false);
    setShowTrap(false);
    setShowSolution(false);
    setConsoleMode(null);
    setRunOutput(null);
    setGradeReport(null);
  }, [activeQuestion.id]);

  // Select a different Exam
  const handleSelectExam = useCallback((examId) => {
    const nextExam = EXAM_MAP[examId];
    if (!nextExam) return;
    setActiveExamId(examId);
    setActiveQuestionId(nextExam.questions[0].id);
    setLeftTab('problem');
    setSecondsLeft((nextExam.durationMinutes || 75) * 60);
    setTimerRunning(false);
  }, []);

  // Toggle Exam Mode (Thi thật vs Ôn luyện)
  const handleModeChange = (mode) => {
    setExamMode(mode);
    if (mode === 'exam') {
      setShowHint(false);
      setShowTrap(false);
      setShowSolution(false);
      if (secondsLeft === 75 * 60) setTimerRunning(true);
    }
  };

  // Persist SQL draft
  const handleCodeChange = useCallback(
    (nextCode) => {
      setCode(nextCode);
      setProgress((prev) => {
        const cur = prev[activeQuestion.id] || { status: 'todo', attempts: 0 };
        const updated = {
          ...prev,
          [activeQuestion.id]: { ...cur, savedSql: nextCode },
        };
        saveProgress(updated);
        return updated;
      });
    },
    [activeQuestion.id]
  );

  // Run on Sample DB
  const handleRun = useCallback(async () => {
    setIsBusy(true);
    setConsoleMode('run');
    try {
      const res = await runUserQueryOnSample(activeSchema, code);
      setRunOutput(res);
    } finally {
      setIsBusy(false);
    }
  }, [activeSchema, code]);

  // Submit & Differential Grade single question
  const handleSubmit = useCallback(async () => {
    setIsBusy(true);
    setConsoleMode('grade');
    try {
      const report = await gradeQuestion(activeQuestion, activeSchema, code);
      setGradeReport(report);

      setProgress((prev) => {
        const cur = prev[activeQuestion.id] || { status: 'todo', attempts: 0 };
        const nextStatus = report.passed
          ? 'solved'
          : cur.status === 'solved'
          ? 'solved'
          : 'attempted';
        const updated = {
          ...prev,
          [activeQuestion.id]: {
            ...cur,
            savedSql: code,
            status: nextStatus,
            attempts: (cur.attempts || 0) + 1,
            solvedAt: report.passed ? new Date().toISOString() : cur.solvedAt,
          },
        };
        saveProgress(updated);
        return updated;
      });
    } finally {
      setIsBusy(false);
    }
  }, [activeQuestion, activeSchema, code]);

  // Grade All 9 Questions of the Active Exam
  const handleGradeFullExam = async () => {
    setIsGradingAll(true);
    setExamSummary(null);
    setTimerRunning(false);
    try {
      const result = await gradeFullExam(
        activeExam,
        (q) => (q.id === activeQuestion.id ? code : progress[q.id]?.savedSql || ''),
        (step, total, q) => setGradingProgress({ step, total, q })
      );
      setExamSummary(result);

      setProgress((prev) => {
        const updated = { ...prev };
        for (const it of result.items) {
          if (it.status === 'Chưa làm') continue;
          const cur = updated[it.question.id] || { status: 'todo', attempts: 0 };
          updated[it.question.id] = {
            ...cur,
            savedSql: it.question.id === activeQuestion.id ? code : cur.savedSql || '',
            status: it.passed ? 'solved' : cur.status === 'solved' ? 'solved' : 'attempted',
            attempts: (cur.attempts || 0) + 1,
            solvedAt: it.passed ? new Date().toISOString() : cur.solvedAt,
          };
        }
        saveProgress(updated);
        return updated;
      });
    } finally {
      setIsGradingAll(false);
      setGradingProgress(null);
    }
  };

  const LEFT_TABS = ['problem', 'schema', 'data'];

  const handleCycleLeftTab = useCallback((delta) => {
    setLeftTab((cur) => {
      const idx = LEFT_TABS.indexOf(cur);
      const next = (idx + delta + LEFT_TABS.length) % LEFT_TABS.length;
      return LEFT_TABS[next];
    });
  }, []);

  const handleCycleQuestion = useCallback(
    (delta) => {
      const idx = activeExam.questions.findIndex((q) => q.id === activeQuestion.id);
      if (idx === -1) return;
      const nextIdx = Math.min(activeExam.questions.length - 1, Math.max(0, idx + delta));
      if (nextIdx !== idx) {
        setActiveQuestionId(activeExam.questions[nextIdx].id);
      }
    },
    [activeExam, activeQuestion.id]
  );

  // Global Ctrl + Arrow shortcuts:
  // Ctrl + Left/Right: switch Đề bài <-> Lược đồ CSDL <-> Dữ liệu mẫu
  // Ctrl + Up/Down: switch previous/next question in current exam
  useEffect(() => {
    const onKeyDown = (e) => {
      if (!(e.ctrlKey || e.metaKey) || e.shiftKey || e.altKey) return;
      // Do not hijack Ctrl+Arrow inside search inputs
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input') return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleCycleLeftTab(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleCycleLeftTab(1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        handleCycleQuestion(-1);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        handleCycleQuestion(1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleCycleLeftTab, handleCycleQuestion]);

  const handleNextQuestion = () => {
    handleCycleQuestion(1);
  };

  const handleJumpFromSummary = (qId, report) => {
    setActiveQuestionId(qId);
    if (report) {
      setTimeout(() => {
        setConsoleMode('grade');
        setGradeReport(report);
      }, 30);
    }
  };

  // Horizontal & Vertical Resizers
  const startHorizontalResize = (e) => {
    e.preventDefault();
    const onMove = (ev) => {
      if (!workspaceRef.current) return;
      const rect = workspaceRef.current.getBoundingClientRect();
      const pct = ((ev.clientX - rect.left) / rect.width) * 100;
      setLeftWidthPct(Math.min(68, Math.max(28, pct)));
    };
    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  const startVerticalResize = (e) => {
    e.preventDefault();
    const onMove = (ev) => {
      if (!rightPaneRef.current) return;
      const rect = rightPaneRef.current.getBoundingClientRect();
      const pct = ((ev.clientY - rect.top) / rect.height) * 100;
      setEditorHeightPct(Math.min(82, Math.max(25, pct)));
    };
    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed && typeof parsed.progress === 'object') {
          setProgress(parsed.progress);
          saveProgress(parsed.progress);
        }
      } catch {
        alert('File JSON tiến độ không hợp lệ.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleResetAllProgress = () => {
    if (confirm(`Xóa toàn bộ bài làm và điểm số của tất cả ${EXAMS.length} bộ đề?`)) {
      setProgress({});
      saveProgress({});
      setCode('');
      setShowOverview(false);
    }
  };

  const activeExamScore = useMemo(() => computeExamScore(activeExam, progress), [activeExam, progress]);
  const isTimerDanger = secondsLeft <= 180;
  const isTimerWarn = secondsLeft > 180 && secondsLeft <= 600;

  return html`
    <div className="h-screen w-screen flex flex-col bg-slate-100 dark:bg-obsidian-950 text-slate-900 dark:text-slate-100 overflow-hidden">
      <!-- Top Header Bar -->
      <header className="h-13 shrink-0 px-3.5 py-2 border-b border-slate-200 dark:border-slate-800/90 bg-white dark:bg-obsidian-900 flex items-center justify-between gap-3 shadow-xs z-20">
        <!-- Brand & Sidebar Toggle -->
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            onClick=${() => setSidebarOpen((v) => !v)}
            title=${`Ẩn / Hiện danh sách ${EXAMS.length} bộ đề`}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-obsidian-850 hover:border-indigo-400 text-slate-600 dark:text-slate-300"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white font-mono font-extrabold text-xs shadow-sm shadow-indigo-500/30">
              DB
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-sm tracking-tight text-slate-900 dark:text-white">
                  UIT SQL ExamLab
                </span>
                <span
                  title=${engineReady ? 'SQLite WebAssembly đã sẵn sàng' : 'Đang khởi tạo SQLite WebAssembly'}
                  className=${`w-2 h-2 rounded-full ${engineReady ? 'bg-emerald-500' : 'bg-amber-400 animate-pulse'}`}
                />
              </div>
              <div className="text-[10.5px] text-slate-500 dark:text-slate-400 hidden sm:block">
                ${EXAMS.length} Bộ Đề Thực Hành CSDL (${EXAMS.length * 9} câu · Chấm Differential)
              </div>
            </div>
          </div>
        </div>

        <!-- Center: Mode Switch + 75m Countdown Timer -->
        <div className="flex items-center gap-2.5">
          <!-- Mode Segmented Control -->
          <div className="hidden md:flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-obsidian-950 border border-slate-200 dark:border-slate-800 text-xs">
            <button
              onClick=${() => handleModeChange('practice')}
              className=${`px-2.5 py-1 rounded-md font-semibold transition-all ${
                examMode === 'practice'
                  ? 'bg-white dark:bg-obsidian-800 text-indigo-700 dark:text-indigo-300 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              Ôn luyện
            </button>
            <button
              onClick=${() => handleModeChange('exam')}
              className=${`px-2.5 py-1 rounded-md font-semibold transition-all ${
                examMode === 'exam'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400'
              }`}
            >
              Thi thật 75p
            </button>
          </div>

          <!-- Timer Widget -->
          <div
            className=${`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-mono text-xs font-bold ${
              isTimerDanger
                ? 'bg-rose-500/15 border-rose-500/50 text-rose-600 dark:text-rose-300 animate-pulse-soft'
                : isTimerWarn
                ? 'bg-amber-500/15 border-amber-500/40 text-amber-700 dark:text-amber-300'
                : 'bg-slate-100/90 dark:bg-obsidian-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200'
            }`}
          >
            <span>⏱</span>
            <span>${formatTimer(secondsLeft)}</span>
            <button
              onClick=${() => setTimerRunning((v) => !v)}
              title=${timerRunning ? 'Tạm dừng đồng hồ' : 'Bắt đầu bấm giờ 75 phút'}
              className="ml-1 px-1.5 py-0.5 rounded bg-white dark:bg-obsidian-800 border border-slate-200 dark:border-slate-700 text-[10px] hover:border-indigo-500"
            >
              ${timerRunning ? 'Dừng' : 'Chạy'}
            </button>
            <button
              onClick=${() => {
                setTimerRunning(false);
                setSecondsLeft(75 * 60);
              }}
              title="Đặt lại 75:00"
              className="px-1 py-0.5 rounded text-[10px] text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            >
              ↺
            </button>
          </div>
        </div>

        <!-- Right: Active Exam Score + Grade Full Exam + Overview + Dark/Light Toggle -->
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs">
            <span className="text-slate-500 dark:text-slate-400 font-medium">Điểm đề:</span>
            <span className="font-mono font-extrabold text-emerald-700 dark:text-emerald-300">
              ${activeExamScore.earned.toFixed(1)}/10
            </span>
          </div>

          <button
            onClick=${handleGradeFullExam}
            disabled=${isGradingAll || isBusy}
            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white shadow-sm shadow-indigo-500/25 disabled:opacity-50 transition-all"
          >
            Nộp cả đề
          </button>

          <button
            onClick=${() => setShowOverview(true)}
            title=${`Bảng tổng quan ${EXAMS.length} bộ đề & Sao lưu tiến độ`}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-obsidian-850 hover:border-indigo-400 text-slate-700 dark:text-slate-200"
          >
            ${EXAMS.length} Đề
          </button>

          <!-- Dark / Light Mode Toggle -->
          <button
            onClick=${() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            title=${theme === 'dark' ? 'Chuyển sang Giao diện Sáng (Light Mode)' : 'Chuyển sang Giao diện Tối (Dark Mode)'}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-obsidian-850 hover:border-indigo-400 text-amber-500 dark:text-indigo-300 transition-colors"
          >
            ${theme === 'dark'
              ? html`
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                  </svg>
                `
              : html`
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                `}
          </button>
        </div>
      </header>

      <!-- Main Body: Sidebar + Exam Workspace -->
      <div className="flex-1 flex min-h-0 overflow-hidden">
        ${sidebarOpen &&
        html`
          <${ExamSidebar}
            exams=${EXAMS}
            progress=${progress}
            activeExamId=${activeExam.id}
            onSelectExam=${handleSelectExam}
            tierFilter=${tierFilter}
            onTierFilterChange=${setTierFilter}
            searchQuery=${searchQuery}
            onSearchChange=${setSearchQuery}
          />
        `}

        <div className="flex-1 flex flex-col min-w-0 min-h-0">
          <!-- 9-Question Navigator Strip for Active Exam -->
          <${QuestionNavigator}
            exam=${activeExam}
            activeQuestionId=${activeQuestion.id}
            progress=${progress}
            onSelectQuestion=${setActiveQuestionId}
            examMode=${examMode}
          />

          <!-- Resizable Split Workspace -->
          <div ref=${workspaceRef} className="flex-1 flex min-h-0 overflow-hidden">
            <!-- Left Pane: Problem / Schema / Sample Data -->
            <div
              className="h-full flex flex-col min-w-0 bg-slate-50/70 dark:bg-obsidian-950"
              style=${{ width: `${leftWidthPct}%` }}
            >
              <!-- Left Tabs Header -->
              <div className="shrink-0 px-2.5 pt-2 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 flex items-center justify-between gap-2 overflow-x-auto">
                <div className="flex items-center gap-0.5 shrink-0">
                  ${[
                    { id: 'problem', label: `Đề bài · C${activeQuestion.qNum}` },
                    { id: 'schema', label: `Lược đồ ${activeSchema.id}` },
                    { id: 'data', label: 'Dữ liệu mẫu' },
                  ].map(
                    (t) => html`
                      <button
                        key=${t.id}
                        onClick=${() => setLeftTab(t.id)}
                        className=${`px-2.5 py-2 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap ${
                          leftTab === t.id
                            ? 'border-indigo-600 text-indigo-700 dark:text-indigo-300'
                            : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                        }`}
                      >
                        ${t.label}
                      </button>
                    `
                  )}
                </div>
                <span
                  title="Phím tắt: Ctrl + ← / → để chuyển nhanh giữa Đề bài, Lược đồ và Dữ liệu mẫu; Ctrl + ↑ / ↓ để chuyển câu"
                  className="hidden xl:inline-flex items-center gap-1 mb-1 px-2 py-0.5 rounded-md bg-slate-100 dark:bg-obsidian-800 border border-slate-200 dark:border-slate-700/80 text-[10px] font-mono text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0"
                >
                  Ctrl + ←/→
                </span>
              </div>

              <!-- Left Tab Content -->
              <div className="flex-1 overflow-y-auto p-4">
                ${leftTab === 'problem' &&
                html`
                  <div className="space-y-4">
                    <!-- Question Meta Badges (hide hints/tags in Real Exam Mode) -->
                    <div className="flex items-center gap-2 flex-wrap">
                      ${examMode !== 'exam' &&
                      html`
                        <span className=${`px-2 py-0.5 rounded-md text-[11px] font-bold border ${TYPE_BADGE[activeQuestion.gradingType] || ''}`}>
                          ${activeQuestion.gradingType}
                        </span>
                      `}
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-mono font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                        ${activeQuestion.points.toFixed(1)} điểm
                      </span>
                      ${examMode !== 'exam' &&
                      html`
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-200/80 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300">
                          ${activeQuestion.tag}
                        </span>
                      `}
                      ${examMode !== 'exam' && activeQuestion.ordered &&
                      html`<span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">Yêu cầu ORDER BY</span>`}
                      ${examMode === 'exam' &&
                      html`<span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/25">Chế độ Thi thật</span>`}
                      ${progress[activeQuestion.id]?.status === 'solved' &&
                      html`<span className="ml-auto px-2 py-0.5 rounded-md text-[11px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">✔ Đã đạt</span>`}
                    </div>

                    <!-- Question Prompt Card -->
                    <div className="p-4 rounded-2xl bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2.5">
                      <h2 className="text-[15px] font-bold text-slate-900 dark:text-white leading-snug">
                        ${examMode === 'exam'
                          ? `Câu ${activeQuestion.qNum}.`
                          : `Câu ${activeQuestion.qNum}. ${activeQuestion.title}`}
                      </h2>
                      <p className="text-[13.5px] text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                        ${activeQuestion.prompt}
                      </p>
                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 flex-wrap gap-2">
                        <span>CSDL: <strong className="font-mono text-indigo-600 dark:text-indigo-400">${activeSchema.id}</strong> (${activeSchema.tables.length} bảng)</span>
                        <button
                          onClick=${() => setLeftTab('schema')}
                          className="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold"
                        >
                          Xem bảng thuộc tính →
                        </button>
                      </div>
                    </div>

                    <!-- Exam Highlights (hidden in Real Exam Mode) -->
                    ${examMode !== 'exam' && Array.isArray(activeExam.highlights) && activeExam.highlights.length > 0 &&
                    html`
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[11px] font-semibold text-slate-400 mr-1">Trọng tâm đề:</span>
                        ${activeExam.highlights.map(
                          (h, idx) => html`
                            <span
                              key=${idx}
                              className="px-2 py-0.5 rounded-full text-[10.5px] bg-white dark:bg-obsidian-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
                            >
                              ${h}
                            </span>
                          `
                        )}
                      </div>
                    `}

                    <!-- Spoilers (Locked in Real Exam Mode!) -->
                    ${examMode === 'exam'
                      ? html`
                          <div className="p-3.5 rounded-xl border border-rose-500/30 bg-rose-500/5 text-xs text-rose-700 dark:text-rose-300 flex items-center justify-between gap-2">
                            <span>🔒 Đang bật chế độ <strong>Thi thật 75 phút</strong> — Gợi ý, Bẫy và Đáp án đã tạm ẩn.</span>
                            <button
                              onClick=${() => setExamMode('practice')}
                              className="px-2.5 py-1 rounded-md bg-white dark:bg-obsidian-800 border border-rose-300 dark:border-rose-500/40 font-semibold text-[11px] shrink-0"
                            >
                              Về Ôn luyện
                            </button>
                          </div>
                        `
                      : html`
                          <div className="space-y-2">
                            <!-- Hint -->
                            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 overflow-hidden">
                              <button
                                onClick=${() => setShowHint((v) => !v)}
                                className="w-full px-3.5 py-2.5 flex items-center justify-between text-xs font-semibold text-sky-700 dark:text-sky-300 hover:bg-slate-50 dark:hover:bg-obsidian-850"
                              >
                                <span>💡 Gợi ý hướng giải</span>
                                <span>${showHint ? '▲' : '▼'}</span>
                              </button>
                              ${showHint &&
                              html`
                                <div className="px-3.5 pb-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-2.5">
                                  ${activeQuestion.hint}
                                </div>
                              `}
                            </div>

                            <!-- Trap Warning -->
                            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 overflow-hidden">
                              <button
                                onClick=${() => setShowTrap((v) => !v)}
                                className="w-full px-3.5 py-2.5 flex items-center justify-between text-xs font-semibold text-amber-700 dark:text-amber-300 hover:bg-slate-50 dark:hover:bg-obsidian-850"
                              >
                                <span>⚠️ Cạm bẫy dễ mất điểm UIT</span>
                                <span>${showTrap ? '▲' : '▼'}</span>
                              </button>
                              ${showTrap &&
                              html`
                                <div className="px-3.5 pb-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-2.5">
                                  ${activeQuestion.trapWarning}
                                </div>
                              `}
                            </div>

                            <!-- Oracle Solution -->
                            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 overflow-hidden">
                              <button
                                onClick=${() => setShowSolution((v) => !v)}
                                className="w-full px-3.5 py-2.5 flex items-center justify-between text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-slate-50 dark:hover:bg-obsidian-850"
                              >
                                <span>✅ Xem đáp án chuẩn T-SQL (Oracle)</span>
                                <span>${showSolution ? '▲' : '▼'}</span>
                              </button>
                              ${showSolution &&
                              html`
                                <div className="p-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                                  <pre className="p-3 rounded-lg bg-slate-900 text-emerald-200 font-mono text-[11.5px] leading-relaxed overflow-x-auto whitespace-pre-wrap">${activeQuestion.solutionSql}</pre>
                                  <div className="flex justify-end">
                                    <button
                                      onClick=${() => handleCodeChange(activeQuestion.solutionSql)}
                                      className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-emerald-600 hover:bg-emerald-500 text-white"
                                    >
                                      Điền vào Editor
                                    </button>
                                  </div>
                                </div>
                              `}
                            </div>
                          </div>
                        `}
                  </div>
                `}

                ${leftTab === 'schema' && html`<${SchemaViewerTab} schema=${activeSchema} />`}
                ${leftTab === 'data' && html`<${SampleDataTab} schema=${activeSchema} />`}
              </div>
            </div>

            <!-- Horizontal Resizer -->
            <div
              onMouseDown=${startHorizontalResize}
              className="resizer-h w-1.5 shrink-0 bg-slate-200/90 dark:bg-slate-800/90"
            />

            <!-- Right Pane: SQL Editor (Top) + Output Console (Bottom) -->
            <div ref=${rightPaneRef} className="flex-1 flex flex-col min-w-0 min-h-0 bg-white dark:bg-obsidian-900">
              <!-- Editor Section -->
              <div className="flex flex-col min-h-0" style=${{ height: `${editorHeightPct}%` }}>
                <!-- Editor Toolbar -->
                <div className="shrink-0 px-3 py-2 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 bg-slate-50/70 dark:bg-obsidian-850 overflow-x-auto">
                  <div className="flex items-center gap-2 text-xs min-w-0 shrink">
                    <span className="font-mono font-bold text-slate-700 dark:text-slate-200 truncate">SQL Editor</span>
                    <span className="text-[11px] text-slate-400 hidden 2xl:inline truncate">
                      (T-SQL · Tự động lưu)
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick=${() => handleCodeChange('')}
                      className="px-2 py-1 rounded-lg text-xs font-medium whitespace-nowrap text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-800"
                    >
                      Xóa
                    </button>
                    <button
                      onClick=${handleRun}
                      disabled=${isBusy}
                      title="Ctrl + Enter"
                      className="px-2.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap border border-slate-300 dark:border-slate-700 bg-white dark:bg-obsidian-800 hover:border-indigo-500 text-slate-800 dark:text-slate-100 disabled:opacity-50 transition-all"
                    >
                      ▶ Chạy thử
                    </button>
                    <button
                      onClick=${handleSubmit}
                      disabled=${isBusy}
                      title="Ctrl + Shift + Enter"
                      className="px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm shadow-emerald-600/20 disabled:opacity-50 transition-all"
                    >
                      ✔ Nộp & Chấm
                    </button>
                  </div>
                </div>

                <!-- Monaco Editor Body -->
                <div className="flex-1 min-h-0">
                  <${MonacoSqlEditor}
                    value=${code}
                    onChange=${handleCodeChange}
                    theme=${theme}
                    schema=${activeSchema}
                    onRun=${handleRun}
                    onSubmit=${handleSubmit}
                    onCycleLeftTab=${handleCycleLeftTab}
                    onCycleQuestion=${handleCycleQuestion}
                  />
                </div>
              </div>

              <!-- Vertical Resizer -->
              <div
                onMouseDown=${startVerticalResize}
                className="resizer-v h-1.5 shrink-0 bg-slate-200/90 dark:bg-slate-800/90"
              />

              <!-- Console Section -->
              <div className="flex-1 flex flex-col min-h-0 bg-slate-50/50 dark:bg-obsidian-950">
                <div className="shrink-0 px-3.5 py-1.5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-600 dark:text-slate-300">
                    ${consoleMode === 'grade'
                      ? 'Kết quả Chấm Differential (Sample + Hidden Edge + Fuzzing)'
                      : consoleMode === 'run'
                      ? 'Kết quả Chạy thử (Sample DB)'
                      : 'Console Kết quả'}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    ${activeExam.code} · Câu ${activeQuestion.qNum}
                  </span>
                </div>
                <div className="flex-1 min-h-0">
                  <${OutputConsole}
                    mode=${consoleMode}
                    runOutput=${runOutput}
                    gradeReport=${gradeReport}
                    isBusy=${isBusy}
                    onNextQuestion=${handleNextQuestion}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Hidden File Input for JSON Import -->
      <input
        ref=${fileInputRef}
        type="file"
        accept=".json"
        onChange=${handleImportJson}
        className="hidden"
      />

      <!-- Full Exam Score Summary Modal -->
      <${ExamSummaryModal}
        summary=${examSummary}
        isGradingAll=${isGradingAll}
        gradingProgress=${gradingProgress}
        onClose=${() => setExamSummary(null)}
        onJumpToQuestion=${handleJumpFromSummary}
      />

      <!-- 32 Exams Overview Modal -->
      <${OverviewModal}
        open=${showOverview}
        exams=${EXAMS}
        progress=${progress}
        onClose=${() => setShowOverview(false)}
        onSelectExam=${handleSelectExam}
        onExportJson=${() => exportProgressJson(progress)}
        onTriggerImport=${() => fileInputRef.current?.click()}
        onResetAll=${handleResetAllProgress}
      />
    </div>
  `;
}
