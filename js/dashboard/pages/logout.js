'use strict';

/* ═══════════════════════════════════════════════════════
   23. LOGOUT — hapus sesi di server + di browser
   ═══════════════════════════════════════════════════════ */
function handleLogout() {
  openConfirm('Keluar', 'Yakin mau keluar dari dashboard?', function() {
    showToast('👋 Sampai jumpa!', 'info');
    var done = function() { redirectToLogin(); };
    fetch(WORKER_URL + '/auth/logout', { method: 'POST', headers: authHeaders() })
      .then(function() { setTimeout(done, 500); })
      .catch(function() { setTimeout(done, 500); });
  });
}
