'use strict';

/* ═══════════════════════════════════════════════════════
   MODAL ARTIKEL
   ═══════════════════════════════════════════════════════ */
function openArticle(key) {
  var art = ARTICLES[key];
  if (!art) return;
  var body = $('articleBody');
  var modal = $('articleModal');
  if (!body || !modal) return;

  var coverHtml = art.cover
    ? '<img class="article-cover" src="' + esc(art.cover) + '" alt="' + esc(art.title) + '" loading="lazy" onerror="this.style.display=\'none\'">'
    : '';

  body.innerHTML =
    '<span class="article-cat-badge">' + esc(art.cat) + '</span>' +
    '<h1>' + esc(art.title) + '</h1>' +
    '<div class="article-meta">' +
      '<span><i class="fa-regular fa-calendar"></i> ' + esc(art.date) + '</span>' +
      '<span><i class="fa-regular fa-clock"></i> ' + esc(art.read) + '</span>' +
      '<span><i class="fa-solid fa-user"></i> Admin Dul Layos</span>' +
    '</div>' +
    coverHtml +
    (art.body || '<p>' + esc(art.desc || '') + '</p>') +
    '<div class="article-cta">' +
      '<h3>Butuh Bantuan untuk Acara Anda?</h3>' +
      '<p>Chat kami sekarang untuk konsultasi gratis.</p>' +
      '<a href="https://wa.me/628157772360?text=Halo%20Admin,%20saya%20baca%20artikel%20dan%20mau%20konsultasi" target="_blank" class="btn"><i class="fa-brands fa-whatsapp"></i> Chat WhatsApp</a>' +
    '</div>';

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  modal.scrollTop = 0;
}

function closeArticle() {
  var modal = $('articleModal');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';
}
