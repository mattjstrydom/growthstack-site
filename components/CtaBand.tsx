import BookDiscoveryButton from './BookDiscoveryButton';
import { Container, Eyebrow } from './MarketingPrimitives';

export default function CtaBand({
  eyebrow = 'Next step',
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
    <section className="section bg-ink text-paper" data-footer-cta>
      <Container className="max-w-[800px]">
        <div data-reveal>
          {eyebrow ? <p className="eyebrow !text-signal-soft">{eyebrow}</p> : null}
          <h2 className="display-l text-paper">{title}</h2>
          <p className="mt-4 text-on-ink-muted max-w-[65ch]">{body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <BookDiscoveryButton utmContent={utmContent} />
            {link ? (
              <a href={link.href} className="text-link text-signal-soft">
                {link.label}
              </a>
            ) : null}
          </div>
          {microcopy ? <p className="mt-3 text-small text-on-ink-muted">{microcopy}</p> : null}
        </div>
      </Container>
    </section>
  );
}
