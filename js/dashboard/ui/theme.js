'use strict';

/* ═══════════════════════════════════════════════════════
   10. THEME
   ═══════════════════════════════════════════════════════ */
function initTheme() {
  var saved = 'light';
  try { saved = localStorage.getItem('dulLayos_theme') || 'light'; } catch(e) {}
  applyTheme(saved);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try { localStorage.setItem('dulLayos_theme', theme); } catch(e) {}
  var icon = $('themeIcon');
  if (icon) icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}

function toggleTheme() {
  var current = document.documentElement.getAttribute('data-theme') || 'light';
  var next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  showToast(next === 'dark' ? '🌙 Mode gelap aktif' : '☀️ Mode terang aktif', 'info');
}
