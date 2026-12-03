'use strict';

/* ═══════════════════════════════════════════════════════
   13. OVERVIEW
   ═══════════════════════════════════════════════════════ */
function renderOverview() {
  var elA = $('stat-artikel'); if (elA) elA.textContent = S.data.artikel.length;
  var elT = $('stat-testimoni'); if (elT) elT.textContent = S.data.testimoni.length;
  var elG = $('stat-galeri'); if (elG) elG.textContent = S.data.galeri.length;
  var elP = $('stat-peralatan'); if (elP) elP.textContent = S.data.peralatan.length;
  var elTi = $('stat-tim'); if (elTi) elTi.textContent = S.data.tim.length;

  try {
    var raw = JSON.stringify(S.data);
    var kb = (raw.length / 1024).toFixed(1);
    var elS = $('stat-storage');
    if (elS) elS.textContent = kb + ' KB';
  } catch(e) {
    var elS2 = $('stat-storage');
    if (elS2) elS2.textContent = '0 KB';
  }

  var dot = $('backend-dot');
  var desc = $('backend-desc');
  if (dot) {
    // FIX #3: pake class '.active' / '.error' sesuai CSS
    dot.classList.remove('active', 'error');
    if (S.connected) {
      dot.classList.add('active');
      if (desc) desc.textContent = 'GitHub via Worker · ' + (S.lastSync ? formatTime(S.lastSync) : 'terhubung');
    } else {
      dot.classList.add('error');
      if (desc) desc.textContent = 'Belum terhubung — cek koneksi';
    }
  }

  updateBadges();
  renderActivity();
}

function updateBadges() {
  DATA_KEYS.forEach(function(type) {
    var el = $('badge-' + type);
    if (el) el.textContent = (S.data[type] || []).length;
  });
}

function renderActivity() {
  var list = $('activityList');
  if (!list) return;

  if (S.activity.length === 0) {
    list.innerHTML = '<div class="empty-state-sm"><i class="fa-solid fa-inbox"></i><p>Belum ada aktivitas</p></div>';
    return;
  }

  var html = '';
  S.activity.slice(0, 10).forEach(function(a) {
    var icon = 'fa-circle-info';
    if (a.action === 'add') icon = 'fa-plus';
    else if (a.action === 'edit') icon = 'fa-pen';
    else if (a.action === 'delete') icon = 'fa-trash';
    else if (a.action === 'import') icon = 'fa-file-import';
    else if (a.action === 'export') icon = 'fa-file-export';
    else if (a.action === 'sync') icon = 'fa-cloud-arrow-up';

    html += '<div class="activity-item">' +
      '<div class="activity-icon"><i class="fa-solid ' + icon + '"></i></div>' +
      '<div class="activity-body">' +
        '<div class="activity-text">' + (a.by ? '<strong>' + escapeHtml(a.by) + '</strong> · ' : '') + escapeHtml(a.detail || (a.action + ' ' + a.type)) + '</div>' +
        '<div class="activity-time">' + formatTime(a.time) + '</div>' +
      '</div>' +
    '</div>';
  });
  list.innerHTML = html;
}

function clearActivityLog() {
  openConfirm('Bersihkan Aktivitas', 'Yakin hapus semua log aktivitas?', function() {
    S.activity = [];
    saveActivity();
    renderActivity();
    showToast('Aktivitas dibersihkan', 'success');
  });
}
