'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Logo({
  href = '/',
  inverted = false,
  animated = false,
}: {
  href?: string;
  inverted?: boolean;
  animated?: boolean;
}) {
  const [animateBars, setAnimateBars] = useState(false);

  useEffect(() => {
    if (!animated) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    try {
      if (sessionStorage.getItem('gs-logo-animated')) return;
      sessionStorage.setItem('gs-logo-animated', '1');
    } catch {
      // sessionStorage can be unavailable; still animate once this load
    }
    setAnimateBars(true);
  }, [animated]);

  return (
    <Link
      href={href}
      className={`flex items-center gap-[10px] font-bold shrink-0 ${inverted ? 'text-paper' : 'text-ink'}`}
      style={{ fontSize: '1.1rem' }}
    >
      <span className="flex items-end gap-[3px]" aria-hidden="true">
        <span
          className={`nav-bar rounded-sm bg-signal ${animateBars ? 'is-animating' : ''}`}
          style={{ width: '4px', height: '8px', display: 'block' }}
        />
        <span
          className={`nav-bar rounded-sm bg-signal ${animateBars ? 'is-animating' : ''}`}
          style={{ width: '4px', height: '13px', display: 'block' }}
        />
        <span
          className={`nav-bar rounded-sm bg-signal ${animateBars ? 'is-animating' : ''}`}
          style={{ width: '4px', height: '18px', display: 'block' }}
        />
      </span>
      GrowthStack
    </Link>
  );
}
