/* ═══════════════════════════════════════════════════════════════════
   DUL LAYOS — ADMIN DASHBOARD JS v3.1 (FIXED)
   Database: GitHub via Cloudflare Worker (aman, multi-device)
   ═══════════════════════════════════════════════════════════════════ */

'use strict';

/* ═══════════════════════════════════════════════════════
   ⚙️ KONFIGURASI — alamat Worker
   (ADMIN_KEY sudah DIHAPUS dari browser. Akses tulis sekarang
    pakai token login yang dibuat Worker.)
   ═══════════════════════════════════════════════════════ */
var WORKER_URL = 'https://dullayos-api.dedisurakhman234.workers.dev';

// Placeholder offline-safe (SVG data URI — gak butuh internet)
var PLACEHOLDER = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="250" viewBox="0 0 400 250">' +
  '<rect width="400" height="250" fill="#2563eb"/>' +
  '<text x="50%" y="50%" fill="#fff" font-family="Poppins,sans-serif" font-size="20" font-weight="600" text-anchor="middle" dominant-baseline="middle">No Image</text>' +
  '</svg>'
);
