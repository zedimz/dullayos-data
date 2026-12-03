'use strict';

/* ═══════════════════════════════════════════════════════
   RENDER — BLOG
   ═══════════════════════════════════════════════════════ */
function renderBlog() {
  var grid = $('blogGrid');
  if (!grid) return;

  if (S.apiStatus === 'error') {
    grid.innerHTML = emptyStateWithRetry('fa-triangle-exclamation', 'Gagal Memuat Artikel', 'Tidak bisa terhubung ke server. Cek koneksi lalu coba lagi.');
    return;
  }

  var keys = Object.keys(ARTICLES);
  if (keys.length === 0) {
    grid.innerHTML = emptyState('fa-newspaper', 'Belum Ada Artikel', 'Artikel akan tampil di sini setelah ditambahkan dari dashboard admin.');
    return;
  }

  var html = '';
  keys.slice(0, 6).forEach(function(key) {
    var a = ARTICLES[key];
    html += '<article class="blog-card reveal">' +
      '<div class="blog-thumb">' +
        '<img src="' + esc(a.cover || PLACEHOLDER) + '" alt="' + esc(a.title) + '" loading="lazy" ' +
          'onerror="this.onerror=null;this.src=\'' + PLACEHOLDER + '\'">' +
        '<span class="blog-cat">' + esc(a.cat) + '</span>' +
      '</div>' +
      '<div class="blog-body">' +
        '<div class="blog-meta">' +
          '<span><i class="fa-regular fa-calendar"></i> ' + esc(a.date) + '</span>' +
          '<span><i class="fa-regular fa-clock"></i> ' + esc(a.read) + '</span>' +
        '</div>' +
        '<h3>' + esc(a.title) + '</h3>' +
        '<p>' + esc(stripHtml(a.body).substring(0, 150)) + '...</p>' +
        '<a href="#" class="blog-link" onclick="event.preventDefault();openArticle(\'' + escJs(key) + '\')">' +
          'Baca Selengkapnya <i class="fa-solid fa-arrow-right"></i>' +
        '</a>' +
      '</div>' +
    '</article>';
  });
  grid.innerHTML = html;
}
