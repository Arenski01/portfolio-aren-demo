'use client';

import { motion, type Variants } from 'framer-motion';
import { profile } from '@/data/profile';
import { ArrowDownIcon, DownloadIcon, GithubIcon, FacebookIcon, MailIcon } from './Icons';
import LanyardSlot from './LanyardSlot';

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};
const press = { whileHover: { y: -3 }, whileTap: { scale: 0.97 } };

export default function Hero() {
  return (
    <section id="home" className="hero">
      <motion.div className="hero__content" variants={container} initial="hidden" animate="show">
        <motion.p variants={item} className="hero__eyebrow">Welcome to my portfolio</motion.p>

        <motion.h1 variants={item} className="hero__title">
          Hi, I&apos;m <span className="gradient">{profile.name}</span>
        </motion.h1>

        <motion.h2 variants={item} className="hero__role">{profile.role}</motion.h2>
        <motion.p variants={item} className="hero__bio">{profile.bio}</motion.p>

        <motion.div variants={item} className="hero__actions">
          <motion.a href={profile.cvUrl} download className="btn btn--primary" {...press}>
            <DownloadIcon /> Download CV
          </motion.a>
          <motion.a href={profile.github} target="_blank" rel="noreferrer" className="btn" {...press}>
            <GithubIcon /> GitHub
          </motion.a>
          <motion.a href={profile.facebook} target="_blank" rel="noreferrer" className="btn" {...press}>
            <FacebookIcon /> Facebook
          </motion.a>
          <motion.a href="#contact" className="btn" {...press}>
            <MailIcon /> Contact Me
          </motion.a>
        </motion.div>
      </motion.div>

      <LanyardSlot />

      <motion.a
        href="#about"
        className="hero__scroll"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.2 }, y: { delay: 1.2, duration: 1.6, repeat: Infinity, ease: 'easeInOut' } }}
      >
        <ArrowDownIcon />
      </motion.a>
    </section>
  );
}
