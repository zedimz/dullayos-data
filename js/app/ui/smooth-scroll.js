'use strict';

/* ═══════════════════════════════════════════════════════
   SMOOTH SCROLL
   ═══════════════════════════════════════════════════════ */
function initSmoothScroll() {
  var links = document.querySelectorAll('a[href^="#"]');
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function(e) {
      var href = this.getAttribute('href');
      if (!href || href === '#' || href.length < 2) return;
      
      var target = document.querySelector(href);
      
      // Kalau targetnya gak ada, biarin default browser
      if (!target) return;
      
      e.preventDefault();
      
      // Kalau targetnya lagi di-hide sama script HeroLayoutSwitcher
      var isHidden = window.getComputedStyle(target).display === 'none';
      
      if (isHidden && href === '#testimoni') {
        // Kalau di landscape, #testimoni kan hilang, 
        // jadi kita arahin ke HeroTestiSlot (yang ada di kanan hero)
        var heroSlot = document.getElementById('heroTestiSlot');
        if (heroSlot) {
          var offsetTop = heroSlot.getBoundingClientRect().top + window.scrollY - 120;
          window.scrollTo({ top: offsetTop, behavior: 'smooth' });
          closeSidebar();
          return;
        }
      }
      
      // Scroll normal
      var offsetTop = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      
      closeSidebar();
    });
  }
}
