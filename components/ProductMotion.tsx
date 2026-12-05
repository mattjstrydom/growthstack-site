'use client';

import { useEffect } from 'react';

export default function ProductMotion() {
  useEffect(() => {
    const sync = () => {
      document.documentElement.classList.toggle('board-paused', document.hidden);
    };
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => document.removeEventListener('visibilitychange', sync);
  }, []);
  return null;
}
