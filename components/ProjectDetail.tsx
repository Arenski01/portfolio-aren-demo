'use client';

import Link from 'next/link';
import { motion, type Variants } from 'framer-motion';
import type { Project } from '@/data/profile';
import Icon from './Icon';
import { GithubIcon } from './Icons';
import ProjectImage from './ProjectImage';

const stack: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } } };
const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function ProjectDetail({ project }: { project: Project }) {
  return (
    <section className="pdetail">
      <motion.div className="pdetail__inner" variants={stack} initial="hidden" animate="show">
        <motion.div variants={rise}>
          <Link href="/#projects" className="pdetail__back">
            <Icon name="arrowleft" width={20} height={20} /> Back to Projects
          </Link>
        </motion.div>
        <motion.p variants={rise} className="eyebrow">{project.category}</motion.p>
        <motion.h1 variants={rise} className="pdetail__title">{project.title}</motion.h1>
        <motion.p variants={rise} className="pdetail__desc">{project.description}</motion.p>
        <motion.div variants={rise} className="pdetail__actions">
          <a href={project.repo} target="_blank" rel="noreferrer" className="btn"><GithubIcon /> View Code</a>
        </motion.div>
        <motion.div variants={rise} className="pdetail__media">
          <ProjectImage src={project.image} alt={`${project.title} screenshot`} />
        </motion.div>
        {project.gallery?.length ? (
          <motion.div variants={rise} className="pdetail__gallery">
            {project.gallery.map((src) => (
              <div key={src} className="pdetail__shot">
                <ProjectImage src={src} alt={`${project.title} screenshot`} />
              </div>
            ))}
          </motion.div>
        ) : null}
      </motion.div>
    </section>
  );
}
