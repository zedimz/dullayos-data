/* ═══════════════════════════════════════════════════════════════════
   DUL LAYOS — CLOUDFLARE WORKER API
   Backend proxy buat GitHub (simpen token di server, bukan di browser)
   ═══════════════════════════════════════════════════════════════════ */

/* ═══════════════════════════════════════════════════════════════════
   ⚙️ KONFIGURASI LOGIN
   Butuh KV Namespace dengan nama binding: AUTH_KV
   (Worker → Settings → Bindings → Add binding → KV namespace)
   ═══════════════════════════════════════════════════════════════════ */
const SESSION_TTL     = 60 * 60 * 12;        // login biasa: 12 jam
const REMEMBER_TTL    = 60 * 60 * 24 * 30;   // "ingat saya": 30 hari
const ONLINE_WINDOW   = 15 * 60 * 1000;      // dianggap online kalau aktif < 15 menit
const TOUCH_INTERVAL  = 4 * 60 * 1000;       // update lastSeen max tiap 4 menit (hemat write KV)
const HISTORY_MAX     = 200;                 // simpan 200 riwayat terakhir
const PBKDF2_ITER     = 100000;              // batas maksimal Workers
const MAX_FAILS       = 5;                   // salah 5x → dikunci
const LOCK_SECONDS    = 15 * 60;             // kunci 15 menit
const HISTORY_ROLES   = ['owner'];           // role yang boleh lihat riwayat login

/* ═══════════════════════════════════════════════════════════════════
   🔐 AKUN AWAL (di-seed OTOMATIS sekali, saat KV masih kosong)
   Password langsung di-hash lalu disimpan di KV.
   ➜ SETELAH berhasil login pertama kali, HAPUS isi password di bawah
     (atau ganti jadi array kosong []) lalu Deploy ulang.
   ═══════════════════════════════════════════════════════════════════ */
const SEED_USERS = [
  { username: 'ElsaNism',   password: 'elsa182011',    name: 'Elsa',      role: 'admin' },
  { username: 'DimasNism',  password: 'dimas182011',   name: 'Dimas',     role: 'admin' },
  { username: 'DestroNism', password: 'destro182011',  name: 'Destro',    role: 'admin' },
  { username: 'dul_layos',  password: 'dullayosowner', name: 'Dul Layos', role: 'owner' }
];

export default {
  async fetch(request, env, ctx) {
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, X-Admin-Key, Authorization',
      'Access-Control-Max-Age': '86400',
    };
    
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }
    
    const url = new URL(request.url);
    const path = url.pathname;
    
    try {
      // ═══════════════════════════════════════════════
      // GET /health
      // ═══════════════════════════════════════════════
      if (path === '/' || path === '/health') {
        return jsonResponse({
          ok: true,
          service: 'Dul Layos API',
          repo: env.GITHUB_REPO,
          file: env.GITHUB_FILE,
          endpoints: ['/health', '/load', '/save', '/upload', '/auth/login', '/auth/me', '/auth/logout', '/auth/history', '/auth/password'],
          authKV: !!env.AUTH_KV,
          time: new Date().toISOString()
        }, 200, corsHeaders);
      }
      
      // ═══════════════════════════════════════════════
      // /auth/* → LOGIN, SESI, RIWAYAT
      // ═══════════════════════════════════════════════
      if (path.startsWith('/auth/')) {
        return await handleAuth(request, env, path, corsHeaders);
      }

      // ═══════════════════════════════════════════════
      // GET /load → baca data.json dari GitHub
      // ═══════════════════════════════════════════════
      if (path === '/load' && request.method === 'GET') {
        const ghUrl = `https://api.github.com/repos/${env.GITHUB_REPO}/contents/${env.GITHUB_FILE}?ref=${env.GITHUB_BRANCH}`;
        
        const res = await fetch(ghUrl, {
          headers: {
            'Authorization': `token ${env.GITHUB_TOKEN}`,
            'Accept': 'application/vnd.github.v3+json',
            'User-Agent': 'DulLayos-Dashboard'
          }
        });
        
        if (res.status === 404) {
          return jsonResponse({
            ok: true,
            data: { artikel: [], testimoni: [], galeri: [], peralatan: [], tim: [] },
            sha: null,
            isEmpty: true
          }, 200, corsHeaders);
        }
        
        if (!res.ok) {
          const errText = await res.text();
          return jsonResponse({
            ok: false,
            error: `GitHub ${res.status}`,
            detail: errText
          }, res.status, corsHeaders);
        }
        
        const ghData = await res.json();
        const content = atob(ghData.content.replace(/\n/g, ''));
        
        let parsed;
        try {
          parsed = JSON.parse(content);
        } catch (e) {
          return jsonResponse({
            ok: false,
            error: 'Parse data.json gagal',
            detail: e.message
          }, 500, corsHeaders);
        }
        
        return jsonResponse({
          ok: true,
          data: parsed,
          sha: ghData.sha
        }, 200, corsHeaders);
      }
      
      // ═══════════════════════════════════════════════
      // POST /save → tulis data ke GitHub
      // ═══════════════════════════════════════════════
      if (path === '/save' && request.method === 'POST') {
        const who = await authorize(request, env);
        if (!who) {
          return jsonResponse({ ok: false, error: 'Unauthorized — silakan login dulu' }, 401, corsHeaders);
        }
        
        let body;
        try {
          body = await request.json();
        } catch (e) {
          return jsonResponse({ ok: false, error: 'Body bukan JSON valid' }, 400, corsHeaders);
        }
        
        const data = body.data;
        const message = (body.message || 'Update via dashboard') + ' — oleh ' + who.name;
        
        if (!data || typeof data !== 'object') {
          return jsonResponse({ ok: false, error: 'Data kosong / tidak valid' }, 400, corsHeaders);
        }
        
        const ghBase = `https://api.github.com/repos/${env.GITHUB_REPO}/contents/${env.GITHUB_FILE}`;
        let sha = null;
        
        try {
          const headRes = await fetch(ghBase + `?ref=${env.GITHUB_BRANCH}`, {
            headers: {
              'Authorization': `token ${env.GITHUB_TOKEN}`,
              'Accept': 'application/vnd.github.v3+json',
              'User-Agent': 'DulLayos-Dashboard'
            }
          });
          if (headRes.ok) {
            const headJson = await headRes.json();
            sha = headJson.sha;
          }
        } catch (e) {}
        
        const jsonStr = JSON.stringify(data, null, 2);
        const content = btoa(unescape(encodeURIComponent(jsonStr)));
        
        const putBody = {
          message: message,
          content: content,
          branch: env.GITHUB_BRANCH,
          ...(sha ? { sha } : {})
        };
        
        const putRes = await fetch(ghBase, {
          method: 'PUT',
          headers: {
            'Authorization': `token ${env.GITHUB_TOKEN}`,
            'Accept': 'application/vnd.github.v3+json',
            'Content-Type': 'application/json',
            'User-Agent': 'DulLayos-Dashboard'
          },
          body: JSON.stringify(putBody)
        });
        
        if (!putRes.ok) {
          const errText = await putRes.text();
          return jsonResponse({
            ok: false,
            error: `GitHub ${putRes.status}`,
            detail: errText
          }, putRes.status, corsHeaders);
        }
        
        const result = await putRes.json();
        return jsonResponse({
          ok: true,
          sha: result.content.sha,
          commit: result.commit.sha,
          size: jsonStr.length
        }, 200, corsHeaders);
      }
      
      // ═══════════════════════════════════════════════
      // POST /upload → upload gambar ke GitHub folder img/
      // ═══════════════════════════════════════════════
      if (path === '/upload' && request.method === 'POST') {
        const who = await authorize(request, env);
        if (!who) {
          return jsonResponse({ ok: false, error: 'Unauthorized — silakan login dulu' }, 401, corsHeaders);
        }
        
        let formData;
        try {
          formData = await request.formData();
        } catch (e) {
          return jsonResponse({ ok: false, error: 'FormData invalid' }, 400, corsHeaders);
        }
        
        const file = formData.get('file');
        const customName = formData.get('name');
        
        if (!file) {
          return jsonResponse({ ok: false, error: 'No file' }, 400, corsHeaders);
        }
        
        // Cek ukuran file (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
          return jsonResponse({ ok: false, error: 'File terlalu besar (max 5MB)' }, 400, corsHeaders);
        }
        
        // Bikin nama file unik
        const ext = (file.name || 'img.jpg').split('.').pop().toLowerCase();
        const filename = (customName || ('img_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8))) + '.' + ext;
        const ghPath = `img/${filename}`;
        
        // Baca file sebagai base64 (chunk biar gak stack overflow)
        const arrayBuffer = await file.arrayBuffer();
        const bytes = new Uint8Array(arrayBuffer);
        let binary = '';
        const chunkSize = 8192;
        for (let i = 0; i < bytes.length; i += chunkSize) {
          binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
        }
        const base64 = btoa(binary);
        
        // Cek kalau file udah ada
        const ghBase = `https://api.github.com/repos/${env.GITHUB_REPO}/contents/${ghPath}`;
        let sha = null;
        try {
          const headRes = await fetch(ghBase + `?ref=${env.GITHUB_BRANCH}`, {
            headers: {
              'Authorization': `token ${env.GITHUB_TOKEN}`,
              'Accept': 'application/vnd.github.v3+json',
              'User-Agent': 'DulLayos-Dashboard'
            }
          });
          if (headRes.ok) {
            const headJson = await headRes.json();
            sha = headJson.sha;
          }
        } catch (e) {}
        
        // Upload ke GitHub
        const putBody = {
          message: `Upload: ${filename} — oleh ${who.name}`,
          content: base64,
          branch: env.GITHUB_BRANCH,
          ...(sha ? { sha } : {})
        };
        
        const putRes = await fetch(ghBase, {
          method: 'PUT',
          headers: {
            'Authorization': `token ${env.GITHUB_TOKEN}`,
            'Accept': 'application/vnd.github.v3+json',
            'Content-Type': 'application/json',
            'User-Agent': 'DulLayos-Dashboard'
          },
          body: JSON.stringify(putBody)
        });
        
        if (!putRes.ok) {
          const errText = await putRes.text();
          return jsonResponse({
            ok: false,
            error: `GitHub ${putRes.status}`,
            detail: errText
          }, putRes.status, corsHeaders);
        }
        
        const result = await putRes.json();
        const rawUrl = `https://raw.githubusercontent.com/${env.GITHUB_REPO}/${env.GITHUB_BRANCH}/${ghPath}`;
        
        return jsonResponse({
          ok: true,
          url: rawUrl,
          path: ghPath,
          sha: result.content.sha
        }, 200, corsHeaders);
      }
      
      // ═══════════════════════════════════════════════
      // 404 — endpoint gak ada
      // ═══════════════════════════════════════════════
      return jsonResponse({ ok: false, error: 'Endpoint tidak ditemukan: ' + path }, 404, corsHeaders);
      
    } catch (err) {
      return jsonResponse({
        ok: false,
        error: 'Internal error',
        detail: err.message || String(err),
        stack: err.stack || null
      }, 500, corsHeaders);
    }
  }
};

function jsonResponse(obj, status, corsHeaders) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: {
      ...corsHeaders,
      'Content-Type': 'application/json; charset=utf-8'
    }
  });
}

/* ═══════════════════════════════════════════════════════════════════
   🔐 AUTH — helper
   ═══════════════════════════════════════════════════════════════════ */
function toB64(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}
function fromB64(str) {
  const bin = atob(str);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function randomHex(bytes) {
  const arr = crypto.getRandomValues(new Uint8Array(bytes));
  return Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('');
}
async function pbkdf2(password, saltBytes, iter) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: saltBytes, iterations: iter }, key, 256);
  return new Uint8Array(bits);
}
async function makePasswordRecord(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const hash = await pbkdf2(password, salt, PBKDF2_ITER);
  return { salt: toB64(salt), hash: toB64(hash), iter: PBKDF2_ITER };
}
function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}
async function checkPassword(password, rec) {
  const hash = await pbkdf2(password, fromB64(rec.salt), rec.iter || PBKDF2_ITER);
  return safeEqual(hash, fromB64(rec.hash));
}

function clientInfo(request) {
  const ua = request.headers.get('User-Agent') || '';
  let os = 'Perangkat lain';
  if (/Android/i.test(ua)) os = 'Android';
  else if (/iPhone|iPad|iPod/i.test(ua)) os = 'iOS';
  else if (/Windows/i.test(ua)) os = 'Windows';
  else if (/Mac OS X|Macintosh/i.test(ua)) os = 'macOS';
  else if (/Linux/i.test(ua)) os = 'Linux';
  let br = 'Browser';
  if (/Edg\//i.test(ua)) br = 'Edge';
  else if (/OPR\/|Opera/i.test(ua)) br = 'Opera';
  else if (/Firefox/i.test(ua)) br = 'Firefox';
  else if (/Chrome|CriOS/i.test(ua)) br = 'Chrome';
  else if (/Safari/i.test(ua)) br = 'Safari';
  const cf = request.cf || {};
  return {
    ip: request.headers.get('CF-Connecting-IP') || '-',
    device: br + ' · ' + os,
    place: [cf.city, cf.country].filter(Boolean).join(', ')
  };
}

async function ensureSeeded(env) {
  const flag = await env.AUTH_KV.get('meta:seeded');
  if (flag) return;
  for (const u of SEED_USERS) {
    if (!u.username || !u.password) continue;
    const key = 'user:' + u.username.toLowerCase();
    if (await env.AUTH_KV.get(key)) continue;
    const rec = await makePasswordRecord(u.password);
    await env.AUTH_KV.put(key, JSON.stringify({
      username: u.username,
      name: u.name || u.username,
      role: u.role || 'admin',
      ...rec,
      createdAt: Date.now(),
      lastLogin: null,
      loginCount: 0
    }));
  }
  await env.AUTH_KV.put('meta:seeded', String(Date.now()));
}

async function addHistory(env, entry) {
  let list = [];
  try {
    const raw = await env.AUTH_KV.get('history');
    if (raw) list = JSON.parse(raw);
  } catch (e) { list = []; }
  list.unshift({ id: randomHex(6), time: Date.now(), ...entry });
  await env.AUTH_KV.put('history', JSON.stringify(list.slice(0, HISTORY_MAX)));
}

function bearerToken(request) {
  const h = request.headers.get('Authorization') || '';
  const m = h.match(/^Bearer\s+([a-f0-9]{64})$/i);
  return m ? m[1].toLowerCase() : null;
}

async function getSession(request, env) {
  if (!env.AUTH_KV) return null;
  const token = bearerToken(request);
  if (!token) return null;
  const raw = await env.AUTH_KV.get('session:' + token);
  if (!raw) return null;
  try {
    const sess = JSON.parse(raw);
    sess.token = token;
    return sess;
  } catch (e) { return null; }
}

// Dipakai /save & /upload: sesi login valid ATAU ADMIN_KEY rahasia (cadangan)
async function authorize(request, env) {
  const sess = await getSession(request, env);
  if (sess) return { name: sess.name, username: sess.username, role: sess.role };
  const key = request.headers.get('X-Admin-Key');
  if (env.ADMIN_KEY && key && key === env.ADMIN_KEY) {
    return { name: 'Admin Key', username: 'admin-key', role: 'owner' };
  }
  return null;
}

/* ═══════════════════════════════════════════════════════════════════
   🔐 AUTH — routes
   ═══════════════════════════════════════════════════════════════════ */
async function handleAuth(request, env, path, cors) {
  if (!env.AUTH_KV) {
    return jsonResponse({
      ok: false,
      error: 'KV belum terpasang. Tambahkan binding KV bernama AUTH_KV di Settings → Bindings Worker.'
    }, 500, cors);
  }

  /* ───── POST /auth/login ───── */
  if (path === '/auth/login' && request.method === 'POST') {
    let body;
    try { body = await request.json(); } catch (e) {
      return jsonResponse({ ok: false, error: 'Body bukan JSON valid' }, 400, cors);
    }
    const username = String(body.username || '').trim().slice(0, 60);
    const password = String(body.password || '').slice(0, 200);
    const remember = !!body.remember;
    if (!username || !password) {
      return jsonResponse({ ok: false, error: 'Username dan password wajib diisi' }, 400, cors);
    }

    await ensureSeeded(env);
    const info = clientInfo(request);

    // batas percobaan per IP
    const rlKey = 'rl:' + info.ip;
    let rl = null;
    try { rl = JSON.parse((await env.AUTH_KV.get(rlKey)) || 'null'); } catch (e) {}
    if (rl && rl.until && rl.until > Date.now()) {
      const wait = Math.ceil((rl.until - Date.now()) / 1000);
      return jsonResponse({
        ok: false, locked: true, retryAfter: wait,
        error: 'Terlalu banyak percobaan. Coba lagi dalam ' + Math.ceil(wait / 60) + ' menit.'
      }, 429, cors);
    }

    const userKey = 'user:' + username.toLowerCase();
    const raw = await env.AUTH_KV.get(userKey);
    const user = raw ? JSON.parse(raw) : null;

    // tetap hitung hash walau user tidak ada (biar waktu respon sama)
    let valid = false;
    if (user) valid = await checkPassword(password, user);
    else await pbkdf2(password, new Uint8Array(16), PBKDF2_ITER);

    if (!valid) {
      const count = ((rl && rl.count) || 0) + 1;
      const locked = count >= MAX_FAILS;
      await env.AUTH_KV.put(rlKey, JSON.stringify({
        count: locked ? 0 : count,
        until: locked ? Date.now() + LOCK_SECONDS * 1000 : 0
      }), { expirationTtl: Math.max(LOCK_SECONDS, 60) });
      await addHistory(env, {
        type: 'failed',
        username: username,
        name: user ? user.name : null,
        ...info
      });
      return jsonResponse({
        ok: false,
        error: locked
          ? 'Terlalu banyak percobaan. Dikunci ' + (LOCK_SECONDS / 60) + ' menit.'
          : 'Username atau password salah',
        remaining: locked ? 0 : MAX_FAILS - count
      }, locked ? 429 : 401, cors);
    }

    // ✅ sukses
    await env.AUTH_KV.delete(rlKey);
    const ttl = remember ? REMEMBER_TTL : SESSION_TTL;
    const token = randomHex(32);
    const now = Date.now();
    const prevLogin = user.lastLogin;

    await env.AUTH_KV.put('session:' + token, JSON.stringify({
      username: user.username,
      name: user.name,
      role: user.role,
      createdAt: now,
      lastSeen: now,
      expiresAt: now + ttl * 1000,
      ip: info.ip,
      device: info.device,
      place: info.place
    }), { expirationTtl: ttl });

    user.lastLogin = now;
    user.loginCount = (user.loginCount || 0) + 1;
    await env.AUTH_KV.put(userKey, JSON.stringify(user));
    await addHistory(env, { type: 'login', username: user.username, name: user.name, ...info });

    return jsonResponse({
      ok: true,
      token: token,
      expiresAt: now + ttl * 1000,
      user: {
        username: user.username,
        name: user.name,
        role: user.role,
        canViewHistory: HISTORY_ROLES.includes(user.role),
        previousLogin: prevLogin
      }
    }, 200, cors);
  }

  /* ───── semua route lain butuh sesi ───── */
  const sess = await getSession(request, env);
  if (!sess) {
    return jsonResponse({ ok: false, error: 'Sesi tidak valid / sudah habis. Silakan login lagi.' }, 401, cors);
  }

  /* ───── GET /auth/me ───── */
  if (path === '/auth/me' && request.method === 'GET') {
    const now = Date.now();
    if (now - (sess.lastSeen || 0) > TOUCH_INTERVAL) {
      const remain = Math.max(60, Math.floor((sess.expiresAt - now) / 1000));
      const { token, ...toSave } = sess;
      toSave.lastSeen = now;
      await env.AUTH_KV.put('session:' + token, JSON.stringify(toSave), { expirationTtl: remain });
    }
    return jsonResponse({
      ok: true,
      user: {
        username: sess.username,
        name: sess.name,
        role: sess.role,
        canViewHistory: HISTORY_ROLES.includes(sess.role)
      },
      expiresAt: sess.expiresAt
    }, 200, cors);
  }

  /* ───── POST /auth/logout ───── */
  if (path === '/auth/logout' && request.method === 'POST') {
    await env.AUTH_KV.delete('session:' + sess.token);
    await addHistory(env, { type: 'logout', username: sess.username, name: sess.name, ...clientInfo(request) });
    return jsonResponse({ ok: true }, 200, cors);
  }

  /* ───── POST /auth/password → ganti password sendiri ───── */
  if (path === '/auth/password' && request.method === 'POST') {
    let body;
    try { body = await request.json(); } catch (e) {
      return jsonResponse({ ok: false, error: 'Body bukan JSON valid' }, 400, cors);
    }
    const oldPw = String(body.oldPassword || '');
    const newPw = String(body.newPassword || '');
    if (newPw.length < 8 || newPw.length > 100) {
      return jsonResponse({ ok: false, error: 'Password baru minimal 8 karakter' }, 400, cors);
    }
    const userKey = 'user:' + sess.username.toLowerCase();
    const raw = await env.AUTH_KV.get(userKey);
    if (!raw) return jsonResponse({ ok: false, error: 'Akun tidak ditemukan' }, 404, cors);
    const user = JSON.parse(raw);
    if (!(await checkPassword(oldPw, user))) {
      return jsonResponse({ ok: false, error: 'Password lama salah' }, 401, cors);
    }
    Object.assign(user, await makePasswordRecord(newPw));
    await env.AUTH_KV.put(userKey, JSON.stringify(user));
    return jsonResponse({ ok: true }, 200, cors);
  }

  /* ───── GET /auth/history  (khusus role di HISTORY_ROLES) ───── */
  if (path === '/auth/history' && request.method === 'GET') {
    if (!HISTORY_ROLES.includes(sess.role)) {
      return jsonResponse({ ok: false, error: 'Hanya owner yang boleh lihat riwayat login' }, 403, cors);
    }
    let history = [];
    try { history = JSON.parse((await env.AUTH_KV.get('history')) || '[]'); } catch (e) {}

    // admin yang sedang masuk (sesi aktif & baru aktif)
    const online = {};
    const sList = await env.AUTH_KV.list({ prefix: 'session:' });
    for (const k of sList.keys) {
      const r = await env.AUTH_KV.get(k.name);
      if (!r) continue;
      try {
        const s = JSON.parse(r);
        if (Date.now() - (s.lastSeen || 0) > ONLINE_WINDOW) continue;
        if (!online[s.username] || online[s.username].lastSeen < s.lastSeen) {
          online[s.username] = {
            username: s.username, name: s.name, role: s.role,
            since: s.createdAt, lastSeen: s.lastSeen,
            device: s.device, ip: s.ip, place: s.place,
            isMe: s.username === sess.username
          };
        }
      } catch (e) {}
    }

    // daftar akun (tanpa hash!)
    const users = [];
    const uList = await env.AUTH_KV.list({ prefix: 'user:' });
    for (const k of uList.keys) {
      const r = await env.AUTH_KV.get(k.name);
      if (!r) continue;
      try {
        const u = JSON.parse(r);
        users.push({
          username: u.username, name: u.name, role: u.role,
          createdAt: u.createdAt, lastLogin: u.lastLogin, loginCount: u.loginCount || 0
        });
      } catch (e) {}
    }

    return jsonResponse({
      ok: true,
      history: history,
      online: Object.values(online).sort((a, b) => b.lastSeen - a.lastSeen),
      users: users
    }, 200, cors);
  }

  /* ───── POST /auth/history/clear ───── */
  if (path === '/auth/history/clear' && request.method === 'POST') {
    if (!HISTORY_ROLES.includes(sess.role)) {
      return jsonResponse({ ok: false, error: 'Hanya owner' }, 403, cors);
    }
    await env.AUTH_KV.put('history', '[]');
    return jsonResponse({ ok: true }, 200, cors);
  }

  return jsonResponse({ ok: false, error: 'Endpoint auth tidak ditemukan: ' + path }, 404, cors);
}
