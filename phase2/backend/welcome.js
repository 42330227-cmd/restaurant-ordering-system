const schema = `CREATE TABLE IF NOT EXISTS welcome_emails (
  id INT AUTO_INCREMENT PRIMARY KEY,
  recipient VARCHAR(254) NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  returning_user BOOLEAN NOT NULL,
  next_attempt DATETIME NOT NULL,
  INDEX due (next_attempt)
) ENGINE=InnoDB`;

function welcomeMessage(row) {
  const title = row.returning_user ? 'Welcome back' : 'Welcome to Urban Bites';
  const greeting = title + (row.first_name ? ', ' + row.first_name : '') + '!';
  const safe = greeting.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const intro = row.returning_user
    ? 'Good to see you again. Going for your usual or trying something new today?'
    : 'We’re glad you’re here. Your Urban Bites account is ready for your first pickup order.';
  const steps = 'Choose your favorites from the menu, review your cart and place your pickup order. Keep your order number handy when you arrive.';
  const footer = 'You received this email because you signed in to Urban Bites with Google.';
  return {
    to: {address:row.recipient, name:''},
    subject: row.returning_user ? 'Welcome back to Urban Bites!' : 'Welcome to Urban Bites!',
    text: [greeting,intro,steps,'See you soon,\nThe Urban Bites team',footer].join('\n\n'),
    html: `<!doctype html><html lang="en"><body style="margin:0;background:#fff5e9;font:16px Arial,sans-serif;color:#252724">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center" style="padding:32px 12px">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:white;border-radius:20px;text-align:left">
        <tr><td style="padding:26px 30px;background:#191b1b;border-radius:20px 20px 0 0;color:white;font-size:24px;font-weight:bold">URBAN<span style="color:#ffb24c">BITES</span></td></tr>
        <tr><td style="padding:32px 30px;line-height:1.6;border-top:5px solid #e75b36">
          <h1 style="margin:0;font-size:30px;line-height:1.2;overflow-wrap:anywhere">${safe}</h1>
          <p>${intro}</p>
          <div style="padding:20px;background:#fff4e4;border-radius:12px">
            <strong style="color:#973716">Ordering for pickup</strong><br>${steps}
          </div>
          <p style="margin:24px 0 0">See you soon,<br><strong>The Urban Bites team</strong></p>
        </td></tr>
        <tr><td style="padding:18px 30px;border-top:1px solid #eee;color:#636363;font-size:13px;line-height:1.5">${footer}</td></tr>
      </table></td></tr></table></body></html>`
  };
}

function welcomeQueue(query,mailer,sender) {
  let running=false;
  async function deliver() {
    if (!mailer || running) return;
    running=true;
    try {
      const rows=await query('SELECT * FROM welcome_emails WHERE next_attempt<=UTC_TIMESTAMP() ORDER BY id LIMIT 10');
      for(const row of rows){
        const claim=await query('UPDATE welcome_emails SET next_attempt=UTC_TIMESTAMP()+INTERVAL 5 MINUTE WHERE id=? AND next_attempt<=UTC_TIMESTAMP()',[row.id]);
        if(!claim.affectedRows) continue;
        try {
          await mailer.sendMail({from:{name:'Urban Bites',address:sender},...welcomeMessage(row)});
          await query('DELETE FROM welcome_emails WHERE id=?',[row.id]);
        } catch(err){ console.warn('Welcome email pending',row.id,err.code); }
      }
    } catch(err){ console.error('Welcome queue error',err.code); }
    finally { running=false; }
  }
  return {
    async setup(){
      await query(schema);
      if(mailer){
        setInterval(deliver,30000).unref();
        deliver();
      }
    },
    async enqueue(profile,returning){
      const name=String(profile.given_name || '').trim().slice(0,100);
      await query('INSERT INTO welcome_emails(recipient,first_name,returning_user,next_attempt) VALUES (?,?,?,UTC_TIMESTAMP())',
        [profile.email,name,returning]);
      deliver();
    }
  };
}
module.exports={schema,welcomeMessage,welcomeQueue};
