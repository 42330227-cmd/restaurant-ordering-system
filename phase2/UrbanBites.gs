function setupUrbanBites() {
  queueRequest_({action:'check'});
  MailApp.getRemainingDailyQuota();
  if (!ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'sendUrbanBites')) {
    ScriptApp.newTrigger('sendUrbanBites').timeBased().everyMinutes(5).create();
  }
  sendUrbanBites();
}

function queueRequest_(data) {
  const key = PropertiesService.getScriptProperties().getProperty('WELCOME_QUEUE_KEY');
  if (!key) throw Error('Add WELCOME_QUEUE_KEY under Project Settings > Script properties.');
  const response = UrlFetchApp.fetch('https://api-production-d9c49547.up.railway.app/internal/welcome', {
    method:'post', contentType:'application/json', payload:JSON.stringify(data),
    headers:{Authorization:'Bearer ' + key.trim()}, followRedirects:false, muteHttpExceptions:true
  });
  if (response.getResponseCode() !== 200) throw Error('Urban Bites API returned ' + response.getResponseCode());
  return JSON.parse(response.getContentText());
}

function sendUrbanBites() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return;
  try {
    const props = PropertiesService.getScriptProperties();
    const ack = id => {
      queueRequest_({action:'ack',id:Number(id)});
      props.deleteProperty('sentId');
    };
    const pending = props.getProperty('sentId');
    if (pending) ack(pending);
    const limit = Math.min(10, MailApp.getRemainingDailyQuota());
    for (let i=0; i<limit; i++) {
      const job = queueRequest_({action:'claim'}).job;
      if (!job) break;
      if (!/^[^@,;<>\s]+@[^@,;<>\s]+$/.test(job.recipient)) throw Error('Invalid recipient');
      MailApp.sendEmail({to:job.recipient, subject:job.subject, body:job.text, htmlBody:job.html, name:'Urban Bites'});
      props.setProperty('sentId',String(job.id));
      ack(job.id);
      console.log('Sent Urban Bites greeting #' + job.id);
    }
  } finally { lock.releaseLock(); }
}
