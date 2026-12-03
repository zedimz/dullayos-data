'use strict';

/* ═══════════════════════════════════════════════════════
   MODAL SEWA
   ═══════════════════════════════════════════════════════ */
function openSewaModal(itemName, price) {
  var item = $('modalItem');
  var modal = $('sewaModal');
  if (item) item.value = itemName + (price ? ' — ' + price : '');
  if (modal) modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  setTimeout(function() {
    var name = $('modalName');
    if (name) name.focus();
  }, 400);
}

function closeSewaModal() {
  var modal = $('sewaModal');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';
}

function submitSewa() {
  var item = ($('modalItem') && $('modalItem').value) || '';
  var name = ($('modalName') && $('modalName').value.trim()) || '';
  var phone = ($('modalPhone') && $('modalPhone').value.trim()) || '';
  var date = ($('modalDate') && $('modalDate').value) || '';
  var qty = ($('modalQty') && $('modalQty').value) || '';
  var note = ($('modalNote') && $('modalNote').value.trim()) || '';

  if (!name) { showToast('⚠️ Isi nama dulu', 'error'); return; }
  if (!phone) { showToast('⚠️ Isi no. WhatsApp', 'error'); return; }
  if (!date) { showToast('⚠️ Pilih tanggal acara', 'error'); return; }

  var msg = [
    'Halo Admin Dul Layos,', '',
    'Saya mau sewa:',
    '• Unit     : ' + item,
    '• Nama     : ' + name,
    '• No. WA   : ' + phone,
    '• Tanggal  : ' + date,
    '• Jumlah   : ' + (qty || '-') + ' unit',
    note ? '• Catatan  : ' + note : '', '',
    'Mohon info ketersediaan & harga. Terima kasih 🙏'
  ].filter(Boolean).join('\n');

  window.open('https://wa.me/628157772360?text=' + encodeURIComponent(msg), '_blank');
  closeSewaModal();
  showToast('✅ Membuka WhatsApp...', 'success');

  setTimeout(function() {
    ['modalItem','modalName','modalPhone','modalDate','modalQty','modalNote'].forEach(function(id) {
      var el = $(id); if (el) el.value = '';
    });
  }, 500);
}
