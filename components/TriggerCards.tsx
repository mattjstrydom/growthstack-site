import Link from 'next/link';
import { Container } from './MarketingPrimitives';
import { PipelineDiagram, RoutingDiagram, ReportDiagram } from './Diagrams';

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
    href: '/services',
    link: 'See all services',
    diagram: 'pipeline' as const,
  },
  {
    title: 'Workflow automation and lead routing',
    body: 'Qualification, routing, handoffs and follow-up run automatically. Clay enrichment and signal-based triggers feed HubSpot, and outbound replies flow back into the CRM.',
    best: 'Teams with a working product and some pipeline that need the motion to be repeatable.',
    href: '/services',
    link: 'See all services',
    diagram: 'routing' as const,
  },
  {
    title: 'HubSpot cleanup and RevOps rebuild',
    body: 'For portals that are live but not trusted: duplicate properties, broken workflows, stages that do not match reality, dashboards nobody opens. We rebuild it into something the team can run on.',
    best: 'Post-seed teams that inherited a messy portal.',
    href: '/hubspot-cleanup',
    link: 'HubSpot cleanup',
    diagram: 'report' as const,
  },
];

function Diagram({ kind }: { kind: 'pipeline' | 'routing' | 'report' }) {
  if (kind === 'routing') return <RoutingDiagram />;
  if (kind === 'report') return <ReportDiagram />;
  return <PipelineDiagram />;
}

export default function TriggerCards() {
  return (
    <>
      <section className="section-sm bg-paper">
        <Container>
          <div className="grid lg:grid-cols-12 gap-10" data-reveal>
            <div className="lg:col-span-5 min-w-0">
              <h2 className="display-m">Signs your CRM is not doing its job</h2>
            </div>
            <div className="lg:col-span-7 min-w-0">
              <ul>
                {signs.map((item) => (
                  <li key={item} className="hairline-row">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 meta font-semibold text-ink">
                If two or more of these are true, one call will show you what to fix first.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section bg-[var(--mist)]">
        <Container>
          <div data-reveal className="mb-12 max-w-[40rem]">
            <h2 className="display-m">Build it new, or rebuild what you have.</h2>
            <p className="lead mt-4">Three fixed-scope builds. Everything is documented and handed over.</p>
          </div>
          <div className="space-y-12 lg:space-y-[72px]">
            {builds.map((build) => (
              <div key={build.title} className="grid lg:grid-cols-12 gap-8 items-center" data-reveal>
                <div className="lg:col-span-5 min-w-0">
                  <h3 className="title">{build.title}</h3>
                  <p className="mt-3 text-slate">{build.body}</p>
                  <p className="mt-3 best-for text-slate">
                    <span className="label">Best for: </span>
                    {build.best}
                  </p>
                  <p className="mt-4">
                    <Link href={build.href} className="text-link meta font-semibold">
                      {build.link}
                    </Link>
                  </p>
                </div>
                <div className="lg:col-span-7 min-w-0 lg:col-start-7">
                  <Diagram kind={build.diagram} />
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
