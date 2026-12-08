'use client';

import { motion, type Variants } from 'framer-motion';
import { about, education, interests } from '@/data/profile';
import Icon from './Icon';

const fade: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};
const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const reveal = { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.25 } } as const;

export default function About() {
  return (
    <section id="about" className="about">
      <motion.header className="section-head" variants={fade} {...reveal}>
        <p className="eyebrow">Get to know me</p>
        <h2>About Me</h2>
        <p className="section-sub">{about.subtitle}</p>
      </motion.header>

      <div className="about__grid">
        <div className="about__main">
          <motion.p className="about__text" variants={fade} {...reveal}>{about.text}</motion.p>

          <motion.div className="edu-list" variants={list} {...reveal}>
            {education.map((e) => (
              <motion.article key={e.school} className="card edu" variants={fade} whileHover={{ y: -4 }}>
                <span className={`edu__icon edu__icon--${e.tone}`}><Icon name={e.icon} /></span>
                <div>
                  <h3>{e.school}</h3>
                  <p>{e.detail}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>

        <div className="about__side">
          <motion.h3 className="interests__title" variants={fade} {...reveal}>
            <Icon name="sparkles" /> Interests
          </motion.h3>
          <motion.div className="interests" variants={list} {...reveal}>
            {interests.map((i) => (
              <motion.div key={i.label} className="card interest" variants={fade} whileHover={{ y: -4 }}>
                <Icon name={i.icon} /> <span>{i.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
