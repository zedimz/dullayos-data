'use strict';

/* ═══════════════════════════════════════════════════════
   MODAL COMPARE
   ═══════════════════════════════════════════════════════ */
function openCompare(itemName) {
  var data = EQUIPMENT_DATA[itemName];
  if (!data) return;

  var sub = $('compareSub');
  var content = $('compareContent');
  var modal = $('compareModal');
  if (sub) sub.textContent = itemName;

  var featuresHTML = data.features.map(function(f) {
    return '<li style="display:flex;align-items:center;gap:0.5rem;font-size:0.9rem;"><i class="fa-solid fa-check" style="color:var(--success);"></i> ' + esc(f) + '</li>';
  }).join('');

  var html =
    '<div style="text-align:center;margin-bottom:1.5rem;">' +
      '<div class="equip-icon" style="margin:0 auto 1rem;width:72px;height:72px;font-size:2rem;"><i class="fa-solid ' + esc(data.icon) + '"></i></div>' +
      '<div style="font-family:var(--font-display);font-size:1.6rem;font-weight:800;color:var(--primary);margin-bottom:0.3rem;">' + esc(data.price) + '</div>' +
      '<p style="font-size:0.9rem;color:var(--text-dim);">' + esc(data.desc) + '</p>' +
    '</div>' +
    '<div style="padding:1.2rem;background:var(--bg-elev);border-radius:var(--radius);">' +
      '<h4 style="font-size:0.85rem;font-weight:700;color:var(--text-mute);letter-spacing:1px;text-transform:uppercase;margin-bottom:0.8rem;">Fitur</h4>' +
      '<ul style="list-style:none;display:flex;flex-direction:column;gap:0.5rem;">' + featuresHTML + '</ul>' +
    '</div>' +
    '<div class="modal-actions">' +
      '<button class="btn btn-outline" onclick="closeCompare()">Tutup</button>' +
      '<button class="btn btn-primary" onclick="closeCompare();openSewaModal(\'' + escJs(itemName) + '\')"><i class="fa-solid fa-cart-shopping"></i> Sewa Sekarang</button>' +
    '</div>';

  if (content) content.innerHTML = html;
  if (modal) modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCompare() {
  var modal = $('compareModal');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';
}
