'use strict';

/* ═══════════════════════════════════════════════════════
   14. RENDER LIST
   ═══════════════════════════════════════════════════════ */
function renderList(type) {
  var container = $('list-' + type);
  if (!container) return;

  var items = S.data[type] || [];
  var q = (S.searchQuery[type] || '').toLowerCase().trim();

  if (q) {
    items = items.filter(function(item) {
      var combined = '';
      for (var k in item) {
        if (Object.prototype.hasOwnProperty.call(item, k) && typeof item[k] === 'string') {
          combined += ' ' + item[k];
        }
      }
      return combined.toLowerCase().indexOf(q) > -1;
    });
  }

  if (items.length === 0) {
    var label = type.charAt(0).toUpperCase() + type.slice(1);
    var icon = type === 'artikel' ? 'fa-newspaper' :
               type === 'testimoni' ? 'fa-star' :
               type === 'galeri' ? 'fa-images' :
               type === 'peralatan' ? 'fa-boxes-packing' : 'fa-people-group';
    container.innerHTML =
      '<div class="empty-state">' +
        '<i class="fa-solid ' + icon + '"></i>' +
        '<h3>Belum Ada ' + label + '</h3>' +
        '<p>Klik tombol <strong>Tambah ' + label + '</strong> untuk mulai.</p>' +
      '</div>';
    return;
  }

  var html = '';
  items.forEach(function(item) {
    if (type === 'galeri') html += renderGaleriItem(item);
    else if (type === 'tim') html += renderTimItem(item);
    else if (type === 'peralatan') html += renderPeralatanItem(item);
    else if (type === 'testimoni') html += renderTestimoniItem(item);
    else if (type === 'artikel') html += renderArtikelItem(item);
  });
  container.innerHTML = html;
}

function imageWrap(imgUrl, alt, cls) {
  // FIX #1: bungkus img dengan div.item-image + fallback offline-safe
  var src = imgUrl || PLACEHOLDER;
  var safeAlt = escapeHtml(alt || '');
  var clsName = 'item-image' + (cls ? ' ' + cls : '');
  return '<div class="' + clsName + '">' +
    '<img src="' + escapeHtml(src) + '" alt="' + safeAlt + '" loading="lazy" ' +
      'onerror="this.onerror=null;this.src=\'' + PLACEHOLDER + '\'">' +
  '</div>';
}

function renderArtikelItem(item) {
  var id = escapeJs(item.id);
  return '<div class="item-card">' +
    imageWrap(item.gambar, item.title || 'Artikel') +
    '<div class="item-body">' +
      '<span class="item-cat">' + escapeHtml(item.cat || 'Artikel') + '</span>' +
      '<h3 class="item-title">' + escapeHtml(item.title || 'Tanpa Judul') + '</h3>' +
      '<p class="item-desc">' + escapeHtml(item.desc || '') + '</p>' +
      '<div class="item-meta">' +
        '<span><i class="fa-regular fa-calendar"></i> ' + escapeHtml(item.date || '-') + '</span>' +
      '</div>' +
      '<div class="item-actions">' +
        '<button class="btn-edit" onclick="openForm(\'artikel\', \'' + id + '\')"><i class="fa-solid fa-pen"></i> Edit</button>' +
        '<button class="btn-del" onclick="deleteItem(\'artikel\', \'' + id + '\')"><i class="fa-solid fa-trash"></i> Hapus</button>' +
      '</div>' +
    '</div>' +
  '</div>';
}

function renderTestimoniItem(item) {
  var stars = '';
  var rating = parseInt(item.rating, 10) || 5;
  for (var i = 0; i < rating; i++) stars += '<i class="fa-solid fa-star"></i>';
  var id = escapeJs(item.id);

  return '<div class="item-card item-testi">' +
    '<div class="item-body">' +
      '<div class="item-testi-stars">' + stars + '</div>' +
      '<p class="item-testi-quote">"' + escapeHtml(item.text || '') + '"</p>' +
      '<div class="item-meta">' +
        '<span><i class="fa-solid fa-user"></i> ' + escapeHtml(item.nama || '-') + '</span>' +
      '</div>' +
      '<div class="item-testi-role">' + escapeHtml(item.role || '-') + '</div>' +
      '<div class="item-actions">' +
        '<button class="btn-edit" onclick="openForm(\'testimoni\', \'' + id + '\')"><i class="fa-solid fa-pen"></i> Edit</button>' +
        '<button class="btn-del" onclick="deleteItem(\'testimoni\', \'' + id + '\')"><i class="fa-solid fa-trash"></i> Hapus</button>' +
      '</div>' +
    '</div>' +
  '</div>';
}

function renderGaleriItem(item) {
  var img = item.gambar || PLACEHOLDER;
  var id = escapeJs(item.id);
  var srcJs = escapeJs(img);
  var titleJs = escapeJs(item.title || '');
  // FIX #7: struktur sesuai CSS (.item-galeri ada di CSS yang gue kasih)
  return '<div class="item-galeri">' +
    '<div class="item-galeri-img" onclick="openLightbox(\'' + srcJs + '\', \'' + titleJs + '\')">' +
      '<img src="' + escapeHtml(img) + '" alt="' + escapeHtml(item.title || '') + '" loading="lazy" ' +
        'onerror="this.onerror=null;this.src=\'' + PLACEHOLDER + '\'">' +
      '<div class="item-galeri-overlay">' +
        '<div class="item-galeri-title">' + escapeHtml(item.title || 'Tanpa Judul') + '</div>' +
        '<div class="item-galeri-cat">' + escapeHtml(item.cat || 'Umum') + '</div>' +
      '</div>' +
    '</div>' +
    '<div class="item-galeri-actions">' +
      '<button class="btn-edit" onclick="openForm(\'galeri\', \'' + id + '\')" title="Edit"><i class="fa-solid fa-pen"></i></button>' +
      '<button class="btn-del" onclick="deleteItem(\'galeri\', \'' + id + '\')" title="Hapus"><i class="fa-solid fa-trash"></i></button>' +
    '</div>' +
  '</div>';
}

function renderPeralatanItem(item) {
  var id = escapeJs(item.id);
  return '<div class="item-card">' +
    imageWrap(item.gambar, item.nama || 'Peralatan') +
    '<div class="item-body">' +
      '<h3 class="item-title">' + escapeHtml(item.nama || 'Tanpa Nama') + '</h3>' +
      '<p class="item-desc">' + escapeHtml(item.desc || '') + '</p>' +
      '<div class="item-price">' + escapeHtml(item.harga || '-') +
        (item.unit ? ' <span>' + escapeHtml(item.unit) + '</span>' : '') +
      '</div>' +
      '<div class="item-actions">' +
        '<button class="btn-edit" onclick="openForm(\'peralatan\', \'' + id + '\')"><i class="fa-solid fa-pen"></i> Edit</button>' +
        '<button class="btn-del" onclick="deleteItem(\'peralatan\', \'' + id + '\')"><i class="fa-solid fa-trash"></i> Hapus</button>' +
      '</div>' +
    '</div>' +
  '</div>';
}

function renderTimItem(item) {
  var initial = (item.nama || '?').charAt(0).toUpperCase();
  var id = escapeJs(item.id);
  var avatarInner = item.gambar
    ? '<img src="' + escapeHtml(item.gambar) + '" alt="' + escapeHtml(item.nama || '') + '" ' +
      'onerror="this.onerror=null;this.parentNode.textContent=\'' + escapeJs(initial) + '\'">'
    : escapeHtml(initial);
  return '<div class="item-card item-tim">' +
    '<div class="item-tim-avatar">' + avatarInner + '</div>' +
    '<div class="item-tim-name">' + escapeHtml(item.nama || 'Tanpa Nama') + '</div>' +
    '<div class="item-tim-role">' + escapeHtml(item.role || '-') + '</div>' +
    '<p class="item-tim-bio">' + escapeHtml(item.bio || '') + '</p>' +
    '<div class="item-actions">' +
      '<button class="btn-edit" onclick="openForm(\'tim\', \'' + id + '\')"><i class="fa-solid fa-pen"></i> Edit</button>' +
      '<button class="btn-del" onclick="deleteItem(\'tim\', \'' + id + '\')"><i class="fa-solid fa-trash"></i> Hapus</button>' +
    '</div>' +
  '</div>';
}

/* ═══════════════════════════════════════════════════════
   15. SEARCH
   ═══════════════════════════════════════════════════════ */
var debouncedRender = {};
function filterList(type) {
  var input = $('search-' + type);
  S.searchQuery[type] = input ? input.value : '';
  if (!debouncedRender[type]) {
    debouncedRender[type] = debounce(function() { renderList(type); }, 150);
  }
  debouncedRender[type]();
}
