// Sales & Stock Manager — server data + admin PIN + auto backups (Vercel Blob).
// Data har phone par same dikhta hai. Change sirf admin PIN login ke baad hota hai.
// Supabase backup app ke Settings se connect hota hai (URL + anon key wahan dalta hai).
const { put, list } = require('@vercel/blob');
const crypto = require('crypto');

const DB = 'sales-stock/db.json', AUTH = 'sales-stock/admin-auth.json', BK = 'sales-stock/backups/';
const hash = (pw, salt) => crypto.scryptSync(String(pw), salt, 64).toString('hex');

async function read(path) {
  const { blobs } = await list({ prefix: path, limit: 20 });
  const b = blobs.find(x => x.pathname === path); if (!b) return null;
  const r = await fetch(b.url + '?v=' + Date.now(), { cache: 'no-store' });
  return r.ok ? r.json() : null;
}
async function write(path, obj) {
  await put(path, JSON.stringify(obj), { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json', cacheControlMaxAge: 0 });
}
async function auth() {
  let a = await read(AUTH);
  if (!a) { // pehli dafa default PIN 1234 — app mein change karna lazmi dikhaya jata hai
    const salt = crypto.randomBytes(16).toString('hex');
    a = { salt, hash: hash('1234', salt), fails: 0, lockUntil: 0, isDefault: true };
    await write(AUTH, a);
  }
  return a;
}
function token(a) {
  const exp = Date.now() + 1000 * 60 * 60 * 24 * 30;
  return exp + '.' + crypto.createHmac('sha256', a.hash).update(String(exp)).digest('hex');
}
async function checkToken(t) {
  if (!t) return false;
  const a = await auth(); const [exp, sig] = String(t).split('.');
  if (!exp || Number(exp) < Date.now() || !sig) return false;
  const good = crypto.createHmac('sha256', a.hash).update(exp).digest('hex');
  return sig.length === good.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good));
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (req.method === 'GET') {
      const db = await read(DB);
      const a = await auth();
      return res.status(200).json({ db, isDefaultPin: !!a.isDefault, server: true });
    }
    if (req.method !== 'POST') return res.status(405).json({ error: 'method not allowed' });
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});

    if (body.action === 'login') {
      const a = await auth();
      if (a.lockUntil && a.lockUntil > Date.now()) return res.status(429).json({ error: 'Bohat ghalat PIN. 5 minute baad try karen.' });
      const ok = crypto.timingSafeEqual(Buffer.from(hash(body.pin || '', a.salt)), Buffer.from(a.hash));
      if (!ok) {
        a.fails = (a.fails || 0) + 1;
        if (a.fails >= 5) { a.lockUntil = Date.now() + 5 * 60 * 1000; a.fails = 0; }
        await write(AUTH, a);
        return res.status(401).json({ error: 'Admin PIN ghalat hai.' });
      }
      a.fails = 0; await write(AUTH, a);
      return res.status(200).json({ ok: true, token: token(a), isDefaultPin: !!a.isDefault });
    }

    if (!(await checkToken(body.token))) return res.status(401).json({ error: 'Admin login dobara karen.' });

    if (body.action === 'save') {
      if (!body.db || typeof body.db !== 'object') return res.status(400).json({ error: 'Data ghalat hai.' });
      body.db.updatedAt = new Date().toISOString();
      await write(DB, body.db);
      // auto backup snapshot (har save par, sirf din ka ek snapshot rakha jata hai taake list saaf rahe)
      const day = new Date().toISOString().slice(0, 10);
      await write(BK + day + '.json', { at: body.db.updatedAt, db: body.db });
      return res.status(200).json({ ok: true, updatedAt: body.db.updatedAt });
    }
    if (body.action === 'backups') {
      const { blobs } = await list({ prefix: BK, limit: 60 });
      const items = blobs.map(b => ({ name: b.pathname.replace(BK, '').replace('.json', ''), at: b.uploadedAt }))
        .sort((x, y) => String(y.name).localeCompare(String(x.name)));
      return res.status(200).json({ ok: true, backups: items });
    }
    if (body.action === 'restore-backup') {
      const name = String(body.name || '').replace(/[^0-9-]/g, '');
      const snap = await read(BK + name + '.json');
      if (!snap || !snap.db) return res.status(404).json({ error: 'Backup nahi mila.' });
      await write(DB, snap.db);
      return res.status(200).json({ ok: true, db: snap.db });
    }
    if (body.action === 'change-pin') {
      const a = await auth();
      const okOld = crypto.timingSafeEqual(Buffer.from(hash(body.oldPin || '', a.salt)), Buffer.from(a.hash));
      if (!okOld) return res.status(401).json({ error: 'Purana PIN ghalat hai.' });
      if (!/^\d{4,8}$/.test(String(body.newPin || ''))) return res.status(400).json({ error: 'Naya PIN 4 se 8 digits ka rakhen.' });
      const salt = crypto.randomBytes(16).toString('hex');
      const na = { salt, hash: hash(body.newPin, salt), fails: 0, lockUntil: 0, isDefault: false };
      await write(AUTH, na);
      return res.status(200).json({ ok: true, token: token(na) });
    }
    return res.status(400).json({ error: 'action ghalat hai' });
  } catch (e) {
    return res.status(500).json({ error: 'Server data abhi connect nahi: ' + String(e.message || e).slice(0, 160) });
  }
};
