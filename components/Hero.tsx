import Link from 'next/link';
import BookDiscoveryButton from './BookDiscoveryButton';
import { Container, Eyebrow } from './MarketingPrimitives';
import { SystemPreview } from './Diagrams';

const layers = [
  {
    title: 'HubSpot foundation',
    body: 'Lifecycle stages, pipelines, properties and views set up around how your revenue moves.',
  },
  {
    title: 'Workflow automation',
    body: 'Routing, handoffs and task creation, so follow-up does not depend on one person\'s memory.',
  },
  {
    title: 'Reporting',
    body: 'Source-to-pipeline dashboards that show what is moving and where deals stall.',
  },
];

const checklist = [
  'Documented HubSpot setup',
  'Routing and handoff rules',
  'Working dashboards',
  'Everything in your accounts',
];

const lead =
  'For early-stage B2B teams whose deals still sit in inboxes and whose follow-up depends on who remembers. We structure your HubSpot, automate routing and handoffs, and build the reports that show what is in the pipeline. Fixed scope. Fixed price. You own everything.';

export default function Hero() {
  return (
    <section
      data-hero
      className="section-hero pt-[calc(var(--space-nav)+24px)] lg:pt-[calc(var(--space-nav)+96px)]"
    >
      <Container>
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          <div className="lg:col-span-5 min-w-0">
            <Eyebrow>GTM infrastructure for early-stage B2B</Eyebrow>
            <h1 className="display-xl">
              A pipeline your whole team can see.{' '}
              <span className="text-signal-text">Built in HubSpot in 10 days.</span>
            </h1>
            <p className="lead mt-6 hidden lg:block">{lead}</p>
            <div className="mt-6 lg:mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <BookDiscoveryButton utmContent="homepage_hero" />
              <Link href="/how-it-works#pricing" className="text-link inline-flex items-center min-h-11">
                See pricing
              </Link>
            </div>
            <p className="mt-3 text-ink" style={{ fontSize: '1rem', lineHeight: 1.5 }}>
              45 minutes. No pitch deck. You leave knowing what to fix first.
            </p>
          </div>
          <div className="lg:col-span-7 min-w-0">
            <SystemPreview
              layers={layers}
              resultTitle="A system your team runs without us."
              resultBody="Documented, sitting in your own HubSpot account, with ownership rules written down."
              checklist={checklist}
            />
          </div>
          <p className="lead lg:hidden min-w-0 lg:col-span-12">{lead}</p>
        </div>
      </Container>
    </section>
  );
}
