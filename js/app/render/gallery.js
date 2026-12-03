'use strict';

/* ═══════════════════════════════════════════════════════
   RENDER — GALERI (LOGIKA BATAS 2 & 4 FOTO)
   ═══════════════════════════════════════════════════════ */
function renderGallery() {
  var grid = $('galleryGrid');
  if (!grid) return;
  
  if (S.apiStatus === 'error') {
    grid.innerHTML = emptyStateWithRetry('fa-triangle-exclamation', 'Gagal Memuat Galeri', 'Tidak bisa terhubung ke server.');
    return;
  }
  if (GALLERY.length === 0) {
    grid.innerHTML = emptyState('fa-images', 'Belum Ada Galeri', 'Foto dokumentasi akan tampil di sini.');
    return;
  }
  
  // Bikin Tab Filter
  var cats = {};
  GALLERY.forEach(function(g) {
    var c = (g.cat || 'umum').toLowerCase();
    cats[c] = true;
  });
  
  var filterTabs = $('galleryFilterTabs') || document.querySelector('.filter-tabs');
  if (filterTabs) {
    var activeCat = S.activeFilter || 'all';
    var tabsHtml = '<button class="filter-btn ' + (activeCat === 'all' ? 'active' : '') + '" data-filter="all" onclick="setFilter(this)">Semua</button>';
    Object.keys(cats).forEach(function(c) {
      var label = c.charAt(0).toUpperCase() + c.slice(1);
      var isActive = (activeCat === c) ? 'active' : '';
      tabsHtml += '<button class="filter-btn ' + isActive + '" data-filter="' + esc(c) + '" onclick="setFilter(this)">' + esc(label) + '</button>';
    });
    filterTabs.innerHTML = tabsHtml;
  }
  
  var html = '';
  var countPerCat = {};
  
  GALLERY.forEach(function(g, idx) {
    var cat = (g.cat || 'umum').toLowerCase();
    var title = g.title || 'Tanpa Judul';
    var catName = g.cat || 'Umum';
    
    var allowed = false;
    
    if (S.activeFilter === 'all') {
      // LOGIKA TAB "SEMUA": Maksimal 2 foto dari setiap judul/kategori
      if (!countPerCat[catName]) countPerCat[catName] = 0;
      if (countPerCat[catName] < 2) {
        allowed = true;
        countPerCat[catName]++;
      }
    } else {
      // LOGIKA TAB KATEGORI: Maksimal 4 foto dari kategori tersebut
      if (cat === S.activeFilter) {
        if (!countPerCat[cat]) countPerCat[cat] = 0;
        if (countPerCat[cat] < 4) {
          allowed = true;
          countPerCat[cat]++;
        }
      }
    }
    
    if (allowed) {
      html += '<div class="gallery-item reveal active" data-cat="' + esc(cat) + '" data-title="' + esc(title) + '" onclick="openLightbox(' + idx + ')">' +
        '<img src="' + esc(g.src || PLACEHOLDER) + '" alt="' + esc(title) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + PLACEHOLDER + '\'">' +
        '<button class="gallery-item-fav" onclick="event.stopPropagation();toggleFav(this, \'' + escJs(title) + '\')"><i class="fa-regular fa-heart"></i></button>' +
        '<div class="gallery-item-overlay">' +
        '<span class="gallery-item-title">' + esc(title) + ' <span class="gallery-item-cat">' + catName + '</span></span>' +
        '</div>' +
        '</div>';
    }
  });
  
  if (html === '') {
    html = emptyState('fa-image', 'Kategori Kosong', 'Belum ada foto untuk kategori ini.');
  }
  
  grid.innerHTML = html;
  syncFavButtons();
}
/* ═══════════════════════════════════════════════════════
   MODAL LIHAT SEMUA GALERI (SEMUA FOTO PER JUDUL)
   ═══════════════════════════════════════════════════════ */
function openGalleryModal() {
  var modal = $('galleryModal');
  var modalGrid = $('galleryModalGrid');
  if (!modal || !modalGrid) return;
  
  // Kelompokkan SEMUA foto berdasarkan judul
  var grouped = {};
  GALLERY.forEach(function(g, idx) {
    var cat = g.cat || 'Umum';
    if (!grouped[cat]) grouped[cat] = [];
    grouped[cat].push({ data: g, originalIndex: idx }); // Ambil semua, tanpa batas
  });
  
  var html = '';
  Object.keys(grouped).forEach(function(catName) {
    // Judul Kategori
    html += '<div class="gallery-modal-cat-header"><h3>' + esc(catName) + '</h3></div>';
    // Grid foto per kategori
    html += '<div class="gallery-grid" style="margin-bottom: 3rem;">';
    grouped[catName].forEach(function(item) {
      var g = item.data;
      var idx = item.originalIndex;
      var title = g.title || 'Tanpa Judul';
      html += '<div class="gallery-item" onclick="openLightbox(' + idx + '); closeGalleryModal();">' +
        '<img src="' + esc(g.src || PLACEHOLDER) + '" alt="' + esc(title) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + PLACEHOLDER + '\'">' +
        '<div class="gallery-item-overlay">' +
        '<span class="gallery-item-title">' + esc(title) + '</span>' +
        '</div>' +
        '</div>';
    });
    html += '</div>';
  });
  
  modalGrid.innerHTML = html;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeGalleryModal() {
  var modal = $('galleryModal');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Expose ke window biar tombol HTML bisa manggil
window.openGalleryModal = openGalleryModal;
window.closeGalleryModal = closeGalleryModal;
