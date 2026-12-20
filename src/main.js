import { ReactDOM, html } from './utils/html.js?v=6';
import { App } from './App.js?v=6';

const rootEl = document.getElementById('root');

try {
  const root = ReactDOM.createRoot(rootEl);
  root.render(html`<${App} />`);
} catch (err) {
  console.error('Failed to mount UIT SQL ExamLab:', err);
  rootEl.innerHTML = `
    <div style="padding:32px;font-family:Inter,sans-serif;color:#f87171;background:#070B14;min-height:100vh;">
      <h2 style="margin:0 0 12px 0;font-size:18px;">Lỗi khởi động UIT SQL ExamLab</h2>
      <p style="color:#cbd5e1;font-size:14px;">Vui lòng chạy ứng dụng thông qua <code>start.bat</code> (HTTP local server) thay vì mở trực tiếp file HTML.</p>
      <pre style="margin-top:16px;padding:12px;background:#0f172a;border-radius:8px;overflow:auto;font-size:12px;color:#fca5a5;">${String(err?.stack || err)}</pre>
    </div>
  `;
}
