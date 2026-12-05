import Link from 'next/link';
import { Container } from './MarketingPrimitives';

const steps = [
  {
    label: 'Days 1 to 2',
    title: 'Audit',
    body: 'We map what exists: CRM structure, funnel stages, workflow logic, ownership gaps and reporting blind spots.',
  },
  {
    label: 'Days 3 to 8',
    title: 'Build',
    body: 'We rebuild the HubSpot structure, lifecycle logic and workflow automation, and connect outbound to the CRM where it is in scope.',
  },
  {
    label: 'Days 9 to 10',
    title: 'Handover',
    body: 'You get documentation, clear ownership rules, a working reporting setup and a walkthrough for your team. Nothing depends on us to keep it running.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section section-night">
      <Container>
        <div data-reveal className="mb-12 max-w-[40rem]">
          <h2 className="display-m text-[var(--on-night)]">Three phases in 10 days.</h2>
          <p className="lead mt-4">Scope and price are fixed before we start.</p>
        </div>

        <div className="relative" data-track>
          <div className="hidden md:block absolute top-4 left-0 right-0 h-px bg-[var(--night-line)]" aria-hidden="true">
            <div className="process-line h-px bg-[var(--signal)] w-full" />
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={step.title} className="process-marker min-w-0" style={{ transitionDelay: `${i * 90}ms` }}>
                <div
                  className="hidden md:block w-2 h-2 rounded-full bg-[var(--signal)] mb-6 relative z-10"
                  aria-hidden="true"
                />
                <p className="meta text-[var(--on-night-muted)] tabular-nums">{step.label}</p>
                <h3 className="title mt-2 text-[var(--on-night)]">{step.title}</h3>
                <p className="mt-3 text-[var(--on-night-muted)]">{step.body}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-10" data-reveal>
          <Link href="/how-it-works" className="text-link">
            See the full process and pricing
          </Link>
        </p>
      </Container>
    </section>
  );
}
