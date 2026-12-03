'use strict';

/* ═══════════════════════════════════════════════════════
   RENDER — TIM
   ═══════════════════════════════════════════════════════ */
function renderTim() {
  var grid = $('teamGrid');
  if (!grid) return;

  if (S.apiStatus === 'error') {
    grid.innerHTML = emptyStateWithRetry('fa-triangle-exclamation', 'Gagal Memuat Tim', 'Tidak bisa terhubung ke server.');
    return;
  }

  if (TIM_DATA.length === 0) {
    grid.innerHTML = emptyState('fa-people-group', 'Belum Ada Tim', 'Data anggota tim akan tampil di sini setelah ditambahkan dari dashboard admin.');
    return;
  }

  var html = '';
  TIM_DATA.slice(0, 8).forEach(function(t, idx) {
    var initial = (t.nama || '?').charAt(0).toUpperCase();
    var delay = idx > 0 ? ' reveal-delay-' + Math.min(idx, 3) : '';
    var avatarInner = t.gambar
      ? '<img src="' + esc(t.gambar) + '" alt="' + esc(t.nama) + '" loading="lazy" ' +
        'onerror="this.onerror=null;this.parentNode.textContent=\'' + escJs(initial) + '\'">'
      : esc(initial);
    html += '<div class="team-card reveal' + delay + '">' +
      '<div class="team-avatar">' + avatarInner + '</div>' +
      '<h3>' + esc(t.nama) + '</h3>' +
      '<div class="team-role">' + esc(t.role) + '</div>' +
      '<p class="team-bio">' + esc(t.bio) + '</p>' +
    '</div>';
  });
  grid.innerHTML = html;
}
