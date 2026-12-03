'use strict';

/* ═══════════════════════════════════════════════════════
   API — FETCH DARI WORKER
   ═══════════════════════════════════════════════════════ */
function loadFromAPI() {
  return fetch(WORKER_URL + '/load', {
    method: 'GET',
    headers: { 'Accept': 'application/json' }
  })
  .then(function(r) {
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  })
  .then(function(res) {
    if (res.ok && res.data) {
      ['artikel', 'testimoni', 'galeri', 'peralatan', 'tim'].forEach(function(k) {
        if (Array.isArray(res.data[k])) S.data[k] = res.data[k];
      });
      return { ok: true };
    }
    return { ok: false, error: res.error || 'Data kosong' };
  })
  .catch(function(e) {
    return { ok: false, error: 'Network: ' + e.message };
  });
}

/* ═══════════════════════════════════════════════════════
   BUILD DATA DARI API
   ═══════════════════════════════════════════════════════ */
function buildDataFromAPI() {
  ARTICLES = {};
  S.data.artikel.forEach(function(a, idx) {
    var key = a.id || ('art' + (idx + 1));
    ARTICLES[key] = {
      id: key,
      cat: a.cat || 'Artikel',
      title: a.title || 'Tanpa Judul',
      cover: a.gambar || '',
      date: a.date || '-',
      read: a.read || '3 min baca',
      body: a.body || a.desc || ''
    };
  });

  GALLERY = S.data.galeri.map(function(g) {
    return {
      src: g.gambar || '',
      title: g.title || 'Tanpa Judul',
      cat: g.cat || 'Umum'
    };
  });

  EQUIPMENT_DATA = {};
  S.data.peralatan.forEach(function(e) {
    EQUIPMENT_DATA[e.nama] = {
      icon: e.icon || 'fa-box',
      price: (e.harga || '-') + (e.unit ? ' ' + e.unit : ''),
      desc: e.desc || '',
      features: Array.isArray(e.fitur)
        ? e.fitur
        : (typeof e.fitur === 'string'
            ? e.fitur.split(',').map(function(s) { return s.trim(); }).filter(Boolean)
            : []),
      gambar: e.gambar || '',
      unit: e.unit || '',
      harga: e.harga || ''
    };
  });

  TESTIMONI_DATA = S.data.testimoni.map(function(t) {
    return {
      nama: t.nama || '-',
      role: t.role || '-',
      rating: parseInt(t.rating, 10) || 5,
      text: t.text || ''
    };
  });

  TIM_DATA = S.data.tim.map(function(t) {
    return {
      nama: t.nama || '-',
      role: t.role || '-',
      bio: t.bio || '',
      gambar: t.gambar || ''
    };
  });

  var total = S.data.artikel.length + S.data.testimoni.length + S.data.galeri.length +
              S.data.peralatan.length + S.data.tim.length;
  S.apiStatus = total > 0 ? 'ok' : 'empty';
}
