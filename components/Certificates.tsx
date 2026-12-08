'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { certificates, certificatesIntro, type Certificate } from '@/data/profile';
import Icon from './Icon';

const fade: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};
const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const reveal = { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.1 } } as const;

export default function Certificates() {
  const [selected, setSelected] = useState<Certificate | null>(null);

  // Close on Esc and lock page scroll while the modal is open
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSelected(null);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  return (
    <>
      <section id="certificates" className="certs">
        <motion.header className="section-head" variants={fade} {...reveal}>
          <p className="eyebrow">Proof of learning</p>
          <h2>Certificates</h2>
          <p className="section-sub">{certificatesIntro}</p>
        </motion.header>

        <motion.div className="cert-grid" variants={list} {...reveal}>
          {certificates.map((c) => (
            <motion.button
              key={c.id}
              type="button"
              className="card cert"
              variants={fade}
              whileHover={{ y: -6 }}
              aria-haspopup="dialog"
              onClick={() => setSelected(c)}
            >
              <div className="cert__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.image} alt={`${c.title} certificate`} loading="lazy" />
              </div>
              <div className="cert__body">
                <p className="cert__year"><Icon name="award" /> {c.year}</p>
                <h3>{c.title}</h3>
                <p className="cert__issuer">{c.issuer}</p>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="modal__panel"
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
            >
              <button type="button" className="modal__close" aria-label="Close" onClick={() => setSelected(null)}>
                <Icon name="close" />
              </button>
              <div className="modal__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={selected.image} alt={`${selected.title} certificate`} />
              </div>
              <div className="modal__body">
                <p className="modal__year"><Icon name="award" /> {selected.year}</p>
                <h3>{selected.title}</h3>
                <p className="cert__issuer">{selected.issuer}</p>
                <p className="modal__desc">{selected.description}</p>
                <div className="tags">{selected.skills.map((s) => <span key={s}>{s}</span>)}</div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
