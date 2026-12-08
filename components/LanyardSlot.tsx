'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { profile } from '@/data/profile';

/**
 * Hero ID card with your picture (/public/profile.jpg), swinging from a strap.
 * Later: replace the body with a dynamic import of the 3D lanyard:
 *   const Lanyard = dynamic(() => import('./Lanyard'), { ssr: false });
 */
export default function LanyardSlot() {
  const img = useRef<HTMLImageElement>(null);

  // Hide the picture if the file is missing (the error can fire before React hydrates)
  useEffect(() => {
    const el = img.current;
    if (el && el.complete && el.naturalWidth === 0) el.style.display = 'none';
  }, []);

  return (
    <div className="lanyard-slot" aria-hidden="true">
      <motion.div
        className="lanyard"
        style={{ transformOrigin: 'top center' }}
        initial={{ rotate: -3 }}
        animate={{ rotate: [-3, 3, -3] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="lanyard__strap" />
        <div className="lanyard__card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={img} src={profile.photo} alt="" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
          <div className="lanyard__info">
            <strong>{profile.name}</strong>
            <span>{profile.role}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
