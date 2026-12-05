'use client';

import { useEffect, useState } from 'react';
import BookDiscoveryButton from './BookDiscoveryButton';

export default function StickyDiscoveryBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>('[data-hero]') || document.querySelector('main section');
    const footerCta =
      document.querySelector<HTMLElement>('[data-footer-cta]') || document.querySelector('footer');
    if (!hero) return;

    let heroGone = false;
    let footerNear = false;

    const update = () => {
      const menuOpen = document.documentElement.classList.contains('menu-open');
      setVisible(heroGone && !footerNear && !menuOpen);
    };

    const heroObs = new IntersectionObserver(
      ([entry]) => {
        heroGone = !entry.isIntersecting;
        update();
      },
      { threshold: 0, rootMargin: '0px' }
    );
    heroObs.observe(hero);

    const footerObs = footerCta
      ? new IntersectionObserver(
          ([entry]) => {
            footerNear = entry.isIntersecting;
            update();
          },
          { threshold: 0, rootMargin: '0px 0px -20% 0px' }
        )
      : null;
    if (footerCta && footerObs) footerObs.observe(footerCta);

    const mo = new MutationObserver(update);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => {
      heroObs.disconnect();
      footerObs?.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <div
      className="sticky-discovery lg:hidden"
      data-visible={visible ? 'true' : 'false'}
      aria-hidden={visible ? undefined : true}
    >
      <div className="container-site py-3">
        <BookDiscoveryButton utmContent="mobile_sticky" className="btn-primary w-full" />
      </div>
    </div>
  );
}
