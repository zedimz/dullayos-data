'use strict';

/* ═══════════════════════════════════════════════════════
   THEME
   ═══════════════════════════════════════════════════════ */
function applyTheme(theme) {
  var actual = theme;
  if (theme === 'auto') {
    actual = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.setAttribute('data-theme', actual);
  try { localStorage.setItem('dl-theme', theme); } catch(e) {}
  var icon = $('themeIcon');
  if (icon) icon.className = actual === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}

function toggleTheme() {
  var current = 'light';
  try { current = localStorage.getItem('dl-theme') || 'light'; } catch(e) {}
  var next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  showToast(next === 'dark' ? '🌙 Mode gelap aktif' : '☀️ Mode terang aktif', 'info');
}

function initTheme_safe() {
  var saved = 'light';
  try { saved = localStorage.getItem('dl-theme') || 'light'; } catch(e) {}
  applyTheme(saved);
}
