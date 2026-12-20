/**
 * Persistent Storage for UIT SQL ExamLab (Progress across 32 exams / 288 questions + Preferences + Theme)
 */

const PROGRESS_KEY = 'uit_sql_examlab_progress_v1';
const PREFS_KEY = 'uit_sql_examlab_prefs_v1';

export function loadProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore quota error
  }
}

export function loadPrefs() {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) {
      return {
        theme: 'dark',
        sidebarOpen: true,
        lastExamId: 'LT01',
        lastQuestionId: null,
        examMode: 'practice', // 'practice' | 'exam'
      };
    }
    return {
      theme: 'dark',
      sidebarOpen: true,
      lastExamId: 'LT01',
      lastQuestionId: null,
      examMode: 'practice',
      ...JSON.parse(raw),
    };
  } catch {
    return {
      theme: 'dark',
      sidebarOpen: true,
      lastExamId: 'LT01',
      lastQuestionId: null,
      examMode: 'practice',
    };
  }
}

export function savePrefs(prefs) {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore
  }
}

export function exportProgressJson(progress) {
  const payload = {
    app: 'UIT SQL ExamLab (32 Exams)',
    version: 1,
    exportedAt: new Date().toISOString(),
    progress,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `uit-sql-examlab-progress-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
