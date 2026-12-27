const nodemailer = require('nodemailer');
const {rateLimit} = require('express-rate-limit');
const destination = process.env.CONTACT_TO;

module.exports = function contact(query, env) {
  const port = Number(env.SMTP_PORT || 465);
  const mailer = env.SMTP_USER && env.SMTP_PASS && nodemailer.createTransport({
    host: env.SMTP_HOST || 'smtp.gmail.com',
    port, secure: port === 465, requireTLS: true,
    auth: {user: env.SMTP_USER, pass: env.SMTP_PASS},
    connectionTimeout: 15000, greetingTimeout: 15000, socketTimeout: 30000
  });

  const welcome = require('./welcome').welcomeQueue(query,mailer,env.SMTP_USER);

  // Reserve each pending row before sending. Expired reservations recover after a restart.
  let running = false;
  async function deliver() {
    if (!mailer || !destination || running) return;
    running = true;
    try {
      const rows = await query(`SELECT id,name,email,message FROM messages
        WHERE sent_at IS NULL AND next_attempt <= UTC_TIMESTAMP() ORDER BY id LIMIT 10`);
      for (const row of rows) {
        const claim = await query(`UPDATE messages SET next_attempt=UTC_TIMESTAMP()+INTERVAL 5 MINUTE
          WHERE id=? AND sent_at IS NULL AND next_attempt<=UTC_TIMESTAMP()`, [row.id]);
        if (!claim.affectedRows) continue;
        try {
          await mailer.sendMail({
            from: {name:'Urban Bites', address:env.SMTP_USER},
            to: destination, replyTo: {address:row.email, name:''},
            subject: 'Urban Bites contact message #' + row.id,
            text: row.name + ' <' + row.email + '>\n\n' + row.message
          });
        } catch (err) {
          console.warn('Contact email pending', row.id, err.code);
          await query('UPDATE messages SET attempts=attempts+1 WHERE id=?',[row.id]);
          continue;
        }
        await query('UPDATE messages SET sent_at=UTC_TIMESTAMP() WHERE id=?',[row.id]);
      }
    } catch (err) { console.error('Contact queue error',err.code); }
    finally { running = false; }
  }

  return {
    welcome,
    async setup() {
      await welcome.setup();
      await query(`CREATE TABLE IF NOT EXISTS messages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(254) NOT NULL,
        message TEXT NOT NULL,
        created_at DATETIME NOT NULL,
        next_attempt DATETIME NOT NULL,
        attempts INT NOT NULL DEFAULT 0,
        sent_at DATETIME NULL,
        INDEX pending (sent_at,next_attempt)
      ) ENGINE=InnoDB`);
      if (mailer) {
        setInterval(deliver, 30000).unref();
        deliver();
      }
    },
    limit: rateLimit({windowMs: 600000, limit: 10, message:{error:'Please wait a few minutes before sending another message.'}}),
    async submit(req,res) {
      const [name,email,message] = ['name','email','message'].map(key =>
        typeof req.body?.[key] === 'string' ? req.body[key].trim() : '');
      if (!name || name.length>100 || !message || message.length>5000 ||
          email.length>254 || !/^[a-z0-9._%+'-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)) {
        return res.status(400).json({error:'Enter your name, a valid email and a message of up to 5,000 characters.'});
      }
      const result = await query(`INSERT INTO messages(name,email,message,created_at,next_attempt)
        VALUES (?,?,?,UTC_TIMESTAMP(),UTC_TIMESTAMP())`,[name,email,message]);
      res.status(201).json({id:result.insertId});
      deliver();
    },
    async inbox(req,res) {
      const rows = await query('SELECT id,name,email,message,created_at,sent_at,attempts FROM messages ORDER BY id DESC');
      res.json({configured:Boolean(mailer && destination),rows});
    }
  };
};
