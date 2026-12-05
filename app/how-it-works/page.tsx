import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import BookDiscoveryButton from '@/components/BookDiscoveryButton';
import CtaBand from '@/components/CtaBand';
import { Container, Eyebrow } from '@/components/MarketingPrimitives';
import { absoluteUrl, jsonLd } from '@/lib/site';

const steps = [
  {
    label: 'Call',
    title: 'Discovery call (before we start)',
    body: '45 minutes on your current setup together: CRM structure, pipeline, outbound motion and reporting. You leave with a clear picture of what is broken and a specific scope for the build.',
  },
  {
    label: 'D1 to 2',
    title: 'Audit (Days 1 to 2)',
    body: 'Before we change anything, we map what exists: HubSpot properties, lifecycle stages, workflows, ownership rules and reporting, plus outbound tooling and its CRM connection. We list the gaps and the order to fix them in.',
  },
  {
    label: 'D3 to 8',
    title: 'Build (Days 3 to 8)',
    body: 'We build to the agreed scope. You get daily async updates and you are on hand for questions and approvals, but you do not manage the build.',
  },
  {
    label: 'D9 to 10',
    title: 'Handover (Days 9 to 10)',
    body: 'A full walkthrough of everything built, delivered documentation, and your team trained to use and maintain the system. Nothing depends on us to keep it running.',
  },
];

const rows = [
  ['GTM Audit', '60-min working session + written findings and fix roadmap', '$1,200'],
  ['GTM Foundation Build', 'HubSpot structure, lifecycle stages, pipeline, routing, reporting, documentation', '$4,500'],
  ['Full GTM + Outbound Build', 'Foundation build + Clay enrichment, sending infrastructure, CRM-connected sequences', '$7,500'],
  ['Complete GTM System', 'Full stack: CRM, outbound, automation, AI personalisation, full reporting layer', '$10,000'],
];

export default function HowItWorksPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'How It Works', item: absoluteUrl('/how-it-works') },
    ],
  };

  return (
    <>
      <Navigation />
      <main className="pt-nav">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd) }} />

        <section className="section-hero">
          <Container className="max-w-[800px]">
            <Eyebrow>The process</Eyebrow>
            <h1 className="display-l">Fixed scope. 10 days. You own everything at the end.</h1>
            <p className="lead mt-5">
              No retainer. No black box. You get a documented GTM system, a team that knows how to use it, and a handover that leaves nothing depending on us.
            </p>
            <div className="mt-8">
              <BookDiscoveryButton utmContent="hiw_hero" />
            </div>
          </Container>
        </section>

        <section className="section border-t border-line">
          <Container>
            <h2 className="display-m mb-12" data-reveal>Four steps, one fixed scope.</h2>
            <div className="relative" data-track>
              <div className="hidden lg:block absolute top-4 left-0 right-0 h-px bg-line" aria-hidden="true">
                <div className="process-line h-px bg-signal w-full" />
              </div>
              <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-8" data-stagger>
                {steps.map((step) => (
                  <li key={step.title}>
                    <div className="hidden lg:block w-2 h-2 rounded-full bg-signal mb-6 relative z-10" aria-hidden="true" />
                    <p className="text-label font-medium text-faint">{step.label}</p>
                    <h3 className="title mt-2">{step.title}</h3>
                    <p className="mt-3 text-slate">{step.body}</p>
                  </li>
                ))}
              </ol>
            </div>
            <p className="mt-10 text-small max-w-[65ch]">
              The 10-day timeline is for the GTM Foundation Build. Outbound builds take 10 to 15 days and HubSpot cleanups take 5 to 15 days.
            </p>
          </Container>
        </section>

        <section id="pricing" className="section border-t border-line">
          <Container>
            <div data-reveal className="max-w-[40rem] mb-10">
              <Eyebrow>Pricing</Eyebrow>
              <h2 className="display-m">Four fixed prices, agreed before work starts.</h2>
              <p className="lead mt-4">
                Every engagement is fixed scope and fixed price. We agree what gets built before we start, so there is no scope creep and no monthly retainer that grows.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="price-table">
                <thead>
                  <tr>
                    <th scope="col">Engagement</th>
                    <th scope="col">Scope</th>
                    <th scope="col">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([name, scope, price]) => (
                    <tr key={name}>
                      <td className="font-semibold text-ink">{name}</td>
                      <td className="text-slate">{scope}</td>
                      <td>{price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-small max-w-[65ch]">
              The $1,200 audit fee credits toward any build engagement booked within 30 days.
            </p>
          </Container>
        </section>

        <section className="section border-t border-line">
          <Container className="max-w-[720px]" data-reveal>
            <Eyebrow>Ownership</Eyebrow>
            <h2 className="display-m">Everything we build is yours.</h2>
            <p className="lead mt-4">
              Every property, workflow, sequence, dashboard and document we build sits in your tools, under your accounts. There is no GrowthStack layer between you and your system. If you stop working with us tomorrow, the system keeps running.
            </p>
          </Container>
        </section>

        <CtaBand
          title="Start with a discovery call."
          body="We look at your current setup and scope the right first step, whether that is the $1,200 audit or a build. No obligation."
          utmContent="hiw_bottom_cta"
        />
      </main>
      <Footer />
    </>
  );
}
