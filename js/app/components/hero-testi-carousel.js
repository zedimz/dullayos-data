'use strict';

/* ═══════════════════════════════════════════════════════
   HERO TESTI CAROUSEL (landscape)
   ═══════════════════════════════════════════════════════ */
var HeroTestiCarousel = {
  track: null, viewport: null, dots: null, cards: [],
  currentIndex: 0, autoTimer: null, isPaused: false,
  touchStartX: 0, isDragging: false,
  _initialized: false,

  init: function() {
    if (this._initialized) return; // FIX: cegah double-init
    var slot = $('heroTestiSlot');
    if (!slot) return;
    if (slot.querySelector('.hero-testi')) { this._initialized = true; return; }

    var originalTrack = $('testiTrack');
    if (!originalTrack) return;

    var originalCards = Array.prototype.slice.call(originalTrack.querySelectorAll('.testi-card'));
    if (originalCards.length === 0) return;

    var cardsHTML = originalCards.map(function(card) {
      var stars = card.querySelector('.testi-stars');
      var text = card.querySelector('.testi-text');
      var author = card.querySelector('.testi-author');
      return '<div class="hero-testi-card">' +
        (stars ? stars.outerHTML : '') +
        (text ? text.outerHTML : '') +
        (author ? author.outerHTML : '') +
      '</div>';
    }).join('');

    slot.innerHTML =
      '<div class="hero-testi">' +
        '<div class="hero-testi-header"><i class="fa-solid fa-star"></i><h4>Apa Kata Pelanggan</h4></div>' +
        '<div class="hero-testi-viewport" id="heroTestiViewport">' +
          '<div class="hero-testi-track" id="heroTestiTrack">' + cardsHTML + '</div>' +
        '</div>' +
        '<div class="hero-testi-nav">' +
          '<button onclick="heroTestiPrev()" aria-label="Sebelumnya"><i class="fa-solid fa-chevron-left"></i></button>' +
          '<button onclick="heroTestiNext()" aria-label="Selanjutnya"><i class="fa-solid fa-chevron-right"></i></button>' +
        '</div>' +
        '<div class="hero-testi-dots" id="heroTestiDots"></div>' +
      '</div>';

    this.track = $('heroTestiTrack');
    this.viewport = $('heroTestiViewport');
    this.dots = $('heroTestiDots');
    if (this.track) this.cards = Array.prototype.slice.call(this.track.querySelectorAll('.hero-testi-card'));

    this.renderDots();
    this.goTo(0, false);
    this.bindEvents();
    this.startAuto();
    this._initialized = true;
  },

  renderDots: function() {
    if (!this.dots) return;
    this.dots.innerHTML = '';
    var self = this;
    this.cards.forEach(function(_, i) {
      var d = document.createElement('button');
      d.className = 'hero-testi-dot' + (i === 0 ? ' active' : '');
      d.addEventListener('click', function() { self.goTo(i); self.restartAuto(); });
      self.dots.appendChild(d);
    });
  },

  goTo: function(i, animate) {
    if (animate === undefined) animate = true;
    if (!this.cards || this.cards.length === 0) return;
    this.currentIndex = ((i % this.cards.length) + this.cards.length) % this.cards.length;
    var offset = -this.currentIndex * 100;
    if (this.track) {
      this.track.style.transition = animate ? 'transform 0.7s cubic-bezier(0.16,1,0.3,1)' : 'none';
      this.track.style.transform = 'translateX(' + offset + '%)';
    }
    if (this.dots) {
      // FIX: pakai `self` biar `this` gak hilang di callback
      var self = this;
      Array.prototype.forEach.call(this.dots.children, function(d, idx) {
        d.classList.toggle('active', idx === self.currentIndex);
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
    }, 5000);
  },

  stopAuto: function() { if (this.autoTimer) { clearInterval(this.autoTimer); this.autoTimer = null; } },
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
    }, { passive: true });

    this.viewport.addEventListener('touchend', function(e) {
      if (!self.isDragging) return;
      self.isDragging = false;
      self.isPaused = false;
      var delta = e.changedTouches[0].clientX - self.touchStartX;
      if (delta < -40) self.next();
      else if (delta > 40) self.prev();
    }, { passive: true });
  },

  destroy: function() {
    this.stopAuto();
    var slot = $('heroTestiSlot');
    if (slot) slot.innerHTML = '';
    this.cards = [];
    this.track = null;
    this.viewport = null;
    this.dots = null;
    this._initialized = false;
  }
};
