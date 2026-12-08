'use client';

import { useEffect, useRef, useState } from 'react';

/** Shows the project screenshot, or a placeholder if the file is missing from /public. */
export default function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <div className="proj-img">
      {failed ? (
        <span className="proj-img__ph" aria-hidden="true"><i /><i /><i /></span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img ref={ref} src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
      )}
    </div>
  );
}
