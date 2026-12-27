require('dotenv').config({quiet:true});
const express = require('express');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const crypto = require('node:crypto');
const {OAuth2Client} = require('google-auth-library');
const {rateLimit} = require('express-rate-limit');
const app = express();
const env = process.env;
const google = new OAuth2Client();
const production = env.NODE_ENV === 'production';
const config = {
  host:env.MYSQLHOST || env.DB_HOST || '127.0.0.1',
  port:Number(env.MYSQLPORT || env.DB_PORT || 3306),
  user:env.MYSQLUSER || env.DB_USER || 'root',
  password:env.MYSQLPASSWORD || env.DB_PASSWORD || '',
  timezone:'Z'
};
const database = env.MYSQLDATABASE || env.DB_NAME || 'urban_bites';
const db = mysql.createPool({...config,database});
const query = async (sql,args=[]) => (await db.execute(sql,args))[0];
const contact = require('./contact')(query,env);
const stages = ['Placed','Preparing','Ready','Completed'];
const clean = value => typeof value === 'string' ? value.trim() : '';
const validEmail = email => email.length<=254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const validPassword = p => typeof p==='string' && p.length>=8 && Buffer.byteLength(p)<=72;
const adminEmail = clean(env.ADMIN_EMAIL).toLowerCase();

async function setup(){
  if(!/^\w+$/.test(database)) throw Error('Invalid database name');
  if(!production && !env.MYSQLDATABASE){
    const connection = await mysql.createConnection(config);
    try { await connection.query('CREATE DATABASE IF NOT EXISTS '+mysql.escapeId(database)+' CHARACTER SET utf8mb4'); }
    finally { await connection.end(); }
  }
  await query(`CREATE TABLE IF NOT EXISTS users(
    id INT AUTO_INCREMENT PRIMARY KEY,email VARCHAR(254) UNIQUE NOT NULL,
    password_hash VARCHAR(100), google_id VARCHAR(255) UNIQUE, role VARCHAR(12) DEFAULT 'customer')`);
  await query(`CREATE TABLE IF NOT EXISTS sessions(
    token CHAR(64) PRIMARY KEY,user_id INT, expires DATETIME,
    FOREIGN KEY(user_id) REFERENCES users(id))`);
  await query(`CREATE TABLE IF NOT EXISTS foods(
    id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(100),category VARCHAR(50),price INT,image VARCHAR(1500))`);
  await query(`CREATE TABLE IF NOT EXISTS orders(
    id INT AUTO_INCREMENT PRIMARY KEY,user_id INT,items JSON,total INT,
    placed DATETIME(3), preparing DATETIME(3),ready DATETIME(3),completed DATETIME(3),
    FOREIGN KEY(user_id) REFERENCES users(id))`);
  if(!(await query('SELECT id FROM foods LIMIT 1')).length){
    const foods = require('./seed.json');
    await db.query('INSERT INTO foods(name,category,price,image) VALUES ?', [foods.map(f=>[f.name,f.category,f.price*100,f.image])]);
  }
  await contact.setup();
  if(adminEmail){
    const [existing] = await query('SELECT role FROM users WHERE email=?',[adminEmail]);
    if(existing && existing.role!=='admin') throw Error('Choose an unused admin email');
    if(!existing){
      if(!validEmail(adminEmail)||!validPassword(env.ADMIN_PASSWORD)) throw Error('Check admin email and password');
      await query("INSERT INTO users(email,password_hash,role) VALUES (?,?,'admin')",[adminEmail,await bcrypt.hash(env.ADMIN_PASSWORD,12)]);
    }
  }
}
const route = fn => (req,res,next)=>Promise.resolve(fn(req,res,next)).catch(next);
function check(condition,message,status=400){
  if(!condition) throw Object.assign(Error(message),{publicStatus:status});
}
if (env.RAILWAY_ENVIRONMENT_ID) app.set('trust proxy', 1);
app.get('/health',route(async(req,res)=>{
  await query('SELECT 1');
  res.json({ok:true});
}));
app.use(express.json(),require('cookie-parser')());
const digest = token => crypto.createHash('sha256').update(token).digest('hex');
require('./welcomeWorker')(app,query,env.WELCOME_QUEUE_KEY,route);
app.use('/api', route(async(req,res,next)=>{
  res.set('Cache-Control','no-store');
  if(req.method!=='GET') check(req.is('application/json'),'JSON required',415);
  req.token=digest(String(req.cookies.session || ''));
  [req.user]=await query('SELECT id,email,role FROM sessions JOIN users ON user_id=id WHERE token=? AND expires>UTC_TIMESTAMP()',[req.token]);
  next();
}));
app.get('/api/session',(req,res)=>res.json({user:req.user||null,clientId:env.GOOGLE_CLIENT_ID||''}));
async function login(req,res,user){
  const token=crypto.randomBytes(32).toString('hex');
  await query('DELETE FROM sessions WHERE expires<=UTC_TIMESTAMP() OR token=?',[req.token]);
  await query('INSERT INTO sessions VALUES (?,?,UTC_TIMESTAMP()+INTERVAL 1 DAY)',[digest(token),user.id]);
  res.cookie('session',token,{httpOnly:true,sameSite:'lax',secure:production,maxAge:86400000});
  res.json({email:user.email,role:user.role,id:user.id});
}
app.post('/api/auth/:mode',rateLimit({windowMs:600000,limit:40}),route(async(req,res)=>{
  const mode=req.params.mode;
  if(mode==='google'){
    check(env.GOOGLE_CLIENT_ID,'Google login is not configured',503);
    let profile;
    try {
      const ticket=await google.verifyIdToken({idToken:req.body.credential,audience:env.GOOGLE_CLIENT_ID});
      profile=ticket.getPayload();
    } catch {check(false,'Google sign-in failed',401);}
    check(profile.email_verified && profile.email && profile.sub,'Verified Google email required',401);
    let [user]=await query('SELECT * FROM users WHERE google_id=?',[profile.sub]);
    const returning = Boolean(user);
    if(!user){
      const email=profile.email.toLowerCase();
      check(email!==adminEmail && !(await query('SELECT id FROM users WHERE email=?',[email])).length,'Use your existing email and password',409);
      const result=await query('INSERT INTO users(email,google_id) VALUES (?,?)',[email,profile.sub]);
      user={email,id:result.insertId,role:'customer'};
    }
    await login(req,res,user);
    contact.welcome.enqueue(profile,returning).catch(err=>console.error('Welcome email queue failed',err.code));
    return;
  }
  const email=clean(req.body.email).toLowerCase(), password=req.body.password;
  check(validEmail(email)&&validPassword(password),'Enter a valid email and a password of at least 8 characters (maximum 72 bytes).');
  if(mode==='signup'){
    check(email!==adminEmail,'Email already registered',409);
    const result=await query('INSERT INTO users(email,password_hash) VALUES (?,?)',[email,await bcrypt.hash(password,12)]);
    return login(req,res,{email,id:result.insertId,role:'customer'});
  }
  check(mode==='login','Unknown login method');
  const [user]=await query('SELECT * FROM users WHERE email=?',[email]);
  check(user?.password_hash && await bcrypt.compare(password,user.password_hash),'Incorrect email or password',401);
  await login(req,res,user);
}));
app.post('/api/logout',route(async(req,res)=>{
  await query('DELETE FROM sessions WHERE token=?',[req.token]);
  res.clearCookie('session').json({});
}));
app.get('/api/foods',route(async(req,res)=>{
  const foods=await query('SELECT * FROM foods ORDER BY id');
  res.json(foods.map(f=>({...f,price:f.price/100})));
}));
app.post('/api/messages',contact.limit,route(contact.submit));
app.use('/api', (req,res,next)=>req.user ? next() : res.status(401).json({error:'Please sign in again'}));
app.post('/api/orders',route(async(req,res)=>{
  const cart=req.body.items;
  check(req.user.role==='customer' && Array.isArray(cart) && cart.length && cart.length<=100,'Invalid order');
  const foods=await query('SELECT id,name,price FROM foods');
  let total=0;
  const items=cart.map(item=>{
    const food=foods.find(f=>f.id===item?.id);
    check(food && Number.isInteger(item.quantity) && item.quantity>0 && item.quantity<=99,'Check menu items and quantities (1–99)');
    total+=food.price*item.quantity;
    return {...food,quantity:item.quantity};
  });
  check(total<=2147483647 && total===req.body.total,'Check your total and reload the menu');
  const result=await query('INSERT INTO orders(user_id,items,total,placed) VALUES (?,?,?,UTC_TIMESTAMP(3))',[req.user.id,JSON.stringify(items),total]);
  res.json({id:result.insertId});
}));
app.use('/api',(req,res,next)=>req.user.role==='admin'?next():res.status(403).json({error:'Admin access required'}));
app.post('/api/foods',route(async(req,res)=>{
  const {price}=req.body;
  const [name,category,image]=['name','category','image'].map(k=>clean(req.body[k]));
  check(name && name.length<=100 && category && category.length<=50 && category!=='All','Enter a name and category');
  check(URL.canParse(image) && /^https?:\/\//i.test(image) && image.length<=1500,'Enter an HTTP or HTTPS image URL');
  check(typeof price==='number' && price>0 && price<=9999 && +price.toFixed(2)===price,'Invalid price');
  const result=await query('INSERT INTO foods(name,category,price,image) VALUES (?,?,?,?)',[name,category,Math.round(price*100),image]);
  res.json({id:result.insertId});
}));
app.get('/api/messages',route(contact.inbox));
app.get('/api/orders',route(async(req,res)=>{
  const rows=await query('SELECT orders.*,email FROM orders JOIN users ON users.id=user_id ORDER BY completed IS NULL DESC,orders.id DESC');
  res.json(rows.map(row=>({...row,items:typeof row.items==='string'?JSON.parse(row.items):row.items})));
}));
app.patch('/api/orders/:id',route(async(req,res)=>{
  const index=stages.indexOf(req.body.stage);
  check(index>0 && /^\d+$/.test(req.params.id),'Invalid update');
  const field=stages[index].toLowerCase(), previous=stages[index-1].toLowerCase();
  const result=await query(`UPDATE orders SET ${field}=UTC_TIMESTAMP(3) WHERE id=? AND ${previous} IS NOT NULL AND ${field} IS NULL`,[req.params.id]);
  check(result.affectedRows,'Order changed. Refresh and try again.',409);
  res.json({});
}));
app.use((err,req,res,next)=>{
  if(err.code==='ER_DUP_ENTRY') return res.status(409).json({error:'Email already registered'});
  if(!err.publicStatus) console.error(err.code || err.message);
  res.status(err.publicStatus||500).json({error:err.publicStatus?err.message:'Request failed. Try again.'});
});
const port = Number(env.PORT || 5000);
const host = production || env.RAILWAY_ENVIRONMENT_ID ? '0.0.0.0' : '127.0.0.1';
setup().then(()=>app.listen(port,host,()=>console.log('API listening on '+port)))
  .catch(err=>{console.error(err.code || err.message);process.exit(1);});
