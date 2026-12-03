'use strict';

/* ═══════════════════════════════════════════════════════
   8. TOAST
   ═══════════════════════════════════════════════════════ */
function showToast(msg, type, duration) {
  type = type || 'info';
  duration = duration || 3000;
  var t = $('toast');
  if (!t) return;

  t.textContent = msg;
  t.className = 'toast ' + type;

  raf(function() {
    raf(function() { t.classList.add('show'); });
  });

  clearTimeout(S.toastTimer);
  S.toastTimer = setTimeout(function() {
    t.classList.remove('show');
  }, duration);
}
