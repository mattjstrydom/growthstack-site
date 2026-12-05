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
            className="lg:hidden flex flex-col gap-[5px] p-2 -mr-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            <span className={`block bg-ink rounded-sm transition-transform origin-center ${mobileOpen ? 'rotate-45 translate-y-[7px]' : ''}`} style={{ width: '20px', height: '2px' }} />
            <span className={`block bg-ink rounded-sm transition-opacity ${mobileOpen ? 'opacity-0' : ''}`} style={{ width: '20px', height: '2px' }} />
            <span className={`block bg-ink rounded-sm transition-transform origin-center ${mobileOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} style={{ width: '20px', height: '2px' }} />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-paper"
          style={{
            height: 'calc(100dvh - var(--space-nav))',
            boxShadow: 'var(--shadow-menu)',
            borderTop: '1px solid var(--line)',
          }}
        >
          <div className="container-site flex flex-col h-full pt-4 pb-8">
            <div className="flex flex-col gap-1 flex-1">
              {mobileLinks.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className={`rounded-[6px] px-3 py-3 text-[20px] ${isActive(href) ? 'text-signal-text font-medium' : 'text-ink'}`}
                  onClick={() => setMobileOpen(false)}
                >
                  {label}
                </Link>
              ))}
            </div>
            <BookDiscoveryButton
              utmContent="nav_mobile"
              className="btn-primary w-full"
            />
          </div>
        </div>
      )}
    </nav>
  );
}
