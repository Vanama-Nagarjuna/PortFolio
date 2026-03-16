import React, { useState } from 'react';
import './Contact.css';

const CONTACTS = [
  { label:'Email', value:'vanamalanagarjuna2002@gmail.com', href:'mailto:vanamalanagarjuna2002@gmail.com', icon:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg> },
  { label:'Phone', value:'+91 9177454556', href:'tel:+919177454556', icon:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.4 10.75 19.79 19.79 0 01.36 2.18 2 2 0 012.34 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.15 6.15l1.27-.78a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg> },
  { label:'LinkedIn', value:'linkedin.com/in/vanamalanagarjuna', href:'https://www.linkedin.com/in/vanamalanagarjuna/', icon:<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> },
  { label:'GitHub', value:'github.com/Vanama-Nagarjuna', href:'https://github.com/Vanama-Nagarjuna', icon:<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg> },
];

export default function Contact() {
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email needed';
    if (!form.subject.trim()) e.subject = 'Required';
    if (form.message.trim().length < 10) e.message = 'Min 10 characters';
    return e;
  };

  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors(er => ({ ...er, [e.target.name]: '' }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSending(true);
    setTimeout(() => { setSending(false); setSent(true); }, 1800);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="contact-header">
          <div className="section-tag">Contact</div>
          <h2 className="section-title">Let's <span className="grad">Connect</span></h2>
          <p className="contact-sub">Open to internships, collaborations &amp; full-time opportunities</p>
        </div>

        <div className="contact-grid">
          <div className="contact-left">
            <p className="contact-intro">
              I'm <strong>Vanamala Nagarjuna</strong> — Aspiring Software Engineer with a focus on
              Java, DSA, SQL and backend development. Whether you have a project, a role, or just
              want to connect — I'd love to hear from you!
            </p>

            <div className="contact-cards">
              {CONTACTS.map(({ label, value, href, icon }) => (
                <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="contact-card">
                  <div className="cc-icon">{icon}</div>
                  <div className="cc-body">
                    <div className="cc-label">{label}</div>
                    <div className="cc-value">{value}</div>
                  </div>
                  <svg className="cc-arrow" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </a>
              ))}
            </div>

            <div className="available-badge">
              <span className="av-dot" />
              Available for new opportunities
            </div>
          </div>

          <div className="contact-form-wrap">
            {!sent ? (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label>Name</label>
                    <input name="name" placeholder="Your Name" value={form.name} onChange={handleChange} className={errors.name ? 'err' : ''} />
                    {errors.name && <span className="field-err">{errors.name}</span>}
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input name="email" type="email" placeholder="your@email.com" value={form.email} onChange={handleChange} className={errors.email ? 'err' : ''} />
                    {errors.email && <span className="field-err">{errors.email}</span>}
                  </div>
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <input name="subject" placeholder="What's this about?" value={form.subject} onChange={handleChange} className={errors.subject ? 'err' : ''} />
                  {errors.subject && <span className="field-err">{errors.subject}</span>}
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea name="message" rows="5" placeholder="Tell me about your project or opportunity..." value={form.message} onChange={handleChange} className={errors.message ? 'err' : ''} />
                  {errors.message && <span className="field-err">{errors.message}</span>}
                </div>
                <button type="submit" className="btn-primary submit-btn" disabled={sending}>
                  {sending
                    ? <><span className="mini-spin" /><span>Sending...</span></>
                    : <><span>Send Message</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22,2 15,22 11,13 2,9"/></svg></>
                  }
                </button>
              </form>
            ) : (
              <div className="form-success">
                <div className="success-ico">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00d4ff" strokeWidth="2.5"><polyline points="20,6 9,17 4,12"/></svg>
                </div>
                <h3>Message Sent!</h3>
                <p>Thanks <strong>{form.name}</strong>! I'll get back to you at <strong>{form.email}</strong> soon.</p>
                <button className="btn-secondary" onClick={() => { setSent(false); setForm({ name:'',email:'',subject:'',message:'' }); }}>Send Another</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
