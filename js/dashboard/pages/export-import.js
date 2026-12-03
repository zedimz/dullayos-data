'use strict';

/* ═══════════════════════════════════════════════════════
   22. EXPORT / IMPORT
   ═══════════════════════════════════════════════════════ */
function exportData() {
  var data = JSON.stringify(S.data, null, 2);
  var blob = new Blob([data], { type: 'application/json' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = 'dullayos-backup-' + new Date().toISOString().slice(0, 10) + '.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  logActivity('export', 'data', 'Export semua data');
  showToast('✅ Data berhasil di-export', 'success');
}

function importData(event) {
  var file = event.target.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function(e) {
    try {
      var imported = JSON.parse(e.target.result);
      if (typeof imported !== 'object' || imported === null) throw new Error('Format salah');
      DATA_KEYS.forEach(function(k) {
        if (Array.isArray(imported[k])) S.data[k] = imported[k];
      });
      updateBadges();
      renderPage(S.page);
      logActivity('import', 'data', 'Import semua data');
      showToast('✅ Data berhasil di-import', 'success');

      showLoading('Sync ke GitHub...');
      saveState().then(function() { hideLoading(); })
        .catch(function() { hideLoading(); });
    } catch (err) {
      showToast('❌ File tidak valid: ' + err.message, 'error');
    }
  };
  reader.readAsText(file);
  event.target.value = '';
}

function resetAll() {
  openConfirm(
    'Reset Semua Data',
    'Yakin hapus SEMUA data? Data di GitHub juga akan ditimpa!',
    function() {
      S.data = { artikel: [], testimoni: [], galeri: [], peralatan: [], tim: [] };
      S.activity = [];
      saveActivity();
      updateBadges();
      renderPage(S.page);
      showToast('🗑️ Semua data dihapus', 'success');
      showLoading('Sync ke GitHub...');
      saveState().then(function() { hideLoading(); })
        .catch(function() { hideLoading(); });
    }
  );
}
