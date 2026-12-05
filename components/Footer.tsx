import Link from 'next/link';
import Logo from './Logo';
import { Container } from './MarketingPrimitives';

const links = [
  { label: 'Services', href: '/services' },
  { label: 'HubSpot & RevOps', href: '/hubspot-revops' },
  { label: 'HubSpot Cleanup', href: '/hubspot-cleanup' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Footer() {
  return (
    <footer className="site-footer" style={{ paddingTop: '64px', paddingBottom: '32px' }}>
      <Container>
        <div className="grid gap-12 mb-12 md:grid-cols-3">
          <div>
            <Logo inverted />
            <p className="mt-4 text-small text-on-ink-muted max-w-[36ch]">
              GTM infrastructure for early-stage B2B teams. Built, documented and handed over.
            </p>
          </div>

          <div>
            <p className="font-semibold mb-4 text-[var(--on-night)]" style={{ fontSize: '14px' }}>
              Navigation
            </p>
            <div className="flex flex-col gap-3">
              {links.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="text-[15px] text-[var(--on-night-muted)] hover:text-[var(--on-night)] transition-colors min-h-9 inline-flex items-center"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="font-semibold mb-4 text-[var(--on-night)]" style={{ fontSize: '14px' }}>
              Contact
            </p>
            <a href="mailto:hello@growthstackhq.com" className="text-[0.9rem] text-signal-soft hover:underline">
              hello@growthstackhq.com
            </a>
          </div>
        </div>

        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 text-small text-on-ink-muted"
          style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
        >
          <p>&copy; 2026 GrowthStack. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-paper">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-paper">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
