'use strict';

/* ═══════════════════════════════════════════════════════
   RENDER — EQUIPMENT
   ═══════════════════════════════════════════════════════ */
function renderEquipment() {
  var grid = $('equipmentGrid');
  if (!grid) return;

  if (S.apiStatus === 'error') {
    grid.innerHTML = emptyStateWithRetry('fa-triangle-exclamation', 'Gagal Memuat Peralatan', 'Tidak bisa terhubung ke server.');
    return;
  }

  var names = Object.keys(EQUIPMENT_DATA);
  if (names.length === 0) {
    grid.innerHTML = emptyState('fa-boxes-packing', 'Belum Ada Peralatan', 'Daftar peralatan sewa akan tampil di sini setelah ditambahkan dari dashboard admin.');
    return;
  }

  var html = '';
  names.slice(0, 6).forEach(function(name) {
    var e = EQUIPMENT_DATA[name];
    var featuresHtml = e.features.slice(0, 3).map(function(f) {
      return '<li><i class="fa-solid fa-check"></i> ' + esc(f) + '</li>';
    }).join('');

    html += '<div class="equip-card reveal">' +
      '<div class="equip-icon"><i class="fa-solid ' + esc(e.icon) + '"></i></div>' +
      '<h3>' + esc(name) + '</h3>' +
      '<p class="equip-desc">' + esc(e.desc) + '</p>' +
      '<div class="equip-price">' +
        '<span class="amount">' + esc(e.harga) + '</span>' +
        '<span class="unit">' + esc(e.unit) + '</span>' +
      '</div>' +
      '<ul class="equip-features">' + featuresHtml + '</ul>' +
      '<div class="equip-actions">' +
        '<button class="btn btn-primary" onclick="openSewaModal(\'' + escJs(name) + '\', \'' + escJs(e.harga) + '\')">' +
          '<i class="fa-solid fa-cart-shopping"></i> Sewa' +
        '</button>' +
        '<button class="equip-compare" onclick="openCompare(\'' + escJs(name) + '\')" title="Bandingkan">' +
          '<i class="fa-solid fa-scale-balanced"></i>' +
        '</button>' +
      '</div>' +
    '</div>';
  });
  grid.innerHTML = html;
}
