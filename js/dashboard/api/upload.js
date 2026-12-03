'use strict';

/* ═══════════════════════════════════════════════════════
   17. UPLOAD GAMBAR → WORKER → GITHUB
   ═══════════════════════════════════════════════════════ */
function handleUpload(event, key) {
  var file = event.target.files[0];
  if (!file) return;

  if (file.size > 5 * 1024 * 1024) {
    showToast('⚠️ File terlalu besar (max 5 MB)', 'error');
    event.target.value = '';
    return;
  }

  var reader = new FileReader();
  reader.onload = function(e) {
    var preview = $('preview_' + key);
    if (preview) {
      preview.style.display = 'block';
      preview.innerHTML =
        '<img src="' + e.target.result + '" alt="Preview">' +
        '<button type="button" class="remove-img" onclick="removeUpload(\'' + key + '\')"><i class="fa-solid fa-times"></i></button>';
    }
  };
  reader.readAsDataURL(file);

  showLoading('Upload gambar ke GitHub...');
  apiUpload(file).then(function(res) {
    hideLoading();
    // FIX #5: support beberapa format response
    var url = res.url || (res.data && res.data.url) || res.path || '';
    if (res.ok && url) {
      var hidden = document.querySelector('[data-key="' + key + '_value"]');
      if (hidden) hidden.value = url;
      showToast('✅ Gambar ter-upload', 'success');
    } else {
      showToast('❌ Upload gagal: ' + (res.error || res.detail || 'cek koneksi'), 'error');
      removeUpload(key);
    }
  }).catch(function(e) {
    hideLoading();
    showToast('❌ Upload gagal: ' + e.message, 'error');
    removeUpload(key);
  });
}

function removeUpload(key) {
  var hidden = document.querySelector('[data-key="' + key + '_value"]');
  if (hidden) hidden.value = '';
  var preview = $('preview_' + key);
  if (preview) {
    preview.style.display = 'none';
    preview.innerHTML = '';
  }
  var input = $('uploadInput_' + key);
  if (input) input.value = '';
}
