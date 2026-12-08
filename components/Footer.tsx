import Link from 'next/link';
import { contact, profile } from '@/data/profile';
import Icon from './Icon';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p>&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <div className="socials">
          <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a>
          <a className="icon-btn" href={profile.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Icon name="facebook" /></a>
          <a className="icon-btn" href={`mailto:${contact.email}`} aria-label="Email"><Icon name="mail" /></a>
        </div>
        <Link className="icon-btn" href="/#home" aria-label="Back to top"><Icon name="arrowup" /></Link>
      </div>
    </footer>
  );
}
