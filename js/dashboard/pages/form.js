'use strict';

/* ═══════════════════════════════════════════════════════
   16. FORM MODAL
   ═══════════════════════════════════════════════════════ */
var FORM_CONFIG = {
  artikel: {
    title: 'Artikel',
    fields: [
      { key: 'title', label: 'Judul Artikel', type: 'text', required: true, placeholder: 'Contoh: 7 Tips Memilih Tenda' },
      { key: 'cat', label: 'Kategori', type: 'select', options: ['Tips Pernikahan', 'Panduan Acara', 'Inspirasi', 'Berita'] },
      { key: 'date', label: 'Tanggal', type: 'text', placeholder: 'Contoh: 12 Januari 2026' },
      { key: 'desc', label: 'Deskripsi Singkat', type: 'textarea', required: true, placeholder: 'Ringkasan artikel 1-2 kalimat...' },
      { key: 'body', label: 'Isi Artikel', type: 'textarea', placeholder: 'Isi lengkap artikel (bisa HTML)' },
      { key: 'gambar', label: 'Gambar', type: 'image' }
    ]
  },
  testimoni: {
    title: 'Testimoni',
    fields: [
      { key: 'nama', label: 'Nama Pelanggan', type: 'text', required: true, placeholder: 'Contoh: Bu Siti' },
      { key: 'role', label: 'Info (Jenis Acara · Lokasi)', type: 'text', placeholder: 'Contoh: Pernikahan · Tegal Barat' },
      { key: 'rating', label: 'Rating (1-5)', type: 'number', min: 1, max: 5, placeholder: '5' },
      { key: 'text', label: 'Isi Testimoni', type: 'textarea', required: true, placeholder: 'Kutipan testimoni...' }
    ]
  },
  galeri: {
    title: 'Galeri',
    fields: [
      { key: 'title', label: 'Judul Foto', type: 'text', required: true, placeholder: 'Contoh: Dekorasi Tenda Layos' },
      { key: 'cat', label: 'Kategori', type: 'select', options: ['Tenda', 'Dekorasi', 'Kursi', 'Panggung', 'Lainnya'] },
      { key: 'gambar', label: 'Foto', type: 'image', required: true }
    ]
  },
  peralatan: {
    title: 'Peralatan',
    fields: [
      { key: 'nama', label: 'Nama Peralatan', type: 'text', required: true, placeholder: 'Contoh: Sound System' },
      { key: 'desc', label: 'Deskripsi', type: 'textarea', required: true, placeholder: 'Deskripsi singkat peralatan...' },
      { key: 'harga', label: 'Harga', type: 'text', required: true, placeholder: 'Contoh: Rp 300.000' },
      { key: 'unit', label: 'Satuan', type: 'text', placeholder: 'Contoh: / hari' },
      { key: 'fitur', label: 'Fitur (pisahkan dengan koma)', type: 'textarea', placeholder: 'Sound jernih 5000W, Gratis operator' },
      { key: 'gambar', label: 'Gambar', type: 'image' }
    ]
  },
  tim: {
    title: 'Anggota Tim',
    fields: [
      { key: 'nama', label: 'Nama', type: 'text', required: true, placeholder: 'Contoh: Mas Dul' },
      { key: 'role', label: 'Jabatan', type: 'text', required: true, placeholder: 'Contoh: Owner / Pimpinan' },
      { key: 'bio', label: 'Bio Singkat', type: 'textarea', required: true, placeholder: 'Deskripsi singkat...' },
      { key: 'gambar', label: 'Foto (opsional)', type: 'image' }
    ]
  }
};

function openForm(type, id) {
  var config = FORM_CONFIG[type];
  if (!config) return;

  S.editing = id || null;
  S.editingType = type;

  var item = null;
  if (id) item = (S.data[type] || []).find(function(x) { return x.id === id; });

  var title = $('modal-title');
  var sub = $('modal-sub');
  if (title) title.textContent = (id ? 'Edit ' : 'Tambah ') + config.title;
  if (sub) sub.textContent = 'Isi data di bawah ini dengan lengkap';

  var body = $('modal-body');
  if (!body) return;

  var html = '<div class="form">';

  config.fields.forEach(function(f) {
    var val = item ? (item[f.key] || '') : '';
    html += '<div class="form-group">';
    html += '<label class="form-label">' + escapeHtml(f.label);
    if (f.required) html += ' <span class="req">*</span>';
    html += '</label>';

    if (f.type === 'textarea') {
      html += '<textarea class="form-textarea" data-key="' + f.key + '" placeholder="' + escapeHtml(f.placeholder || '') + '">' + escapeHtml(val) + '</textarea>';
    } else if (f.type === 'select') {
      html += '<select class="form-select" data-key="' + f.key + '">';
      (f.options || []).forEach(function(opt) {
        html += '<option value="' + escapeHtml(opt) + '"' + (val === opt ? ' selected' : '') + '>' + escapeHtml(opt) + '</option>';
      });
      html += '</select>';
    } else if (f.type === 'number') {
      html += '<input type="number" class="form-input" data-key="' + f.key + '" value="' + escapeHtml(val) + '" min="' + (f.min || 1) + '" max="' + (f.max || 5) + '" placeholder="' + escapeHtml(f.placeholder || '') + '">';
    } else if (f.type === 'image') {
      html += '<div class="upload-area" data-key="' + f.key + '" onclick="document.getElementById(\'uploadInput_' + f.key + '\').click()">';
      html += '<i class="fa-solid fa-cloud-arrow-up"></i>';
      html += '<span>Klik untuk pilih gambar</span>';
      html += '</div>';
      html += '<input type="file" id="uploadInput_' + f.key + '" accept="image/*" style="display:none" data-key="' + f.key + '" onchange="handleUpload(event, \'' + f.key + '\')">';
      html += '<input type="hidden" data-key="' + f.key + '_value" value="' + escapeHtml(val) + '">';
      html += '<div class="upload-preview" id="preview_' + f.key + '"' + (val ? '' : ' style="display:none;"') + '>';
      if (val) {
        html += '<img src="' + escapeHtml(val) + '" alt="Preview">';
        html += '<button type="button" class="remove-img" onclick="removeUpload(\'' + f.key + '\')"><i class="fa-solid fa-times"></i></button>';
      }
      html += '</div>';
    } else {
      html += '<input type="text" class="form-input" data-key="' + f.key + '" value="' + escapeHtml(val) + '" placeholder="' + escapeHtml(f.placeholder || '') + '">';
    }

    if (f.hint) html += '<p class="form-hint">' + escapeHtml(f.hint) + '</p>';
    html += '</div>';
  });

  html += '</div>';
  body.innerHTML = html;

  var modal = $('modalForm');
  if (modal) modal.classList.add('active');
}

function closeForm() {
  var modal = $('modalForm');
  if (modal) modal.classList.remove('active');
  S.editing = null;
  S.editingType = null;
}

function saveForm() {
  if (!S.editingType) return;

  var type = S.editingType;
  var config = FORM_CONFIG[type];
  if (!config) return;

  var body = $('modal-body');
  if (!body) return;

  var data = {};
  var valid = true;
  var firstError = '';

  config.fields.forEach(function(f) {
    if (f.type === 'image') {
      var hidden = body.querySelector('[data-key="' + f.key + '_value"]');
      data[f.key] = hidden ? hidden.value : '';
    } else {
      var el = body.querySelector('[data-key="' + f.key + '"]');
      data[f.key] = el ? el.value : '';
    }

    if (f.required && !data[f.key] && valid) {
      valid = false;
      firstError = f.label + ' wajib diisi';
    }
  });

  if (!valid) {
    showToast('⚠️ ' + firstError, 'error');
    return;
  }

  if (data.fitur && typeof data.fitur === 'string') {
    data.fitur = data.fitur.split(',').map(function(s) { return s.trim(); }).filter(Boolean);
  }

  data.id = S.editing || uid(type);
  data.updatedAt = Date.now();

  var label = data.title || data.nama || data.judul || '';

  if (S.editing) {
    var idx = (S.data[type] || []).findIndex(function(x) { return x.id === S.editing; });
    if (idx > -1) S.data[type][idx] = Object.assign(S.data[type][idx], data);
    logActivity('edit', type, 'Edit "' + label + '" di ' + type);
    showToast('✅ ' + config.title + ' berhasil diperbarui', 'success');
  } else {
    if (!S.data[type]) S.data[type] = [];
    S.data[type].unshift(data);
    logActivity('add', type, 'Tambah "' + label + '" ke ' + type);
    showToast('✅ ' + config.title + ' berhasil ditambahkan', 'success');
  }

  closeForm();
  renderPage(S.page);
  updateBadges();

  showLoading('Menyimpan ke GitHub...');
  saveState().then(function(res) {
    hideLoading();
    if (res.ok) {
      showToast('☁️ Tersimpan di GitHub', 'success');
      logActivity('sync', type, 'Sync ke GitHub');
      renderOverview();
    } else {
      showToast('⚠️ Gagal simpan: ' + (res.error || 'cek koneksi'), 'error');
    }
  }).catch(function(e) {
    hideLoading();
    showToast('⚠️ Gagal simpan: ' + e.message, 'error');
  });
}
