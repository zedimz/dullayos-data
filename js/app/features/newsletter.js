'use strict';

/* ═══════════════════════════════════════════════════════
   NEWSLETTER
   ═══════════════════════════════════════════════════════ */
function subscribeNewsletter() {
  var input = $('newsletterInput');
  var val = (input && input.value) ? input.value.trim() : '';
  if (!val) { showToast('⚠️ Isi nomor WA atau email', 'error'); return; }

  var isWA = /^[0-9+\-\s]+$/.test(val);
  var msg = isWA
    ? 'Halo Admin, saya mau subscribe info promo Dul Layos. Nomor saya: ' + val
    : 'Halo Admin, saya mau subscribe info promo Dul Layos. Email saya: ' + val;

  window.open('https://wa.me/628157772360?text=' + encodeURIComponent(msg), '_blank');
  showToast('✅ Berhasil! Cek WhatsApp', 'success');
  if (input) input.value = '';
}
