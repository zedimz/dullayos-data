'use strict';

/* ═══════════════════════════════════════════════════════
   TESTI CAROUSEL
   ═══════════════════════════════════════════════════════ */
var TestiCarousel = {
  track: null, viewport: null, dots: null, cards: [],
  currentIndex: 0, perView: 3, totalSlides: 0,
  autoTimer: null, isPaused: false,
  touchStartX: 0, touchDeltaX: 0, isDragging: false,
  _initialized: false,

  init: function() {
    if (this._initialized) return;
    this.track = $('testiTrack');
    this.viewport = $('testiViewport');
    this.dots = $('testiDots');
    if (!this.track || !this.viewport) return;

    this.cards = Array.prototype.slice.call(this.track.querySelectorAll('.testi-card'));
    if (this.cards.length === 0) return;

    this.updatePerView();
    this.calcTotalSlides();
    this.renderDots();
    this.goTo(0, false);
    this.bindEvents();
    this.startAuto();
    this._initialized = true;
  },

  updatePerView: function() {
    var w = window.innerWidth;
    if (w >= 1024) this.perView = 3;
    else if (w >= 640) this.perView = 2;
    else this.perView = 1;
  },

  calcTotalSlides: function() {
    this.totalSlides = Math.max(1, this.cards.length - this.perView + 1);
  },

  renderDots: function() {
    if (!this.dots) return;
    this.dots.innerHTML = '';
    var self = this;
    for (var i = 0; i < this.totalSlides; i++) {
      (function(idx) {
        var d = document.createElement('button');
        d.className = 'testi-dot' + (idx === 0 ? ' active' : '');
        d.setAttribute('aria-label', 'Slide ' + (idx + 1));
        d.addEventListener('click', function() {
          self.goTo(idx);
          self.restartAuto();
        });
        self.dots.appendChild(d);
      })(i);
    }
  },

  getCardWidth: function() {
    if (!this.cards[0]) return 0;
    var rect = this.cards[0].getBoundingClientRect();
    var style = window.getComputedStyle(this.track);
    var gap = parseFloat(style.gap) || 0;
    return rect.width + gap;
  },

  goTo: function(index, animate) {
    if (animate === undefined) animate = true;
    if (this.totalSlides <= 0) return;
    this.currentIndex = ((index % this.totalSlides) + this.totalSlides) % this.totalSlides;
    var cardW = this.getCardWidth();
    var offset = -this.currentIndex * cardW;
    this.track.style.transition = animate ? 'transform 0.7s cubic-bezier(0.16,1,0.3,1)' : 'none';
    this.track.style.transform = 'translateX(' + offset + 'px)';
    if (this.dots) {
      var self = this;
      Array.prototype.forEach.call(this.dots.children, function(d, i) {
        d.classList.toggle('active', i === self.currentIndex);
      });
    }
  },

  next: function() { this.goTo(this.currentIndex + 1); this.restartAuto(); },
  prev: function() { this.goTo(this.currentIndex - 1); this.restartAuto(); },

  startAuto: function() {
    this.stopAuto();
    var self = this;
    this.autoTimer = setInterval(function() {
      if (!self.isPaused && !document.hidden) self.goTo(self.currentIndex + 1);
    }, 5500);
  },

  stopAuto: function() {
    if (this.autoTimer) { clearInterval(this.autoTimer); this.autoTimer = null; }
  },

  restartAuto: function() { this.stopAuto(); this.startAuto(); },

  bindEvents: function() {
    var self = this;
    if (!this.viewport) return;
    this.viewport.addEventListener('mouseenter', function() { self.isPaused = true; });
    this.viewport.addEventListener('mouseleave', function() { self.isPaused = false; });

    this.viewport.addEventListener('touchstart', function(e) {
      self.isPaused = true;
      self.isDragging = true;
      self.touchStartX = e.touches[0].clientX;
      self.touchDeltaX = 0;
      self.track.style.transition = 'none';
    }, { passive: true });

    this.viewport.addEventListener('touchmove', function(e) {
      if (!self.isDragging) return;
      self.touchDeltaX = e.touches[0].clientX - self.touchStartX;
      var cardW = self.getCardWidth();
      var base = -self.currentIndex * cardW;
      self.track.style.transform = 'translateX(' + (base + self.touchDeltaX) + 'px)';
    }, { passive: true });

    this.viewport.addEventListener('touchend', function() {
      self.isDragging = false;
      self.isPaused = false;
      var threshold = 50;
      if (self.touchDeltaX < -threshold) self.next();
      else if (self.touchDeltaX > threshold) self.prev();
      else self.goTo(self.currentIndex);
      self.touchDeltaX = 0;
    }, { passive: true });

    window.addEventListener('resize', debounce(function() {
      self.cards = Array.prototype.slice.call(self.track.querySelectorAll('.testi-card'));
      self.updatePerView();
      self.calcTotalSlides();
      self.renderDots();
      self.goTo(Math.min(self.currentIndex, self.totalSlides - 1), false);
    }, 250));
  },

  refresh: function() {
    this.stopAuto();
    this._initialized = false;
    this.cards = [];
    if (this.track) this.track.style.transform = 'translateX(0)';
    this.init();
  }
};
