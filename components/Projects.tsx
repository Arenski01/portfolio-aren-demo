'use client';

import Link from 'next/link';
import { motion, type Variants } from 'framer-motion';
import { projects, projectsIntro } from '@/data/profile';
import ProjectImage from './ProjectImage';

const fade: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};
const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const reveal = { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.1 } } as const;

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <motion.header className="section-head" variants={fade} {...reveal}>
        <p className="eyebrow">Selected work</p>
        <h2>Projects</h2>
        <p className="section-sub">{projectsIntro}</p>
      </motion.header>

      <motion.div className="proj-grid" variants={list} {...reveal}>
        {projects.map((p) => (
          <motion.article key={p.slug} className="card proj" variants={fade} whileHover={{ y: -6 }}>
            <Link href={`/projects/${p.slug}`} className="proj__link">
              <div className="proj__media">
                <span className="proj__tag">{p.category}</span>
                <ProjectImage src={p.image} alt={`${p.title} preview`} />
              </div>
              <div className="proj__body">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="tags">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
              </div>
            </Link>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
