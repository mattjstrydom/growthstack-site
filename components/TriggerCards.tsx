import Link from 'next/link';
import { Container, Eyebrow } from './MarketingPrimitives';
import { PipelineDiagram, RoutingDiagram, CleanupCompare } from './Diagrams';

const signs = [
  'Lifecycle stages that nobody uses the same way.',
  'Outbound replies land in inboxes and nothing updates in HubSpot.',
  'Your last hire built their own spreadsheet because they did not trust the CRM.',
  'You cannot tell an investor how many qualified opportunities are in the pipeline without pulling numbers from three places.',
  'HubSpot setup has been on the list for two quarters.',
];

const builds = [
  {
    title: 'GTM foundation and HubSpot setup',
    body: 'Lifecycle stages, deal pipelines, properties and ownership rules that support real reporting. Built from scratch, or rebuilt from what exists.',
    best: 'Teams moving on from founder-led selling that need a CRM they can trust.',
    diagram: 'pipeline' as const,
  },
  {
    title: 'Workflow automation and lead routing',
    body: 'Qualification, routing, handoffs and follow-up run automatically. Clay enrichment and signal-based triggers feed HubSpot, and outbound replies flow back into the CRM.',
    best: 'Teams with a working product and some pipeline that need the motion to be repeatable.',
    diagram: 'routing' as const,
  },
  {
    title: 'HubSpot cleanup and RevOps rebuild',
    body: 'For portals that are live but not trusted: duplicate properties, broken workflows, stages that do not match reality, dashboards nobody opens. We rebuild it into something the team can run on.',
    best: 'Post-seed teams that inherited a messy portal.',
    diagram: 'cleanup' as const,
  },
];

export default function TriggerCards() {
  return (
    <>
      <section className="section border-t border-line">
        <Container>
          <div className="grid lg:grid-cols-12 gap-10" data-reveal>
            <div className="lg:col-span-5 min-w-0">
              <Eyebrow>Sound familiar?</Eyebrow>
              <h2 className="display-m">Signs your CRM is not doing its job</h2>
            </div>
            <div className="lg:col-span-7 min-w-0">
              <ul className="space-y-4">
                {signs.map((item) => (
                  <li key={item} className="pl-5 relative">
                    <span className="absolute left-0 text-signal" aria-hidden="true">
                      •
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-slate">
                If two or more of these are true, one call will show you what to fix first.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section border-t border-line">
        <Container>
          <div data-reveal className="mb-12 max-w-[40rem]">
            <Eyebrow>Services</Eyebrow>
            <h2 className="display-m">Build it new, or rebuild what you have.</h2>
            <p className="lead mt-4">Three fixed-scope builds. Everything is documented and handed over.</p>
          </div>
          <div className="space-y-16">
            {builds.map((build) => (
              <div key={build.title} className="grid lg:grid-cols-12 gap-8 items-start" data-reveal>
                <div className="lg:col-span-5 min-w-0">
                  <h3 className="title">{build.title}</h3>
                  <p className="mt-3 text-slate">{build.body}</p>
                  <p className="mt-3 best-for">
                    <span className="font-medium text-ink">Best for: </span>
                    {build.best}
                  </p>
                </div>
                <div className="lg:col-span-7 min-w-0">
                  {build.diagram === 'pipeline' ? <PipelineDiagram /> : null}
                  {build.diagram === 'routing' ? <RoutingDiagram /> : null}
                  {build.diagram === 'cleanup' ? <CleanupCompare /> : null}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-10 flex flex-wrap gap-x-6 gap-y-2" data-reveal>
            <Link href="/services" className="text-link">
              See all services
            </Link>
            <Link href="/hubspot-cleanup" className="text-link">
              HubSpot cleanup
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}
