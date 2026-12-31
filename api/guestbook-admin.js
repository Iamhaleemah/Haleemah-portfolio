// Private: list pending/approved notes, approve or delete. Needs the GUESTBOOK_ADMIN_KEY env var (set in Vercel).
const { ready, redis, publicNote, send, readBody } = require('./_store');
const crypto = require('crypto');
function ok(key) { const real = process.env.GUESTBOOK_ADMIN_KEY || ''; if (real.length < 8 || !key) return false; const a = crypto.createHash('sha256').update(String(key)).digest(), b = crypto.createHash('sha256').update(real).digest(); return crypto.timingSafeEqual(a, b); }
async function list(name) { const [ids] = await redis([['LRANGE', name, '0', '299']]); if (!ids || !ids.length) return []; const vals = await redis(ids.map(id => ['GET', 'gb:note:' + id])); return vals.filter(Boolean).map(v => { try { return publicNote(JSON.parse(v)); } catch (e) { return null; } }).filter(Boolean); }
module.exports = async (req, res) => {
  if (!ready()) return send(res, 503, { setup: true });
  if (!process.env.GUESTBOOK_ADMIN_KEY) return send(res, 503, { setup: 'key' });
  if (!ok(req.headers['x-admin-key'])) { await new Promise(r => setTimeout(r, 600)); return send(res, 401, { error: 'Wrong password' }); }
  try {
    if (req.method === 'GET') return send(res, 200, { pending: await list('gb:pending'), approved: await list('gb:approved') });
    if (req.method === 'POST') {
      const b = await readBody(req); const id = String(b.id || '').replace(/[^a-z0-9]/g, '').slice(0, 40); if (!id) return send(res, 400, { error: 'No note' });
      if (b.action === 'approve') { await redis([['LREM', 'gb:pending', '0', id], ['LREM', 'gb:approved', '0', id], ['LPUSH', 'gb:approved', id]]); return send(res, 200, { ok: true }); }
      if (b.action === 'delete') { await redis([['LREM', 'gb:pending', '0', id], ['LREM', 'gb:approved', '0', id], ['DEL', 'gb:note:' + id]]); return send(res, 200, { ok: true }); }
      return send(res, 400, { error: 'Unknown action' });
    }
    res.setHeader('Allow', 'GET, POST'); return send(res, 405, { error: 'Method not allowed' });
  } catch (e) { return send(res, 500, { error: 'Something went wrong' }); }
};
