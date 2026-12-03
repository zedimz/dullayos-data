'use strict';

/* ═══════════════════════════════════════════════════════
   21. SETTINGS
   ═══════════════════════════════════════════════════════ */
function renderSettings() {
  var w = $('worker-url-display');
  var a = $('account-display');
  if (w) w.textContent = WORKER_URL;
  if (a) {
    var u = AUTH.user;
    a.textContent = u ? (u.name + ' (@' + u.username + ') · ' + (u.role === 'owner' ? 'Owner' : 'Admin')) : '(belum login)';
  }
}
