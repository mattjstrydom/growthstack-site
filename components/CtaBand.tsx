import BookDiscoveryButton from './BookDiscoveryButton';
import { Container } from './MarketingPrimitives';

const lookAt = ['CRM setup', 'Pipeline flow', 'Outbound motion', 'Reporting'];

export default function CtaBand({
  title,
  body,
  utmContent,
  microcopy,
  link,
}: {
  eyebrow?: string;
  title: string;
  body: string;
  utmContent: string;
  microcopy?: string;
  link?: { href: string; label: string };
}) {
  return (
    <section className="cta-band section" data-footer-cta>
      <Container>
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 min-w-0" data-reveal>
            <h2 className="display-m text-[var(--on-night)]" style={{ maxWidth: '14ch' }}>
              {title}
            </h2>
            <p className="mt-4 text-[var(--on-night-muted)] max-w-[65ch] lead" style={{ color: 'var(--on-night-muted)' }}>
              {body}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <BookDiscoveryButton utmContent={utmContent} />
              {link ? (
                <a href={link.href} className="text-link">
                  {link.label}
                </a>
              ) : null}
            </div>
            {microcopy ? <p className="mt-3 meta text-[var(--on-night-muted)]">{microcopy}</p> : null}
          </div>
          <div className="lg:col-span-4 lg:col-start-9 min-w-0">
            <p className="meta text-[var(--on-night-muted)] mb-3">What we look at</p>
            <ul className="look-list">
              {lookAt.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
