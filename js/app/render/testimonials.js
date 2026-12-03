'use strict';

/* ═══════════════════════════════════════════════════════
   RENDER — TESTIMONI
   ═══════════════════════════════════════════════════════ */
function renderTestimoni() {
  var track = $('testiTrack');
  if (!track) return;

  if (S.apiStatus === 'error') {
    track.innerHTML = '<div style="width:100%;">' + emptyStateWithRetry('fa-triangle-exclamation', 'Gagal Memuat Testimoni', 'Tidak bisa terhubung ke server.') + '</div>';
    return;
  }

  if (TESTIMONI_DATA.length === 0) {
    track.innerHTML = '<div style="width:100%;">' + emptyState('fa-star', 'Belum Ada Testimoni', 'Testimoni pelanggan akan tampil di sini setelah ditambahkan dari dashboard admin.') + '</div>';
    return;
  }

  var html = '';
  TESTIMONI_DATA.forEach(function(t) {
    var rating = Math.max(1, Math.min(5, t.rating || 5));
    var stars = '';
    for (var i = 0; i < rating; i++) stars += '<i class="fa-solid fa-star"></i>';
    var initial = (t.nama || '?').charAt(0).toUpperCase();

    html += '<div class="testi-card">' +
      '<div class="testi-stars">' + stars + '</div>' +
      '<p class="testi-text">"' + esc(t.text) + '"</p>' +
      '<div class="testi-author">' +
        '<div class="testi-avatar">' + esc(initial) + '</div>' +
        '<div>' +
          '<div class="testi-name">' + esc(t.nama) + '</div>' +
          '<div class="testi-role">' + esc(t.role) + '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  });
  track.innerHTML = html;
}
