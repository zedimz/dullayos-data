/* ═══════════════════════════════════════════════════════
   DUL LAYOS — JS v8.1 (FIXED)
   Data 100% dari GitHub via Cloudflare Worker
   + Teks dari teks.js (bisa di-override dashboard)
   ═══════════════════════════════════════════════════════ */

'use strict';

/* ═══════════════════════════════════════════════════════
   ⚙️ KONFIGURASI WORKER
   ═══════════════════════════════════════════════════════ */
var WORKER_URL = 'https://dullayos-api.dedisurakhman234.workers.dev';

// Placeholder offline-safe (SVG data-uri)
var PLACEHOLDER = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">' +
  '<rect width="400" height="300" fill="#2563eb"/>' +
  '<text x="50%" y="50%" fill="#fff" font-family="Poppins,sans-serif" font-size="18" font-weight="600" text-anchor="middle" dominant-baseline="middle">No Image</text>' +
  '</svg>'
);
