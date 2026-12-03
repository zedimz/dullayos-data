'use strict';

/* ═══════════════════════════════════════════════════════
   HERO LAYOUT SWITCHER
   ═══════════════════════════════════════════════════════ */
var HeroLayoutSwitcher = {
  isLandscape: null,
  resizeTimer: null,

  init: function() {
    this.check();
    var self = this;
    window.addEventListener('resize', function() {
      clearTimeout(self.resizeTimer);
      self.resizeTimer = setTimeout(function() { self.check(); }, 250);
    });
  },

  check: function() {
  var isLandscape = window.innerWidth >= 992;
  if (isLandscape === this.isLandscape) return;
  this.isLandscape = isLandscape;
  
  var heroSide = $('heroSide');
  var heroTestiSlot = $('heroTestiSlot');
  var testiSection = document.querySelector('.testimonials');
  
  if (isLandscape) {
    if (heroSide) heroSide.style.display = 'flex';
    if (heroTestiSlot) heroTestiSlot.style.display = 'block';
    if (testiSection) testiSection.style.display = 'none'; // Disembunyiin
    setTimeout(function() { HeroTestiCarousel.init(); }, 150);
  } else {
    if (heroSide) heroSide.style.display = 'none';
    if (heroTestiSlot) heroTestiSlot.style.display = 'none';
    if (testiSection) testiSection.style.display = ''; // Dimunculin lagi
    HeroTestiCarousel.destroy();
  }
}
};
