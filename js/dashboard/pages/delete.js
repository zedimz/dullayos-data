'use strict';

/* ═══════════════════════════════════════════════════════
   18. DELETE
   ═══════════════════════════════════════════════════════ */
function deleteItem(type, id) {
  var item = (S.data[type] || []).find(function(x) { return x.id === id; });
  if (!item) return;

  var name = item.title || item.nama || item.judul || 'item';
  openConfirm(
    'Hapus ' + type.charAt(0).toUpperCase() + type.slice(1),
    'Yakin hapus "' + name + '"? Tindakan ini tidak bisa dibatalkan.',
    function() {
      var idx = S.data[type].findIndex(function(x) { return x.id === id; });
      if (idx > -1) {
        S.data[type].splice(idx, 1);
        updateBadges();
        renderList(type);
        logActivity('delete', type, 'Hapus "' + name + '" dari ' + type);
        showToast('🗑️ Berhasil dihapus', 'success');

        showLoading('Sync ke GitHub...');
        saveState().then(function(res) {
          hideLoading();
          if (res.ok) showToast('☁️ Tersimpan di GitHub', 'success');
          else showToast('⚠️ Gagal sync: ' + (res.error || 'cek koneksi'), 'error');
          if (S.page === 'overview') renderOverview();
        }).catch(function(e) {
          hideLoading();
          showToast('⚠️ Gagal sync: ' + e.message, 'error');
        });
      }
    }
  );
}
