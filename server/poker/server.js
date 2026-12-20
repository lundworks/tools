#!/usr/bin/env node
/*
 * Pokerturnering – liten synk-server uten avhengigheter.
 * Serverer appen fra ./public og holder turneringer i "rom" som flere enheter kan følge samtidig.
 *
 * API
 *   GET  /api/health                         -> { ok: true }
 *   POST /api/rooms                          -> { code, key }      lager et nytt rom
 *   GET  /api/rooms/:code                    -> { rev, state }     (uten logg hvis man ikke har nøkkel)
 *   GET  /api/rooms/:code/stream             -> Server-Sent Events, "state" ved hver endring
 *   PUT  /api/rooms/:code     X-Key: <nøkkel> { base, state } -> { rev } eller 409 { rev, state }
 *   PUT  /api/rooms/:code/photos/:pid  X-Key  (image/jpeg, maks 400 kB)
 *   GET  /api/rooms/:code/photos/:pid
 *   DELETE /api/rooms/:code/photos/:pid  X-Key
 *
 * Miljøvariabler: PORT (8080), DATA_DIR (./data), ROOM_TTL_DAYS (60)
 */
'use strict';
const http = require('http');
const fs = require('fs');
const fsp = fs.promises;
const path = require('path');
const crypto = require('crypto');

const PORT = +process.env.PORT || 8080;
const ROOT = __dirname;
const PUBLIC = path.join(ROOT, 'public');
const DATA = path.resolve(process.env.DATA_DIR || path.join(ROOT, 'data'));
const ROOMS = path.join(DATA, 'rooms');
const PHOTOS = path.join(DATA, 'photos');
const TTL = (+process.env.ROOM_TTL_DAYS || 60) * 864e5;
const MAX_STATE = 3 * 1024 * 1024, MAX_PHOTO = 400 * 1024;

fs.mkdirSync(ROOMS, { recursive: true });
fs.mkdirSync(PHOTOS, { recursive: true });

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.png': 'image/png',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8', '.jpg': 'image/jpeg' };
const SEC = {
  'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'X-Frame-Options': 'SAMEORIGIN',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; manifest-src 'self'; worker-src 'self'; frame-ancestors 'self'"
};

/* ---------- rom ---------- */
const CODE_ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const rooms = new Map(); // code -> { code, keyHash, rev, state, updated, clients:Set }
const validCode = c => typeof c === 'string' && /^[A-Z2-9]{6}$/.test(c);
const validPid = p => typeof p === 'string' && /^[a-z0-9]{1,24}$/i.test(p);
const hash = k => crypto.createHash('sha256').update(String(k)).digest('hex');
function newCode() { let c = ''; const b = crypto.randomBytes(6); for (let i = 0; i < 6; i++) c += CODE_ABC[b[i] % CODE_ABC.length]; return c; }
function keyOk(room, key) {
  if (!key || typeof key !== 'string') return false;
  const a = Buffer.from(hash(key), 'hex'), b = Buffer.from(room.keyHash, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
async function loadRoom(code) {
  if (rooms.has(code)) return rooms.get(code);
  try {
    const raw = JSON.parse(await fsp.readFile(path.join(ROOMS, code + '.json'), 'utf8'));
    const r = { code, keyHash: raw.keyHash, rev: raw.rev || 0, state: raw.state || null, updated: raw.updated || Date.now(), clients: new Set() };
    rooms.set(code, r); return r;
  } catch (e) { return null; }
}
const writeTimers = new Map();
function persist(r) {
  clearTimeout(writeTimers.get(r.code));
  writeTimers.set(r.code, setTimeout(async () => {
    writeTimers.delete(r.code);
    const file = path.join(ROOMS, r.code + '.json'), tmp = file + '.tmp';
    try { await fsp.writeFile(tmp, JSON.stringify({ keyHash: r.keyHash, rev: r.rev, state: r.state, updated: r.updated })); await fsp.rename(tmp, file); }
    catch (e) { console.error('Kunne ikke lagre rom', r.code, e.message); }
  }, 400));
}
function publicState(state) { if (!state) return state; const s = Object.assign({}, state); delete s.log; delete s.lock; return s; }
function broadcast(r) {
  const full = `event: state\ndata: ${JSON.stringify({ rev: r.rev, state: r.state })}\n\n`;
  const pub = `event: state\ndata: ${JSON.stringify({ rev: r.rev, state: publicState(r.state) })}\n\n`;
  for (const c of r.clients) { try { c.res.write(c.admin ? full : pub); } catch (e) { } }
}

/* ---------- enkel begrensning ---------- */
const hits = new Map();
function limited(ip, kind, max, windowMs) {
  const k = ip + '|' + kind, now = Date.now();
  const h = (hits.get(k) || []).filter(t => now - t < windowMs);
  h.push(now); hits.set(k, h);
  return h.length > max;
}
setInterval(() => { const now = Date.now(); for (const [k, v] of hits) if (!v.some(t => now - t < 3600e3)) hits.delete(k); }, 600e3).unref();

/* ---------- hjelpere ---------- */
function send(res, code, obj, headers) {
  const body = obj === undefined ? '' : JSON.stringify(obj);
  res.writeHead(code, Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, SEC, headers || {}));
  res.end(body);
}
function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    const chunks = []; let n = 0;
    req.on('data', c => { n += c.length; if (n > limit) { reject(Object.assign(new Error('for stor'), { status: 413 })); req.destroy(); } else chunks.push(c); });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}
const clientIp = req => String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();

/* ---------- statiske filer ---------- */
async function serveStatic(req, res, pathname) {
  let rel = decodeURIComponent(pathname);
  if (rel.endsWith('/')) rel += 'index.html';
  const file = path.normalize(path.join(PUBLIC, rel));
  if (!file.startsWith(PUBLIC + path.sep) && file !== PUBLIC) return send(res, 403, { error: 'forbudt' });
  try {
    const st = await fsp.stat(file);
    if (!st.isFile()) throw new Error('ikke fil');
    const ext = path.extname(file).toLowerCase();
    const long = ext === '.woff2' || ext === '.png';
    res.writeHead(200, Object.assign({ 'Content-Type': MIME[ext] || 'application/octet-stream', 'Content-Length': st.size,
      'Cache-Control': long ? 'public, max-age=2592000' : 'no-cache' }, SEC));
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(file).pipe(res);
  } catch (e) {
    // ukjente stier går til appen
    if (!path.extname(rel)) return serveStatic(req, res, '/index.html');
    send(res, 404, { error: 'finnes ikke' });
  }
}

/* ---------- API ---------- */
async function api(req, res, parts, url) {
  const ip = clientIp(req);
  if (parts[1] === 'health') return send(res, 200, { ok: true, version: 2 });
  if (parts[1] !== 'rooms') return send(res, 404, { error: 'finnes ikke' });

  if (parts.length === 2 && req.method === 'POST') {
    if (limited(ip, 'create', 20, 3600e3)) return send(res, 429, { error: 'For mange nye turneringer. Prøv igjen senere.' });
    let code; do { code = newCode(); } while (rooms.has(code) || fs.existsSync(path.join(ROOMS, code + '.json')));
    const key = crypto.randomBytes(18).toString('base64url');
    const r = { code, keyHash: hash(key), rev: 0, state: null, updated: Date.now(), clients: new Set() };
    rooms.set(code, r); persist(r);
    return send(res, 201, { code, key });
  }
  const code = String(parts[2] || '').toUpperCase();
  if (!validCode(code)) return send(res, 400, { error: 'ugyldig kode' });
  const r = await loadRoom(code);
  if (!r) return send(res, 404, { error: 'Fant ingen turnering med koden ' + code });
  const key = req.headers['x-key'] || url.searchParams.get('key');
  const admin = keyOk(r, key);

  if (parts.length === 3) {
    if (req.method === 'GET') return send(res, 200, { rev: r.rev, state: admin ? r.state : publicState(r.state), admin });
    if (req.method === 'PUT') {
      if (!admin) return send(res, 403, { error: 'Mangler styringsnøkkel' });
      if (limited(ip, 'put', 600, 60e3)) return send(res, 429, { error: 'For mange endringer' });
      let body; try { body = JSON.parse((await readBody(req, MAX_STATE)).toString('utf8')); } catch (e) { return send(res, e.status || 400, { error: 'ugyldig innhold' }); }
      if (!body || typeof body.state !== 'object' || body.state === null) return send(res, 400, { error: 'mangler state' });
      if (+body.base !== r.rev) return send(res, 409, { rev: r.rev, state: r.state });
      r.rev += 1; r.state = body.state; r.updated = Date.now();
      persist(r); broadcast(r);
      return send(res, 200, { rev: r.rev });
    }
  }
  if (parts[3] === 'stream' && req.method === 'GET') {
    if (r.clients.size > 200) return send(res, 503, { error: 'For mange tilkoblinger' });
    res.writeHead(200, Object.assign({ 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-store', 'Connection': 'keep-alive', 'X-Accel-Buffering': 'no' }, SEC));
    res.write('retry: 2000\n\n');
    res.write(`event: state\ndata: ${JSON.stringify({ rev: r.rev, state: admin ? r.state : publicState(r.state), admin })}\n\n`);
    const client = { res, admin };
    r.clients.add(client);
    const ping = setInterval(() => { try { res.write(': ping\n\n'); } catch (e) { } }, 25000);
    req.on('close', () => { clearInterval(ping); r.clients.delete(client); });
    return;
  }
  if (parts[3] === 'photos' && validPid(parts[4])) {
    const file = path.join(PHOTOS, code, parts[4] + '.jpg');
    if (req.method === 'GET') {
      try { const b = await fsp.readFile(file); res.writeHead(200, Object.assign({ 'Content-Type': 'image/jpeg', 'Cache-Control': 'private, max-age=86400' }, SEC)); return res.end(b); }
      catch (e) { return send(res, 404, { error: 'ingen bilde' }); }
    }
    if (!admin) return send(res, 403, { error: 'Mangler styringsnøkkel' });
    if (req.method === 'PUT') {
      let b; try { b = await readBody(req, MAX_PHOTO); } catch (e) { return send(res, e.status || 400, { error: 'Bildet er for stort' }); }
      if (b.length < 4 || b[0] !== 0xff || b[1] !== 0xd8) return send(res, 415, { error: 'Bare JPEG' });
      await fsp.mkdir(path.join(PHOTOS, code), { recursive: true });
      await fsp.writeFile(file, b);
      return send(res, 200, { ok: true });
    }
    if (req.method === 'DELETE') { try { await fsp.unlink(file); } catch (e) { } return send(res, 200, { ok: true }); }
  }
  return send(res, 405, { error: 'ikke støttet' });
}

/* ---------- opprydding ---------- */
async function cleanup() {
  try {
    const now = Date.now();
    for (const f of await fsp.readdir(ROOMS)) {
      if (!f.endsWith('.json')) continue;
      const p = path.join(ROOMS, f), st = await fsp.stat(p);
      const code = f.slice(0, -5);
      if (now - st.mtimeMs > TTL && !(rooms.get(code) && rooms.get(code).clients.size)) {
        await fsp.unlink(p).catch(() => { });
        await fsp.rm(path.join(PHOTOS, code), { recursive: true, force: true }).catch(() => { });
        rooms.delete(code);
      }
    }
  } catch (e) { }
}
cleanup(); setInterval(cleanup, 864e5).unref();

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    const parts = url.pathname.split('/').filter(Boolean);
    if (parts[0] === 'api') return await api(req, res, parts, url);
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, { error: 'ikke støttet' });
    return await serveStatic(req, res, url.pathname);
  } catch (e) {
    console.error(e);
    if (!res.headersSent) send(res, 500, { error: 'serverfeil' }); else res.end();
  }
});
server.keepAliveTimeout = 65000;
server.listen(PORT, () => console.log(`Pokerturnering kjører på port ${PORT}, data i ${DATA}`));
function flushAll() {
  for (const [code, t] of writeTimers) { clearTimeout(t); const r = rooms.get(code); if (r) try { fs.writeFileSync(path.join(ROOMS, code + '.json'), JSON.stringify({ keyHash: r.keyHash, rev: r.rev, state: r.state, updated: r.updated })); } catch (e) { } }
  writeTimers.clear();
}
process.on('SIGINT', () => { flushAll(); process.exit(0); });
process.on('SIGTERM', () => { flushAll(); for (const [c, r] of rooms) for (const cl of r.clients) try { cl.res.end(); } catch (e) { } server.close(() => process.exit(0)); setTimeout(() => process.exit(0), 2000).unref(); });
