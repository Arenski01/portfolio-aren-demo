'use client';

import { useState, type FormEvent } from 'react';
import { motion, type Variants } from 'framer-motion';
import { contact, contactIntro, profile } from '@/data/profile';
import Icon from './Icon';

const fade: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};
const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const reveal = { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.15 } } as const;

const items = [
  { label: 'Email', value: contact.email, href: `mailto:${contact.email}`, icon: 'mail' },
  { label: 'GitHub', value: contact.githubHandle, href: profile.github, icon: 'github' },
  { label: 'Facebook', value: contact.facebookName, href: profile.facebook, icon: 'facebook' },
] as const;

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    setMessage('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
      form.reset();
      setStatus('sent');
      setMessage('Thanks! Your message has been sent.');
    } catch (err) {
      setStatus('error');
      setMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  }

  return (
    <section id="contact" className="contact">
      <motion.header className="section-head" variants={fade} {...reveal}>
        <p className="eyebrow">Let&rsquo;s connect</p>
        <h2>Contact Me</h2>
        <p className="section-sub">{contactIntro}</p>
      </motion.header>

      <div className="contact__grid">
        <motion.div className="contact__list" variants={list} {...reveal}>
          {items.map((i) => (
            <motion.a
              key={i.label}
              href={i.href}
              target={i.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="card contact-card"
              variants={fade}
              whileHover={{ y: -4 }}
            >
              <span className="edu__icon edu__icon--purple"><Icon name={i.icon} /></span>
              <div>
                <small>{i.label}</small>
                <strong>{i.value}</strong>
              </div>
            </motion.a>
          ))}
        </motion.div>

        <motion.form className="card contact-form" variants={fade} {...reveal} onSubmit={onSubmit}>
          <div className="contact-form__row">
            <div className="field">
              <label htmlFor="c-name">Name</label>
              <input id="c-name" name="name" placeholder="Your full name" autoComplete="name" required maxLength={100} />
            </div>
            <div className="field">
              <label htmlFor="c-email">Email</label>
              <input id="c-email" name="email" type="email" placeholder="email@example.com" autoComplete="email" required />
            </div>
          </div>
          <div className="field">
            <label htmlFor="c-message">Message</label>
            <textarea id="c-message" name="message" placeholder="Tell me about your project or message..." required minLength={5} maxLength={5000} />
          </div>
          <motion.button type="submit" className="btn btn--primary" disabled={status === 'sending'} whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
            <Icon name="send" /> {status === 'sending' ? 'Sending...' : 'Send Message'}
          </motion.button>
          <p className={`form-status${status === 'sent' ? ' is-ok' : status === 'error' ? ' is-err' : ''}`} role="status">{message}</p>
        </motion.form>
      </div>
    </section>
  );
}
