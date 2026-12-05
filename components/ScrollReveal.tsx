'use client';
import { useEffect } from 'react';

export default function ScrollReveal() {
  useEffect(() => {
    document.documentElement.classList.add('js');

    const els = document.querySelectorAll('[data-reveal], [data-stagger], [data-track]');
    if (!els.length) return;

    const reveal = (el: Element) => el.classList.add('is-visible');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(reveal);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            reveal(e.target);
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0, rootMargin: '0px 0px -8px 0px' }
    );

    const vh = window.innerHeight || 800;
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < vh + 80) reveal(el);
      else observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return null;
}
