import Link from 'next/link';
import Image from 'next/image';
import { Container, Eyebrow } from './MarketingPrimitives';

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

const tools = [
  { name: 'HubSpot', src: '/tool-logos/Hubspot.svg' },
  { name: 'Clay', src: '/tool-logos/Clay.png' },
  { name: 'Apollo', src: '/tool-logos/Apollo.svg' },
  { name: 'Instantly', src: '/tool-logos/Instantly.svg' },
  { name: 'n8n', src: '/tool-logos/N8N.svg' },
];

export default function HowItWorks() {
  return (
    <>
      <section id="how-it-works" className="section border-t border-line">
        <Container>
          <div data-reveal className="mb-12 max-w-[40rem]">
            <Eyebrow>How it works</Eyebrow>
            <h2 className="display-m">Three phases in 10 days.</h2>
            <p className="lead mt-4">Scope and price are fixed before we start.</p>
          </div>

          <div className="relative" data-track>
            <div
              className="hidden md:block absolute top-4 left-0 right-0 h-px bg-line"
              aria-hidden="true"
            >
              <div className="process-line h-px bg-signal w-full" />
            </div>
            <div className="grid md:grid-cols-3 gap-8" data-stagger>
              {steps.map((step) => (
                <div key={step.title}>
                  <div className="hidden md:block w-2 h-2 rounded-full bg-signal mb-6 relative z-10" aria-hidden="true" />
                  <p className="text-label font-medium text-faint">{step.label}</p>
                  <h3 className="title mt-2">{step.title}</h3>
                  <p className="mt-3 text-slate">{step.body}</p>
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

      <section className="section border-t border-line">
        <Container>
          <div data-reveal className="max-w-[40rem] mb-10">
            <Eyebrow>Tools</Eyebrow>
            <h2 className="display-m">Built in HubSpot, with the tools around it.</h2>
            <p className="lead mt-4">
              HubSpot is the core. Clay, Apollo, Instantly and n8n sit around it when the scope calls for them. Everything lives in your accounts.
            </p>
          </div>
          <p className="text-small mb-4">Tools we build on</p>
          <ul className="flex flex-wrap items-center gap-8">
            {tools.map((tool) => (
              <li key={tool.name}>
                <Image
                  src={tool.src}
                  alt={tool.name}
                  width={120}
                  height={32}
                  className="tool-logo"
                />
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
