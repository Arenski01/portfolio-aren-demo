'use client';

import { useState } from 'react';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { skillFilters, skills, skillsIntro } from '@/data/profile';
import Icon from './Icon';

const fade: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Skills() {
  const [filter, setFilter] = useState('All');
  const shown = filter === 'All' ? skills : skills.filter((s) => s.category === filter);

  return (
    <section id="skills" className="skills">
      <motion.header
        className="section-head"
        variants={fade}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
      >
        <p className="eyebrow">What I work with</p>
        <h2>Skills &amp; Technologies</h2>
        <p className="section-sub">{skillsIntro}</p>
      </motion.header>

      <div className="skill-filters" role="tablist" aria-label="Filter skills">
        {skillFilters.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            className={`skill-filter${filter === f ? ' is-active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {filter === f && (
              <motion.span layoutId="skill-pill" className="skill-filter__bg" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
            )}
            <span>{f}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="skill-grid">
        <AnimatePresence mode="popLayout">
          {shown.map((s) => (
            <motion.article
              key={s.name}
              layout
              className="card skill"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              whileHover={{ y: -6 }}
            >
              <span className="skill__icon"><Icon name="codexml" /></span>
              <h3>{s.name}</h3>
              <p>{s.category}</p>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
