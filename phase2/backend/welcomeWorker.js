const { timingSafeEqual } = require('node:crypto');
const { welcomeMessage } = require('./welcome');

module.exports = function welcomeWorker(app, query, key, route) {
  if (!key) return;
  if (key.length < 32) throw Error('WELCOME_QUEUE_KEY must be at least 32 characters');
  const expected = Buffer.from('Bearer ' + key);
  app.post('/internal/welcome', route(async (req, res) => {
    res.set('Cache-Control', 'no-store');
    const token = Buffer.from(req.get('authorization') || '');
    if (token.length !== expected.length || !timingSafeEqual(token, expected)) {
      return res.sendStatus(401);
    }
    const { action, id } = req.body || {};
    if (action === 'check') return res.json({ok:true});
    if (action === 'ack' && Number.isSafeInteger(id) && id > 0) {
      await query('DELETE FROM welcome_emails WHERE id=?', [id]);
      return res.json({ok:true});
    }
    if (action !== 'claim') return res.sendStatus(400);
    const [row] = await query('SELECT * FROM welcome_emails WHERE next_attempt<=UTC_TIMESTAMP() ORDER BY id LIMIT 1');
    if (!row) return res.json({job:null});
    const claim = await query('UPDATE welcome_emails SET next_attempt=UTC_TIMESTAMP()+INTERVAL 10 MINUTE WHERE id=? AND next_attempt<=UTC_TIMESTAMP()', [row.id]);
    if (!claim.affectedRows) return res.json({job:null});
    const {subject,text,html} = welcomeMessage(row);
    return res.json({job:{id:row.id,recipient:row.recipient,subject,text,html}});
  }));
};
