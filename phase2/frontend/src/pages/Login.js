import React,{useState,useEffect,useRef} from 'react';
import {useNavigate,useLocation} from 'react-router-dom';
import {api} from '../api';

export default function Login({clientId,onLogin}){
  const [signup,setSignup]=useState(false);
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  const button=useRef(null);
  const navigate=useNavigate();
  const {state}=useLocation();
  const submit=React.useCallback(async(mode,body)=>{
    setBusy(true);
    setError('');
    try{
      const user=await api('auth/'+mode,body);
      onLogin(user);
      navigate(user.role==='admin'?'/admin':state?.cart?'/cart':'/menu',{replace:true});
    }catch(e){setError(e.message);}
    finally{setBusy(false);}
  },[navigate,onLogin,state]);
  useEffect(()=>{
    if(!clientId)return;
    const script=document.createElement('script');
    script.src='https://accounts.google.com/gsi/client';
    script.onload=()=>{
      if(!button.current)return;
      const google=window.google.accounts.id;
      google.initialize({client_id:clientId,callback:({credential})=>submit('google',{credential})});
      google.renderButton(button.current,{text:'continue_with',size:'large'});
    };
    script.onerror=()=>setError('Google sign-in could not load.');
    document.head.appendChild(script);
    return ()=>script.remove();
  },[clientId,submit]);
  return <main className="section"><section className="panel account">
    <p className="eyebrow">URBAN BITES</p><h1>{signup?'Create account':'Welcome back'}</h1>
    <form className="fields" onSubmit={e=>{e.preventDefault();submit(signup?'signup':'login',Object.fromEntries(new FormData(e.target)));}}>
      <label>Email<input name="email" type="email" autoComplete="email" required /></label>
      <label>Password<input name="password" type="password" minLength={8} placeholder="At least 8 characters" autoComplete={signup?'new-password':'current-password'} required /></label>
      {error && <p role="alert">{error}</p>}
      <button className="btn" disabled={busy}>{signup?'Sign up':'Log in'}</button>
    </form>
    <button className="switch" onClick={()=>{setSignup(!signup);setError('');}}>{signup?'Already registered? Log in':'New here? Sign up'}</button>
    {clientId?<div ref={button}/>:<small>Google sign-in is not configured.</small>}
  </section></main>;
}
