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
    const label = english() ? (dark ? 'Light theme' : 'Dark theme') : (dark ? 'Tema chiaro' : 'Tema scuro');
    button.innerHTML = '<span class="theme-toggle-icon" aria-hidden="true">' + (dark ? '☀' : '☾') + '</span><span class="theme-toggle-label">' + label + '</span>';
    button.setAttribute('role','switch'); button.setAttribute('aria-checked',String(dark)); button.setAttribute('aria-pressed',String(dark));
    button.setAttribute('aria-label', english() ? (dark ? 'Switch to light theme' : 'Switch to dark theme') : (dark ? 'Passa al tema chiaro' : 'Passa allo scuro'));
    button.title = english() ? (dark ? 'Current theme: dark. Switch to light.' : 'Current theme: light. Switch to dark.') : (dark ? 'Tema attivo: scuro. Passa al chiaro.' : 'Tema attivo: chiaro. Passa allo scuro.');
  }
  function paint(theme) {
    current = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = current;
    document.documentElement.style.colorScheme = current;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', current === 'dark' ? DARK_COLOR : (isMobile() ? '#f3f7f5' : LIGHT_COLOR));
    const manifest = document.querySelector('link[rel="manifest"]');
    if (manifest) manifest.setAttribute('href', current === 'dark'
      ? (isMobile() ? '/mobile-dark.webmanifest' : '/manifest-dark.webmanifest')
      : (isMobile() ? '/mobile.webmanifest' : '/manifest.webmanifest'));
    updateButton();
    window.dispatchEvent(new Event('app-theme-change'));
  }
  const endpoint = () => isMobile() ? '/api/mobile/theme' : '/api/ui/theme';
  async function load() {
    try {
      const result = await fetch(endpoint(), {credentials:'same-origin',cache:'no-store'});
      if (!result.ok) throw new Error('theme_load_failed');
      const data = await result.json();
      csrf = data.csrf || '';
      paint(data.theme);
    } catch (_) { paint('light'); }
  }
  async function toggle() {
    const previous = current;
    const next = previous === 'dark' ? 'light' : 'dark';
    paint(next);
    try {
      const response = await fetch(endpoint(), {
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