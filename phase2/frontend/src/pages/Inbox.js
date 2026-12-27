import React,{useEffect,useState} from 'react';
import {api} from '../api';

export default function Inbox(){
  const [data,setData]=useState(null);
  const [error,setError]=useState('');
  useEffect(()=>{
    let active=true;
    async function load(){
      try{
        const result=await api('messages');
        if(active){setData(result);setError('');}
      }catch(e){if(active)setError(e.message);}
    }
    load();
    const timer=setInterval(load,5000);
    return ()=>{active=false;clearInterval(timer);};
  },[]);
  return <section id="messages">
    <h2>Contact messages</h2>
    {error && <p role="alert">{error}</p>}
    {data && !data.configured && <p>Email forwarding is waiting for SMTP setup. Messages are saved here.</p>}
    {data?.rows.length===0 && <p>No messages yet.</p>}
    {data?.rows.map(m=><article className="panel" key={m.id}>
      <p className="eyebrow">#{m.id} · {new Date(m.created_at).toLocaleString()}</p>
      <h3>{m.name}</h3>
      <a href={'mailto:'+m.email}>{m.email}</a>
      <p style={{whiteSpace:'pre-wrap'}}>{m.message}</p>
      <small>{m.sent_at?'Email accepted by mail server':m.attempts?'Email pending retry':'Email queued'}</small>
    </article>)}
  </section>;
}
