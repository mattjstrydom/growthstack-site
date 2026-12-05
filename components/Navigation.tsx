'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import BookDiscoveryButton from './BookDiscoveryButton';
import Logo from './Logo';

const navLinks = [
  { label: 'Services', href: '/services' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'HubSpot & RevOps', href: '/hubspot-revops' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const mobileLinks = [
  ...navLinks,
  { label: 'HubSpot Cleanup', href: '/hubspot-cleanup' },
];

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    if (mobileOpen) {
      root.classList.add('menu-open');
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setMobileOpen(false);
      };
      window.addEventListener('keydown', onKey);
      return () => {
        root.classList.remove('menu-open');
        document.body.style.overflow = prev;
        window.removeEventListener('keydown', onKey);
      };
    }
    root.classList.remove('menu-open');
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === '/' ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-paper">
      <div
        className="container-site"
        style={{
          borderBottom: scrolled ? '1px solid var(--line)' : '1px solid transparent',
          transition: 'border-color 150ms linear',
        }}
      >
        <div className="flex items-center justify-between" style={{ height: 'var(--space-nav)' }}>
          <Logo animated />

          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className={`relative text-[15px] font-medium ${isActive(href) ? 'text-signal-text' : 'text-ink'}`}
              >
                {label}
                {isActive(href) ? (
                  <span
                    className="absolute left-0 right-0 bg-signal-text"
                    style={{ height: '2px', bottom: '-6px' }}
                  />
                ) : null}
              </Link>
            ))}
          </div>

          <div className="hidden lg:block shrink-0">
            <BookDiscoveryButton utmContent="nav_desktop" className="btn-primary !py-2.5 !px-5 !text-[15px]" />
          </div>

          <button
            type="button"
            className="lg:hidden hamburger-button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            <span className={`hamburger-line ${mobileOpen ? 'is-open-top' : ''}`} />
            <span className={`hamburger-line ${mobileOpen ? 'is-open-mid' : ''}`} />
            <span className={`hamburger-line ${mobileOpen ? 'is-open-bot' : ''}`} />
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`mobile-sheet lg:hidden ${mobileOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileOpen}
        {...(!mobileOpen ? { inert: true } : {})}
      >
        <div className="container-site flex flex-col h-full pt-4 pb-8 min-w-0">
          <div className="flex flex-col flex-1 overflow-y-auto">
            {mobileLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className={`mobile-sheet-link ${isActive(href) ? 'is-active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                {label}
              </Link>
            ))}
          </div>
          <BookDiscoveryButton utmContent="nav_mobile" className="btn-primary w-full shrink-0" />
        </div>
      </div>
    </nav>
  );
}
