'use strict';

/* ═══════════════════════════════════════════════════════
   RENDER TEKS DARI TEKS.JS KE DOM
   ═══════════════════════════════════════════════════════ */
function renderTeks() {
  if (!TEKS || typeof TEKS !== 'object') return;

  // ANNOUNCEMENT
  if (TEKS.announcement && TEKS.announcement.text) {
    var el = $('announcementText');
    if (el) el.innerHTML = TEKS.announcement.text;
  }

  // HERO
  if (TEKS.hero) {
    var hb = $('heroBadge');
    if (hb && TEKS.hero.badge) hb.textContent = TEKS.hero.badge;

    var ht = $('heroTitle');
    if (ht && TEKS.hero.title) ht.innerHTML = TEKS.hero.title;

    var hs = $('heroSubtitle');
    if (hs && TEKS.hero.subtitle) hs.textContent = TEKS.hero.subtitle;

    var hbp = $('heroBtnPrimary');
    if (hbp && TEKS.hero.btnPrimary) hbp.textContent = TEKS.hero.btnPrimary;

    var hbs = $('heroBtnSecondary');
    if (hbs && TEKS.hero.btnSecondary) hbs.textContent = TEKS.hero.btnSecondary;

    var hStats = $('heroStats');
    if (hStats && Array.isArray(TEKS.hero.stats) && TEKS.hero.stats.length) {
      var statsHtml = '';
      TEKS.hero.stats.forEach(function(st) {
        var suffix = st.suffix || '';
        var suffixHtml = suffix ? '<span class="plus">' + esc(suffix) + '</span>' : '';
        statsHtml += '<div class="hero-stat">' +
          '<div class="hero-stat-value" data-count="' + esc(st.value) + '">' + suffixHtml + '0</div>' +
          '<div class="hero-stat-label">' + esc(st.label) + '</div>' +
        '</div>';
      });
      hStats.innerHTML = statsHtml;
    }
  }

  // TRUST BAR
  if (TEKS.trust) {
    var tl = $('trustLabel');
    if (tl && TEKS.trust.label) tl.textContent = TEKS.trust.label;

    var tm = $('trustMarquee');
    if (tm && Array.isArray(TEKS.trust.items) && TEKS.trust.items.length) {
      var trustHtml = '';
      TEKS.trust.items.forEach(function(it) {
        trustHtml += '<div class="trust-item"><i class="fa-solid ' + esc(it.icon) + '"></i> ' + it.text + '</div>';
      });
      tm.innerHTML = trustHtml + trustHtml;
    }
  }

  // BLOG
  if (TEKS.blog) {
    var bt = $('blogTag'); if (bt && TEKS.blog.tag) bt.innerHTML = TEKS.blog.tag;
    var bti = $('blogTitle'); if (bti && TEKS.blog.title) bti.textContent = TEKS.blog.title;
    var bts = $('blogSubtitle'); if (bts && TEKS.blog.subtitle) bts.textContent = TEKS.blog.subtitle;
  }

  // FEATURES
  if (TEKS.features) {
    var ft = $('featuresTag'); if (ft && TEKS.features.tag) ft.innerHTML = TEKS.features.tag;
    var fti = $('featuresTitle'); if (fti && TEKS.features.title) fti.textContent = TEKS.features.title;
    var fts = $('featuresSubtitle'); if (fts && TEKS.features.subtitle) fts.textContent = TEKS.features.subtitle;

    var fg = $('featuresGrid');
    if (fg && Array.isArray(TEKS.features.items) && TEKS.features.items.length) {
      var fHtml = '';
      TEKS.features.items.forEach(function(it, idx) {
        var delay = idx > 0 ? ' reveal-delay-' + Math.min(idx, 3) : '';
        fHtml += '<div class="feature-card reveal' + delay + '">' +
          '<div class="feature-icon"><i class="fa-solid ' + esc(it.icon) + '"></i></div>' +
          '<h3>' + esc(it.title) + '</h3>' +
          '<p>' + esc(it.desc) + '</p>' +
        '</div>';
      });
      fg.innerHTML = fHtml;
    }
  }

  // GALLERY
  if (TEKS.gallery) {
    var gt = $('galleryTag'); if (gt && TEKS.gallery.tag) gt.innerHTML = TEKS.gallery.tag;
    var gti = $('galleryTitle'); if (gti && TEKS.gallery.title) gti.textContent = TEKS.gallery.title;
    var gts = $('gallerySubtitle'); if (gts && TEKS.gallery.subtitle) gts.textContent = TEKS.gallery.subtitle;
  }

  // EQUIPMENT
  if (TEKS.equipment) {
    var et = $('equipmentTag'); if (et && TEKS.equipment.tag) et.innerHTML = TEKS.equipment.tag;
    var eti = $('equipmentTitle'); if (eti && TEKS.equipment.title) eti.textContent = TEKS.equipment.title;
    var ets = $('equipmentSubtitle'); if (ets && TEKS.equipment.subtitle) ets.textContent = TEKS.equipment.subtitle;
  }

  // PRICING
  if (TEKS.pricing) {
    var pt = $('pricingTag'); if (pt && TEKS.pricing.tag) pt.innerHTML = TEKS.pricing.tag;
    var pti = $('pricingTitle'); if (pti && TEKS.pricing.title) pti.textContent = TEKS.pricing.title;
    var pts = $('pricingSubtitle'); if (pts && TEKS.pricing.subtitle) pts.textContent = TEKS.pricing.subtitle;

    var pg = $('pricingGrid');
    if (pg && Array.isArray(TEKS.pricing.items) && TEKS.pricing.items.length) {
      var pHtml = '';
      TEKS.pricing.items.forEach(function(p, idx) {
        var cls = 'price-card reveal' + (idx > 0 ? ' reveal-delay-' + Math.min(idx, 2) : '') + (p.featured ? ' featured' : '');
        var badge = p.badge ? '<span class="price-badge">' + esc(p.badge) + '</span>' : '';
        var featuresHtml = '';
        (p.features || []).forEach(function(f) {
          var icon = f.yes ? 'fa-check' : 'fa-times no';
          featuresHtml += '<li><i class="fa-solid ' + icon + '"></i> ' + esc(f.text) + '</li>';
        });
        var btnCls = p.featured ? 'btn' : 'btn btn-outline';
        var safeName = escJs(p.name);
        var safeAmount = escJs(p.amount);
        pHtml += '<div class="' + cls + '">' +
          badge +
          '<h3 class="price-name">' + esc(p.name) + '</h3>' +
          '<p class="price-desc">' + esc(p.desc) + '</p>' +
          '<div class="price-amount-wrap">' +
            '<span class="price-amount">' + esc(p.amount) + '</span>' +
            '<span class="price-period">' + esc(p.period) + '</span>' +
          '</div>' +
          '<ul class="price-features">' + featuresHtml + '</ul>' +
          '<button class="' + btnCls + '" onclick="openSewaModal(\'' + safeName + '\', \'' + safeAmount + '\')">' +
            '<i class="fa-brands fa-whatsapp"></i> ' + esc(p.btnText) +
          '</button>' +
        '</div>';
      });
      pg.innerHTML = pHtml;
    }
  }

  // TESTIMONI
  if (TEKS.testimoni) {
    var tt = $('testiTag'); if (tt && TEKS.testimoni.tag) tt.innerHTML = TEKS.testimoni.tag;
    var tti = $('testiTitle'); if (tti && TEKS.testimoni.title) tti.textContent = TEKS.testimoni.title;
    var tts = $('testiSubtitle'); if (tts && TEKS.testimoni.subtitle) tts.textContent = TEKS.testimoni.subtitle;
  }

  // TEAM
  if (TEKS.team) {
    var tmTag = $('teamTag'); if (tmTag && TEKS.team.tag) tmTag.innerHTML = TEKS.team.tag;
    var tmTitle = $('teamTitle'); if (tmTitle && TEKS.team.title) tmTitle.textContent = TEKS.team.title;
    var tmSub = $('teamSubtitle'); if (tmSub && TEKS.team.subtitle) tmSub.textContent = TEKS.team.subtitle;
  }

  // TIMELINE
  if (TEKS.timeline) {
    var tlt = $('timelineTag'); if (tlt && TEKS.timeline.tag) tlt.innerHTML = TEKS.timeline.tag;
    var tlti = $('timelineTitle'); if (tlti && TEKS.timeline.title) tlti.textContent = TEKS.timeline.title;
    var tlts = $('timelineSubtitle'); if (tlts && TEKS.timeline.subtitle) tlts.textContent = TEKS.timeline.subtitle;

    var tll = $('timelineList');
    if (tll && Array.isArray(TEKS.timeline.items) && TEKS.timeline.items.length) {
      var tlHtml = '';
      TEKS.timeline.items.forEach(function(it) {
        tlHtml += '<div class="timeline-item reveal">' +
          '<div class="timeline-year">' + esc(it.year) + '</div>' +
          '<div class="timeline-title">' + esc(it.title) + '</div>' +
          '<p class="timeline-desc">' + esc(it.desc) + '</p>' +
        '</div>';
      });
      tll.innerHTML = tlHtml;
    }
  }

  // FAQ
  if (TEKS.faq) {
    var ftag = $('faqTag'); if (ftag && TEKS.faq.tag) ftag.innerHTML = TEKS.faq.tag;
    var ftitle = $('faqTitle'); if (ftitle && TEKS.faq.title) ftitle.textContent = TEKS.faq.title;
    var fsub = $('faqSubtitle'); if (fsub && TEKS.faq.subtitle) fsub.textContent = TEKS.faq.subtitle;

    var fl = $('faqList');
    if (fl && Array.isArray(TEKS.faq.items) && TEKS.faq.items.length) {
      var faqHtml = '';
      TEKS.faq.items.forEach(function(it) {
        faqHtml += '<div class="faq-item reveal">' +
          '<button class="faq-question" onclick="toggleFaq(this)">' +
            '<span>' + esc(it.q) + '</span>' +
            '<i class="fa-solid fa-chevron-down"></i>' +
          '</button>' +
          '<div class="faq-answer"><p>' + esc(it.a) + '</p></div>' +
        '</div>';
      });
      fl.innerHTML = faqHtml;
    }
  }

  // CTA
  if (TEKS.cta) {
    var ct = $('ctaTitle'); if (ct && TEKS.cta.title) ct.textContent = TEKS.cta.title;
    var cs = $('ctaSubtitle'); if (cs && TEKS.cta.subtitle) cs.textContent = TEKS.cta.subtitle;
    var cbw = $('ctaBtnWa'); if (cbw && TEKS.cta.btnWa) cbw.textContent = TEKS.cta.btnWa;
    var cbt = $('ctaBtnTelp'); if (cbt && TEKS.cta.btnTelp) cbt.textContent = TEKS.cta.btnTelp;
  }

  // NEWSLETTER
  if (TEKS.newsletter) {
    var nt = $('newsletterTitle'); if (nt && TEKS.newsletter.title) nt.textContent = TEKS.newsletter.title;
    var ns = $('newsletterSubtitle'); if (ns && TEKS.newsletter.subtitle) ns.textContent = TEKS.newsletter.subtitle;
    var nb = $('newsletterBtn'); if (nb && TEKS.newsletter.btn) nb.textContent = TEKS.newsletter.btn;
    var ni = $('newsletterInput'); if (ni && TEKS.newsletter.placeholder) ni.placeholder = TEKS.newsletter.placeholder;
  }

  // LOKASI
  if (TEKS.lokasi) {
    var lt = $('lokasiTag'); if (lt && TEKS.lokasi.tag) lt.innerHTML = TEKS.lokasi.tag;
    var lti = $('lokasiTitle'); if (lti && TEKS.lokasi.title) lti.textContent = TEKS.lokasi.title;
    var lts = $('lokasiSubtitle'); if (lts && TEKS.lokasi.subtitle) lts.textContent = TEKS.lokasi.subtitle;
    var lm = $('lokasiMap'); if (lm && TEKS.lokasi.mapSrc) lm.src = TEKS.lokasi.mapSrc;

    var ci = $('contactInfo');
    if (ci && Array.isArray(TEKS.lokasi.contactItems) && TEKS.lokasi.contactItems.length) {
      var ciHtml = '';
      TEKS.lokasi.contactItems.forEach(function(it) {
        ciHtml += '<div class="contact-item reveal">' +
          '<div class="contact-item-icon"><i class="' + esc(it.icon) + '"></i></div>' +
          '<div>' +
            '<div class="contact-item-label">' + esc(it.label) + '</div>' +
            '<div class="contact-item-value">' + it.value + '</div>' +
          '</div>' +
        '</div>';
      });
      ci.innerHTML = ciHtml;
    }
  }

  // FOOTER
  if (TEKS.footer) {
    var fb = $('footerBrand'); if (fb && TEKS.footer.brand) fb.textContent = TEKS.footer.brand;
    var fbd = $('footerBrandDesc'); if (fbd && TEKS.footer.brandDesc) fbd.textContent = TEKS.footer.brandDesc;

    var fs = $('footerSocials');
    if (fs && Array.isArray(TEKS.footer.socials) && TEKS.footer.socials.length) {
      var fsHtml = '';
      TEKS.footer.socials.forEach(function(it) {
        fsHtml += '<a href="' + esc(it.url) + '" target="_blank" title="' + esc(it.title) + '"><i class="' + esc(it.icon) + '"></i></a>';
      });
      fs.innerHTML = fsHtml;
    }

    var flt = $('footerLayananTitle');
    if (flt && TEKS.footer.colLayanan && TEKS.footer.colLayanan.title) flt.textContent = TEKS.footer.colLayanan.title;

    var fll = $('footerLayananList');
    if (fll && TEKS.footer.colLayanan && Array.isArray(TEKS.footer.colLayanan.items)) {
      var fllHtml = '';
      TEKS.footer.colLayanan.items.forEach(function(it) {
        fllHtml += '<li><a href="' + esc(it.url) + '"><i class="fa-solid fa-chevron-right"></i> ' + esc(it.text) + '</a></li>';
      });
      fll.innerHTML = fllHtml;
    }

    var fnt = $('footerNavTitle');
    if (fnt && TEKS.footer.colNavigasi && TEKS.footer.colNavigasi.title) fnt.textContent = TEKS.footer.colNavigasi.title;

    var fnl = $('footerNavList');
    if (fnl && TEKS.footer.colNavigasi && Array.isArray(TEKS.footer.colNavigasi.items)) {
      var fnlHtml = '';
      TEKS.footer.colNavigasi.items.forEach(function(it) {
        fnlHtml += '<li><a href="' + esc(it.url) + '"><i class="fa-solid fa-chevron-right"></i> ' + esc(it.text) + '</a></li>';
      });
      fnl.innerHTML = fnlHtml;
    }

    var fkt = $('footerKontakTitle');
    if (fkt && TEKS.footer.colKontak && TEKS.footer.colKontak.title) fkt.textContent = TEKS.footer.colKontak.title;

    var fkl = $('footerKontakList');
    if (fkl && TEKS.footer.colKontak && Array.isArray(TEKS.footer.colKontak.items)) {
      var fklHtml = '';
      TEKS.footer.colKontak.items.forEach(function(it) {
        fklHtml += '<li><a href="' + esc(it.url) + '"><i class="' + esc(it.icon) + '"></i> ' + esc(it.text) + '</a></li>';
      });
      fkl.innerHTML = fklHtml;
    }

    var fc = $('footerCopyright'); if (fc && TEKS.footer.copyright) fc.innerHTML = TEKS.footer.copyright;

    var fbl = $('footerBottomLinks');
    if (fbl && Array.isArray(TEKS.footer.bottomLinks)) {
      var fblHtml = '';
      TEKS.footer.bottomLinks.forEach(function(it) {
        fblHtml += '<a href="' + esc(it.url) + '">' + esc(it.text) + '</a>';
      });
      fbl.innerHTML = fblHtml;
    }

    var fmw = $('footerMadeWith'); if (fmw && TEKS.footer.madeWith) fmw.innerHTML = TEKS.footer.madeWith;
  }
}
