import React,{useState,useEffect} from 'react';
import {Link} from 'react-router-dom';
import {api} from '../api';

import Inbox from './Inbox';
const stages=['Placed','Preparing','Ready','Completed'];
function duration(start,end){
  const seconds=Math.max(0,Math.floor((new Date(end)-new Date(start))/1000));
  return Math.floor(seconds/60)+'m '+seconds%60+'s';
}
function MenuForm(){
  const [message,setMessage]=useState('');
  const [busy,setBusy]=useState(false);
  async function save(e){
    e.preventDefault();
    const form=e.currentTarget;
    const food=Object.fromEntries(new FormData(form));
    setBusy(true);
    try{
      await api('foods',{...food,price:Number(food.price)});
      form.reset();
      setMessage(food.name+' added to the menu.');
    }catch(error){setMessage(error.message);}
    finally{setBusy(false);}
  }
  return <aside className="panel"><h2>Add menu item</h2>
    <form className="fields" onSubmit={save}>
      <label>Item name<input required name="name" maxLength={100}/></label>
      <label>Category<input required name="category" maxLength={50} placeholder="Burgers"/></label>
      <label>Price ($)<input required name="price" type="number" min="0.01" max="9999" step="0.01"/></label>
      <label>Image URL<input required type="url" name="image" placeholder="https://…" maxLength={1500}/></label>
      <button disabled={busy} className="btn">Add to menu</button>
      <span role="status">{message}</span><Link to="/menu">View menu →</Link>
    </form></aside>;
}
export default function Admin(){
  const [orders,setOrders]=useState(null);
  const [error,setError]=useState('');
  const [now,setNow]=useState(Date.now());
  const [busy,setBusy]=useState(false);
  const [refresh,setRefresh]=useState(0);
  useEffect(()=>{
    let active=true;
    async function load(){
      try{const rows=await api('orders'); if(active)setOrders(rows);}
      catch(e){if(active)setError(e.message);}
    }
    load();
    const timer=setInterval(load,5000);
    const clock=setInterval(()=>setNow(Date.now()),1000);
    return ()=>{active=false;clearInterval(timer);clearInterval(clock);};
  },[refresh]);
  async function advance(id,stage){
    setBusy(true);setError('');
    try{await api('orders/'+id,{stage},'PATCH');}
    catch(e){setError(e.message);}
    finally{setRefresh(v=>v+1);setBusy(false);}
  }
  return <main className="section"><p className="eyebrow">ADMIN</p><h1>Order tracking</h1><p><a className="btn small" href="#messages">Contact messages</a></p>
    <div className="dashboard"><div>
      {error && <p role="alert">{error}</p>}
      {!orders&&!error&&'Loading orders…'}
      {orders?.length===0 && <p>No orders yet.</p>}
      {orders?.map(o=>{
        const index=stages.filter(s=>o[s.toLowerCase()]).length-1;
        return <article className="panel" key={o.id}>
          <p className="eyebrow">#{o.id} · {stages[index]} · {duration(o.placed,o.completed||now)} total</p>
          <h3>{o.email}</h3>
          {o.items.map(item=><p key={item.id}>{item.quantity} × {item.name}</p>)}
          <strong>${(o.total/100).toFixed(2)}</strong>
          <ol className="timeline">{stages.map(s=>{
            const time=o[s.toLowerCase()];
            return <li key={s} className={time?'done':''}><b>{s}</b><br/>{time?new Date(time).toLocaleString():'—'}</li>;
          })}</ol>
          {!o.completed && <button className="btn small" disabled={busy} onClick={()=>advance(o.id,stages[index+1])}>{['Start preparing','Mark ready','Complete order'][index]}</button>}
        </article>;
      })}
    </div><MenuForm/></div><Inbox/></main>;
}
