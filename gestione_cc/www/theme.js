(() => {
  'use strict';
  const DARK_COLOR = '#111b1a';
  const LIGHT_COLOR = '#f5f8f7';
  const $ = id => document.getElementById(id);
  let current = 'light';
  let csrf = '';
  const isMobile = () => location.pathname.startsWith('/mobile');
  const english = () => window.getAppLanguage?.() === 'en';
  function updateButton() {
    const button = $('themeToggle');
    if (!button) return;
    const dark = current === 'dark';
    button.textContent = dark ? '☀' : '☾';
    button.setAttribute('aria-pressed', String(dark));
    button.setAttribute('aria-label', english() ? (dark ? 'Switch to light theme' : 'Switch to dark theme') : (dark ? 'Attiva tema chiaro' : 'Attiva tema scuro'));
    button.title = english() ? (dark ? 'Light theme' : 'Dark theme') : (dark ? 'Tema chiaro' : 'Tema scuro');
  }
  function paint(theme) {
    current = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = current;
    document.documentElement.style.colorScheme = current;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', current === 'dark' ? DARK_COLOR : (isMobile() ? '#f3f7f5' : LIGHT_COLOR));
    updateButton();
    window.dispatchEvent(new Event('app-theme-change'));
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
    const previous = current;
    const next = previous === 'dark' ? 'light' : 'dark';
    paint(next);
    try {
      const response = await fetch('/api/ui/theme', {
        method:'POST', credentials:'same-origin', cache:'no-store',
        headers:{'Content-Type':'application/json','X-CSRF-Token':csrf},
        body:JSON.stringify({theme:next})
      });
      if (!response.ok) throw new Error('theme_save_failed');
    } catch (_) {
      paint(previous);
      const live = $('themeStatus');
      if (live) live.textContent = english() ? 'Theme preference could not be saved.' : 'Preferenza tema non salvata sul server.';
    }
  }
  document.addEventListener('DOMContentLoaded', () => {
    const button = $('themeToggle');
    if (button) button.addEventListener('click', toggle);
    paint('light');
    void load();
  });
  window.addEventListener('app-language-change', updateButton);
})();