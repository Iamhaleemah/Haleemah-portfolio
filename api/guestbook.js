// GET: approved notes. POST: new note (goes to pending until Haleemah approves it).
const { ready, redis, COLORS, clean, publicNote, send, readBody } = require('./_store');
const crypto = require('crypto');
module.exports = async (req, res) => {
  if (!ready()) return send(res, 503, { setup: true });
  try {
    if (req.method === 'GET') {
      const [ids] = await redis([['LRANGE', 'gb:approved', '0', '119']]);
      if (!ids || !ids.length) return send(res, 200, { notes: [] });
      const vals = await redis(ids.map(id => ['GET', 'gb:note:' + id]));
      const notes = vals.filter(Boolean).map(v => { try { return publicNote(JSON.parse(v)); } catch (e) { return null; } }).filter(Boolean);
      return send(res, 200, { notes });
    }
    if (req.method === 'POST') {
      const b = await readBody(req);
      if (b.website) return send(res, 200, { ok: true }); // honeypot: pretend success for bots
      const t = Number(b.t) || 0; if (!t || Date.now() - t < 3000) return send(res, 400, { error: 'Please take a moment before sending.' });
      const name = clean(b.name, 40), msg = clean(b.msg, 240);
      if (name.length < 1 || msg.length < 2) return send(res, 400, { error: 'Add your name and a short note.' });
      if (/https?:\/\/|www\./i.test(msg + ' ' + name)) return send(res, 400, { error: 'Links are not allowed in notes.' });
      const color = COLORS.includes(b.color) ? b.color : 'pink';
      let doodle = null;
      if (b.doodle) { const d = String(b.doodle); if (!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(d) || d.length > 60000) return send(res, 400, { error: 'That doodle is too big.' }); doodle = d; }
      const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim();
      const ipKey = 'gb:rl:' + crypto.createHash('sha256').update(ip + '|gb').digest('hex').slice(0, 24);
      const [count] = await redis([['INCR', ipKey], ['EXPIRE', ipKey, '3600', 'NX']]);
      if (count > 3) return send(res, 429, { error: 'You have left a few notes already. Try again later.' });
      const [pend] = await redis([['LLEN', 'gb:pending']]); if (pend > 300) return send(res, 503, { error: 'The guest book is full for now. Try again later.' });
      const id = Date.now().toString(36) + crypto.randomBytes(4).toString('hex');
      const note = { id, name, msg, color, doodle, at: new Date().toISOString() };
      await redis([['SET', 'gb:note:' + id, JSON.stringify(note)], ['LPUSH', 'gb:pending', id]]);
      return send(res, 200, { ok: true });
    }
    res.setHeader('Allow', 'GET, POST'); return send(res, 405, { error: 'Method not allowed' });
  } catch (e) { return send(res, 500, { error: 'Something went wrong. Please try again.' }); }
};
