(() => {
  'use strict';
  const KEY = 'ui_theme';
  const DARK_COLOR = '#111b1a';
  const LIGHT_COLOR = '#f5f8f7';
  const $ = id => document.getElementById(id);
  let current = 'light';
  let csrf = '';
  const isMobile = () => location.pathname.startsWith('/mobile');
  function paint(theme) {
    current = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = current;
    document.documentElement.style.colorScheme = current;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', current === 'dark' ? DARK_COLOR : (isMobile() ? '#f3f7f5' : LIGHT_COLOR));\n    window.dispatchEvent(new Event('app-theme-change'));
    const button = $('themeToggle');
    if (button) {
      button.textContent = current === 'dark' ? '☀' : '☾';
      button.setAttribute('aria-pressed', String(current === 'dark'));
      button.setAttribute('aria-label', current === 'dark' ? 'Attiva tema chiaro' : 'Attiva tema scuro');
      button.title = current === 'dark' ? 'Tema chiaro' : 'Tema scuro';
    }
  }
  async function load() {
    try {
      const response = await fetch('/api/status', {credentials:'same-origin',cache:'no-store'});
      if (response.ok) { const status = await response.json(); csrf = status.csrf || ''; }
      const result = await fetch('/api/ui/theme', {credentials:'same-origin',cache:'no-store'});
      if (result.ok) { const data = await result.json(); paint(data.theme); }
      else paint('light');
    } catch (_) { paint('light'); }
  }
  async function toggle() {
    const next = current === 'dark' ? 'light' : 'dark';
    paint(next);
    try {
      const response = await fetch('/api/ui/theme', {
        method:'POST', credentials:'same-origin', cache:'no-store',
        headers:{'Content-Type':'application/json','X-CSRF-Token':csrf},
        body:JSON.stringify({theme:next})
      });
      if (!response.ok) throw new Error('theme_save_failed');
    } catch (_) {
      paint(current === next ? (next === 'dark' ? 'light' : 'dark') : current);
      const live = $('themeStatus');
      if (live) live.textContent = 'Preferenza tema non salvata sul server.';
    }
  }
  document.addEventListener('DOMContentLoaded', () => {
    const button = $('themeToggle');
    if (button) button.addEventListener('click', toggle);
    paint('light');
    void load();
  });
})();