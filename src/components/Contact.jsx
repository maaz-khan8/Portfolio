import React, { useState } from 'react';

const EMAIL = 'khan.maaz8@outlook.com';
const EMPTY = { name: '', email: '', message: '' };

const Contact = () => {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('https://formspree.io/f/xwpbyplw', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...form, _subject: `Portfolio Contact from ${form.name}` }),
      });
      if (!res.ok) throw new Error();
      setForm(EMPTY);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="wrap contact-grid">
        <div>
          <span className="kicker">Contact</span>
          <h2>Let’s talk.</h2>
          <p>Questions about payments, integrations, data or AI work are all welcome.</p>
          <a className="email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <div className="actions">
            <a className="btn" href="https://github.com/maaz-khan8" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a className="btn" href="https://www.linkedin.com/in/maaz-khan-5b9b12240/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </div>
        </div>

        <form onSubmit={submit}>
          <label>Name<input name="name" value={form.name} onChange={change} required /></label>
          <label>Email<input type="email" name="email" value={form.email} onChange={change} required /></label>
          <label>Message<textarea name="message" rows={4} value={form.message} onChange={change} required /></label>
          <button className="btn solid" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p role="status">
            {status === 'sent' && 'Message sent. I’ll get back to you soon.'}
            {status === 'error' && `Couldn’t send. Please email ${EMAIL}.`}
          </p>
        </form>
      </div>
      <p className="wrap footer">© {new Date().getFullYear()} Maaz Khan</p>
    </section>
  );
};

export default Contact;
