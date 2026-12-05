'use client';

import { useEffect, useRef, useState } from 'react';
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

const FOCUSABLE = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const wasOpen = useRef(false);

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
      wasOpen.current = true;

      const extras = document.querySelectorAll('main, footer, .sticky-discovery');
      extras.forEach((el) => el.setAttribute('inert', ''));

      const getFocusable = () => {
        const rootEl = navRef.current;
        if (!rootEl) return [] as HTMLElement[];
        return [...rootEl.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => {
          if (el.hasAttribute('disabled') || el.getAttribute('aria-hidden') === 'true') return false;
          const style = window.getComputedStyle(el);
          if (style.display === 'none' || style.visibility === 'hidden') return false;
          return el.tabIndex !== -1;
        });
      };

      requestAnimationFrame(() => {
        const sheet = document.getElementById('mobile-navigation');
        const firstInSheet = sheet
          ? [...sheet.querySelectorAll<HTMLElement>(FOCUSABLE)].find((el) => window.getComputedStyle(el).display !== 'none')
          : null;
        (firstInSheet || hamburgerRef.current)?.focus();
      });

      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          setMobileOpen(false);
          return;
        }
        if (e.key !== 'Tab') return;
        const items = getFocusable();
        if (items.length === 0) {
          e.preventDefault();
          return;
        }
        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;
        if (e.shiftKey) {
          if (active === first || !navRef.current?.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (active === last || !navRef.current?.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      };
      window.addEventListener('keydown', onKey);
      return () => {
        root.classList.remove('menu-open');
        document.body.style.overflow = prev;
        extras.forEach((el) => el.removeAttribute('inert'));
        window.removeEventListener('keydown', onKey);
      };
    }
    root.classList.remove('menu-open');
    document.querySelectorAll('main, footer, .sticky-discovery').forEach((el) => el.removeAttribute('inert'));
    if (wasOpen.current) {
      wasOpen.current = false;
      hamburgerRef.current?.focus();
    }
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === '/' ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav ref={navRef} className="fixed top-0 left-0 right-0 z-50 bg-paper">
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
                className={`relative text-[15px] font-medium text-ink`}
              >
                {label}
                {isActive(href) ? (
                  <span
                    className="absolute left-0 right-0 bg-signal"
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
            ref={hamburgerRef}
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
