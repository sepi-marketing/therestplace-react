import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Mail, MapPin, Phone, Send, CircleCheck } from 'lucide-react';
import { contactPage as c } from '../data/content.js';
import { contact } from '../data/site.js';
import { submitForm } from '../lib/forms.js';
import { PageHero, SectionHead, BookButton } from '../components/Bits.jsx';
import { Reveal } from '../components/Motion.jsx';

function ContactForm() {
  const f = c.form;
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');
  async function onSubmit(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    setStatus('sending'); setError('');
    try {
      const { via } = await submitForm({
        subject: `Website contact – ${d.first} ${d.last}`.trim(),
        data: { [f.first]: d.first, [f.last]: d.last, [f.email]: d.email, [f.message]: d.message },
      });
      setStatus(via === 'endpoint' ? 'sent' : 'idle');
      if (via === 'endpoint') e.target.reset();
    } catch (err) { setStatus('error'); setError(err.message); }
  }
  return (
    <form className="form" onSubmit={onSubmit}>
      <fieldset className="form__row">
        <legend className="form__legend">{f.name} <span aria-hidden="true">*</span></legend>
        <label className="field"><input name="first" autoComplete="given-name" required placeholder=" " /><span>{f.first}</span></label>
        <label className="field"><input name="last" autoComplete="family-name" required placeholder=" " /><span>{f.last}</span></label>
      </fieldset>
      <label className="field"><input type="email" name="email" autoComplete="email" required placeholder=" " /><span>{f.email} <span aria-hidden="true">*</span></span></label>
      <label className="field"><textarea name="message" rows={5} placeholder=" " /><span>{f.message}</span></label>
      <button className="btn btn--barn btn--lg" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? f.sending : f.submit} <Send size={17} />
      </button>
      <AnimatePresence>
        {status === 'sent' && <motion.p className="form__ok" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}><CircleCheck size={18} /> Thank you — we’ll be in touch soon.</motion.p>}
        {status === 'error' && <motion.p className="form__err" role="alert" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{error}</motion.p>}
      </AnimatePresence>
    </form>
  );
}

export default function Contact() {
  return (
    <>
      <PageHero title={c.title} image="2024/05/SAM_2188-1024x768-1.jpg" />
      <section className="section contact">
        <div className="container contact__grid">
          <div className="contact__info">
            <SectionHead eyebrow={c.infoEyebrow} title={c.infoTitle} />
            <Reveal className="contact__item">
              <span className="contact__ic"><MapPin size={20} /></span>
              <h2 className="contact__addr"><a href={contact.mapLink} target="_blank" rel="noopener">{contact.address}</a></h2>
            </Reveal>
            <Reveal className="contact__item" delay={0.08}>
              <span className="contact__ic"><Phone size={20} /></span>
              <ul><li><a href={contact.phoneHref}>{contact.phone}</a></li></ul>
            </Reveal>
            <Reveal className="contact__item" delay={0.16}>
              <span className="contact__ic"><Mail size={20} /></span>
              <h2 className="contact__mail"><a href={`mailto:${contact.email}`}>{contact.email}</a></h2>
            </Reveal>
            <Reveal delay={0.24}><BookButton /></Reveal>
          </div>
          <Reveal className="contact__form-card" delay={0.1}>
            <SectionHead eyebrow={c.formEyebrow} title={c.formTitle} />
            <ContactForm />
          </Reveal>
        </div>
        <div className="container">
          <Reveal className="map-card map-card--wide">
            <iframe title="Map: 1195 S Van Buren St, Shipshewana, IN 46565" src={contact.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
