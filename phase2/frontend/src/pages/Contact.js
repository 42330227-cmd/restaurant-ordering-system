import React, { useState } from 'react';
import { api } from '../api';

export default function Contact() {
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState('');
  const [receipt,setReceipt] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (busy) return;
    setBusy(true);
    setError('');
    setReceipt(null);
    try {
      const result = await api('messages',Object.fromEntries(new FormData(form)));
      setReceipt(result.id);
      form.reset();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return <main className="section contact">
    <p className="eyebrow">SAY HELLO</p>
    <h1>Contact Us</h1>
    <p>Have a question about your order? Send a message to the Urban Bites team.</p>
    <form onSubmit={handleSubmit} onChange={()=>setReceipt(null)}>
      <label htmlFor="contact-name">Name</label>
      <input id="contact-name" name="name" maxLength={100} required disabled={busy} placeholder="Your name"/>
      <label htmlFor="contact-email">Email</label>
      <input id="contact-email" name="email" type="email" maxLength={254} required disabled={busy} placeholder="Your email"/>
      <label htmlFor="contact-message">Message</label>
      <textarea id="contact-message" name="message" rows="5" maxLength={5000} required disabled={busy} placeholder="Write your message"/>
      <button disabled={busy} className="btn" type="submit">{busy?'Sending…':'Send Message'}</button>
    </form>
    {error && <p role="alert">{error}</p>}
    {receipt && <p className="success" role="status">Thank you! Our team received your message (#{receipt}).</p>}
  </main>;
}
