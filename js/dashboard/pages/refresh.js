'use strict';

/* ═══════════════════════════════════════════════════════
   24. REFRESH ALL
   ═══════════════════════════════════════════════════════ */
function refreshAll() {
  showLoading('Refresh dari GitHub...');
  loadState().then(function(res) {
    hideLoading();
    renderPage(S.page);
    updateBadges();
    if (res.ok) showToast('✅ Data dari GitHub', 'success');
    else showToast('⚠️ ' + (res.error || 'gagal load'), 'info');
  }).catch(function(e) {
    hideLoading();
    showToast('⚠️ ' + e.message, 'error');
  });
}
