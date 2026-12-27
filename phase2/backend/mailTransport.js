const nodemailer = require('nodemailer');

module.exports = function mailTransport(env) {
  if (env.RESEND_API_KEY) {
    if (!env.MAIL_FROM) throw Error('Set MAIL_FROM to a verified sending address');
    return {
      async sendMail({to, replyTo, subject, text, html}) {
        const response = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: 'Bearer ' + env.RESEND_API_KEY,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            from: 'Urban Bites <' + env.MAIL_FROM + '>',
            to: [typeof to === 'string' ? to : to.address],
            reply_to: replyTo?.address, subject, text, html
          }),
          signal: AbortSignal.timeout(15000)
        });
        if (!response.ok) throw Object.assign(Error('Mail rejected'), {code: response.status});
      }
    };
  }
  if (!env.SMTP_USER || !env.SMTP_PASS) return null;
  const port = Number(env.SMTP_PORT || 465);
  return nodemailer.createTransport({
    host: env.SMTP_HOST || 'smtp.gmail.com',
    port, secure: port === 465, requireTLS: true,
    auth: {user: env.SMTP_USER, pass: env.SMTP_PASS},
    connectionTimeout: 15000, greetingTimeout: 15000, socketTimeout: 30000
  });
};
