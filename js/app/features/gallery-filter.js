'use strict';

/* ═══════════════════════════════════════════════════════
   GALLERY FILTER
   ═══════════════════════════════════════════════════════ */
function setFilter(btn) {
  var btns = document.querySelectorAll('.filter-btn');
  for (var i = 0; i < btns.length; i++) btns[i].classList.remove('active');
  btn.classList.add('active');
  S.activeFilter = btn.dataset.filter;
  renderGallery(); // Render ulang
}
var filterGallery = debounce(function() {
  var searchInput = $('gallerySearch');
  var search = (searchInput && searchInput.value ? searchInput.value : '').toLowerCase().trim();

  var items = document.querySelectorAll('.gallery-item');
  for (var i = 0; i < items.length; i++) {
    var item = items[i];
    var cat = item.dataset.cat;
    var title = (item.dataset.title || '').toLowerCase();
    var matchCat = S.activeFilter === 'all' || cat === S.activeFilter;
    var matchSearch = !search || title.indexOf(search) > -1;
    item.style.display = (matchCat && matchSearch) ? '' : 'none';
  }
}, 150);
