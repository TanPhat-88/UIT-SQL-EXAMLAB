import { html, useEffect, useRef, useState } from '../utils/html.js?v=4';

let monacoLoadPromise = null;

function ensureMonacoLoaded() {
  if (window.monaco) return Promise.resolve(window.monaco);
  if (monacoLoadPromise) return monacoLoadPromise;

  monacoLoadPromise = new Promise((resolve, reject) => {
    const tryInit = () => {
      if (window.monaco) {
        resolve(window.monaco);
        return;
      }
      if (typeof window.require === 'function') {
        window.require.config({
          paths: { vs: 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.52.2/min/vs' },
        });
        window.require(
          ['vs/editor/editor.main'],
          () => resolve(window.monaco),
          (err) => reject(err)
        );
      } else {
        reject(new Error('Monaco AMD loader unavailable'));
      }
    };

    if (typeof window.require === 'function' || window.monaco) {
      tryInit();
    } else {
      let attempts = 0;
      const timer = setInterval(() => {
        attempts++;
        if (typeof window.require === 'function' || window.monaco) {
          clearInterval(timer);
          tryInit();
        } else if (attempts > 25) {
          clearInterval(timer);
          reject(new Error('Monaco loader timed out (offline fallback active)'));
        }
      }, 150);
    }
  });

  return monacoLoadPromise;
}

export function MonacoSqlEditor({
  value,
  onChange,
  theme = 'dark',
  schema,
  onRun,
  onSubmit,
  onCycleLeftTab,
  onCycleQuestion,
}) {
  const containerRef = useRef(null);
  const editorRef = useRef(null);
  const completionDisposableRef = useRef(null);
  const onRunRef = useRef(onRun);
  const onSubmitRef = useRef(onSubmit);
  const onChangeRef = useRef(onChange);
  const onCycleLeftTabRef = useRef(onCycleLeftTab);
  const onCycleQuestionRef = useRef(onCycleQuestion);
  const [fallbackMode, setFallbackMode] = useState(false);

  onRunRef.current = onRun;
  onSubmitRef.current = onSubmit;
  onChangeRef.current = onChange;
  onCycleLeftTabRef.current = onCycleLeftTab;
  onCycleQuestionRef.current = onCycleQuestion;

  useEffect(() => {
    let disposed = false;
    ensureMonacoLoaded()
      .then((monaco) => {
        if (disposed || !containerRef.current) return;

        // Define custom high-contrast obsidian dark theme & crisp paper light theme
        monaco.editor.defineTheme('examlab-dark', {
          base: 'vs-dark',
          inherit: true,
          rules: [
            { token: 'keyword', foreground: '818cf8', fontStyle: 'bold' },
            { token: 'string.sql', foreground: '34d399' },
            { token: 'number', foreground: 'fbbf24' },
            { token: 'comment', foreground: '64748b', fontStyle: 'italic' },
          ],
          colors: {
            'editor.background': '#0D1321',
            'editor.lineHighlightBackground': '#162036',
            'editorLineNumber.foreground': '#475569',
            'editorLineNumber.activeForeground': '#a5b4fc',
            'editor.selectionBackground': '#4f46e544',
          },
        });

        monaco.editor.defineTheme('examlab-light', {
          base: 'vs',
          inherit: true,
          rules: [
            { token: 'keyword', foreground: '4338ca', fontStyle: 'bold' },
            { token: 'string.sql', foreground: '047857' },
            { token: 'number', foreground: 'b45309' },
            { token: 'comment', foreground: '94a3b8', fontStyle: 'italic' },
          ],
          colors: {
            'editor.background': '#FFFFFF',
            'editor.lineHighlightBackground': '#F1F5F9',
            'editorLineNumber.foreground': '#94a3b8',
            'editorLineNumber.activeForeground': '#4f46e5',
            'editor.selectionBackground': '#6366f130',
          },
        });

        const editor = monaco.editor.create(containerRef.current, {
          value: value || '',
          language: 'sql',
          theme: theme === 'dark' ? 'examlab-dark' : 'examlab-light',
          fontFamily: "'JetBrains Mono', Consolas, monospace",
          fontSize: 13.5,
          lineHeight: 22,
          minimap: { enabled: false },
          automaticLayout: true,
          scrollBeyondLastLine: false,
          wordWrap: 'on',
          tabSize: 4,
          padding: { top: 12, bottom: 12 },
          renderLineHighlight: 'all',
          suggestOnTriggerCharacters: true,
          quickSuggestions: { other: true, comments: false, strings: false },
        });

        editor.onDidChangeModelContent(() => {
          onChangeRef.current?.(editor.getValue());
        });

        editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
          onRunRef.current?.();
        });
        editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyMod.Shift | monaco.KeyCode.Enter, () => {
          onSubmitRef.current?.();
        });
        editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.LeftArrow, () => {
          onCycleLeftTabRef.current?.(-1);
        });
        editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.RightArrow, () => {
          onCycleLeftTabRef.current?.(1);
        });
        editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.UpArrow, () => {
          onCycleQuestionRef.current?.(-1);
        });
        editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.DownArrow, () => {
          onCycleQuestionRef.current?.(1);
        });

        editorRef.current = editor;
      })
      .catch(() => {
        if (!disposed) setFallbackMode(true);
      });

    return () => {
      disposed = true;
      if (editorRef.current) {
        editorRef.current.dispose();
        editorRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (window.monaco && editorRef.current) {
      window.monaco.editor.setTheme(theme === 'dark' ? 'examlab-dark' : 'examlab-light');
    }
  }, [theme]);

  useEffect(() => {
    if (editorRef.current && editorRef.current.getValue() !== (value || '')) {
      editorRef.current.setValue(value || '');
    }
  }, [value]);

  // Register schema-aware autocomplete for active exam tables & columns
  useEffect(() => {
    if (!window.monaco || !schema) return;
    if (completionDisposableRef.current) {
      completionDisposableRef.current.dispose();
      completionDisposableRef.current = null;
    }

    const keywords = [
      'SELECT', 'DISTINCT', 'TOP 1 WITH TIES', 'FROM', 'JOIN', 'INNER JOIN', 'LEFT JOIN',
      'ON', 'WHERE', 'GROUP BY', 'HAVING', 'ORDER BY', 'ASC', 'DESC',
      'INTERSECT', 'EXCEPT', 'UNION', 'NOT EXISTS', 'EXISTS', 'IN', 'NOT IN', 'BETWEEN',
      'IS NULL', 'IS NOT NULL', 'ISNULL', 'COUNT', 'SUM', 'AVG', 'MIN', 'MAX',
      'YEAR', 'MONTH', 'DAY', 'DATEDIFF', 'CAST', 'ALL', 'ANY', 'WITH',
      'CREATE TABLE', 'PRIMARY KEY', 'FOREIGN KEY', 'REFERENCES', 'ALTER TABLE',
      'ADD CONSTRAINT', 'CHECK', 'CREATE TRIGGER', 'FOR INSERT', 'FOR UPDATE', 'FOR DELETE',
      'BEGIN', 'END', 'IF EXISTS', 'ROLLBACK TRANSACTION', 'RAISERROR', 'INSERTED', 'DELETED',
    ];

    completionDisposableRef.current = window.monaco.languages.registerCompletionItemProvider('sql', {
      provideCompletionItems: (model, position) => {
        const word = model.getWordUntilPosition(position);
        const range = {
          startLineNumber: position.lineNumber,
          endLineNumber: position.lineNumber,
          startColumn: word.startColumn,
          endColumn: word.endColumn,
        };
        const suggestions = [];
        for (const kw of keywords) {
          suggestions.push({
            label: kw,
            kind: window.monaco.languages.CompletionItemKind.Keyword,
            insertText: kw,
            range,
          });
        }
        for (const tbl of schema.tables || []) {
          suggestions.push({
            label: tbl.name,
            kind: window.monaco.languages.CompletionItemKind.Struct,
            insertText: tbl.name,
            detail: `Bảng (${tbl.columns.length} cột)`,
            range,
          });
          for (const col of tbl.columns) {
            suggestions.push({
              label: col.name,
              kind: window.monaco.languages.CompletionItemKind.Field,
              insertText: col.name,
              detail: `${tbl.name}.${col.name} (${col.type})`,
              range,
            });
          }
        }
        return { suggestions };
      },
    });

    return () => {
      if (completionDisposableRef.current) {
        completionDisposableRef.current.dispose();
        completionDisposableRef.current = null;
      }
    };
  }, [schema?.id]);

  if (fallbackMode) {
    return html`
      <textarea
        value=${value || ''}
        onChange=${(e) => onChange?.(e.target.value)}
        onKeyDown=${(e) => {
          if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey) {
            if (e.key === 'ArrowLeft') {
              e.preventDefault();
              onCycleLeftTab?.(-1);
              return;
            }
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              onCycleLeftTab?.(1);
              return;
            }
            if (e.key === 'ArrowUp') {
              e.preventDefault();
              onCycleQuestion?.(-1);
              return;
            }
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              onCycleQuestion?.(1);
              return;
            }
          }
          if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            if (e.shiftKey) onSubmit?.();
            else onRun?.();
          }
        }}
        spellCheck=${false}
        placeholder="-- Nhập câu lệnh T-SQL (SQL Server) tại đây... (Ctrl+Enter: Chạy thử | Ctrl+Shift+Enter: Nộp bài)"
        className="w-full h-full resize-none p-4 font-mono text-[13.5px] leading-relaxed bg-white dark:bg-obsidian-900 text-slate-900 dark:text-slate-100 focus:outline-none"
      />
    `;
  }

  return html`<div ref=${containerRef} className="w-full h-full" />`;
}
