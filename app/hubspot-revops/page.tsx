import type { Metadata } from 'next';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import BookDiscoveryButton from '@/components/BookDiscoveryButton';
import CtaBand from '@/components/CtaBand';
import FaqList, { faqJsonLd } from '@/components/FaqList';
import { Container } from '@/components/MarketingPrimitives';
import { PipelineDiagram, RoutingDiagram } from '@/components/Diagrams';
import { jsonLd, pageMeta, absoluteUrl } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'HubSpot Setup & RevOps for B2B SaaS Startups | GrowthStack',
  description:
    'We set up and rebuild HubSpot for early-stage B2B teams: lifecycle stages, pipeline, workflows, reporting and CRM cleanup. Fixed scope, 10-day delivery.',
  path: '/hubspot-revops',
  ogImage: '/hubspot-revops/opengraph-image',
  ogAlt: 'GrowthStack HubSpot and RevOps preview image',
});

const costs = [
  {
    title: 'Invisible pipeline',
    body: 'When lifecycle stages do not match the real funnel, you cannot see conversion by stage or where deals stall, and investor questions mean pulling numbers from three places.',
  },
  {
    title: 'Reps stop trusting the CRM',
    body: 'Deals move into personal spreadsheets, follow-up depends on memory and ownership disputes slow everything down.',
  },
  {
    title: 'Outbound sits outside HubSpot',
    body: 'Replies land in inboxes, statuses live in spreadsheets and next steps sit in Slack, so you cannot attribute, report on or improve outbound pipeline.',
  },
];

const pairs = [
  ['Lifecycle stages nobody uses consistently', 'Stages that match how revenue moves, with clear entry and exit criteria.'],
  ['A pipeline that does not reflect real deal flow', 'Deal stages and properties the team updates because they are useful.'],
  ['Duplicate and confusing properties', 'A clean property architecture that supports reporting and workflow logic.'],
  ['Workflows that surprise the team or do nothing', 'Automation for routing, handoffs and tasks that the team can see and understand.'],
  ['Dashboards nobody trusts', 'Reporting that answers the questions leadership asks.'],
  ['Outbound disconnected from the CRM', 'Replies, statuses and next steps flowing back into HubSpot automatically.'],
];


const routingCallouts = [
  { n: '1', title: 'Leads are enriched first', body: 'A demo request is enriched with company context before anyone works the record.' },
  { n: '2', title: 'Fit decides the path', body: 'Company-fit rules send a good lead to an owner, and everyone else into nurture.' },
  { n: '3', title: 'The owner gets a task', body: 'The assigned AE in the right region gets a call-back task in HubSpot, not in someone\'s inbox.' },
];

const deliverables = [
  'HubSpot contact, company and deal property architecture',
  'Lifecycle stages designed around your funnel',
  'Pipeline with stage-specific exit criteria',
  'Lead ownership and routing rules',
  'Core dashboards: source-to-pipeline, stage conversion, deal velocity',
  'Workflow automation and full documentation',
];

const faqs = [
  {
    q: 'Can you work in an existing HubSpot portal?',
    a: 'Yes. Most of the work starts in an existing portal. We audit what is there, decide what to keep and rebuild the structural layer properly.',
  },
  {
    q: 'Do you handle the CRM only, or the wider GTM system too?',
    a: 'Both. This page is HubSpot-specific, but the work usually overlaps with lifecycle design, outbound connection, routing and reporting across the full stack.',
  },
  {
    q: 'Is this a cleanup or a rebuild?',
    a: 'It depends on the state of the portal. A cleanup repairs and simplifies what you have. A rebuild replaces the structure where it is fundamentally broken. See HubSpot cleanup.',
  },
  {
    q: 'How long does it take, and what does it cost?',
    a: 'A GTM foundation build takes 10 days and costs $4,500. The $1,200 GTM audit is the fixed-price first step and credits toward any build booked within 30 days.',
  },
];

export default function HubSpotRevopsPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'HubSpot & RevOps', item: absoluteUrl('/hubspot-revops') },
    ],
  };

  return (
    <>
      <Navigation />
      <main className="pt-nav">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd(faqs)) }} />

        <section className="section-hero">
          <Container className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6">
              <h1 className="display-l">HubSpot setup and RevOps for early-stage B2B teams.</h1>
              <p className="lead mt-5">
                A HubSpot your reps use and your founders can read. Delivered in 10 days with full documentation and no retainer.
              </p>
              <div className="mt-8">
                <BookDiscoveryButton utmContent="hubspot_revops_hero" />
              </div>
            </div>
            <div className="lg:col-span-6" data-reveal>
              <PipelineDiagram />
            </div>
          </Container>
        </section>

        <section className="section">
          <Container>
            <h2 className="display-m mb-10" data-reveal>What a badly set up HubSpot costs you.</h2>
            <div className="grid md:grid-cols-2 gap-x-12" data-stagger>
              {costs.map((item) => (
                <div key={item.title} className="hairline-row">
                  <h3 className="title">{item.title}</h3>
                  <p className="mt-3 text-slate">{item.body}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section className="section">
          <Container>
            <h2 className="display-m mb-10" data-reveal>What a properly built HubSpot looks like.</h2>
            <div className="grid lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-7 min-w-0" data-reveal>
                <RoutingDiagram />
              </div>
              <ol className="lg:col-span-5 min-w-0 flow-callouts">
                {routingCallouts.map((item) => (
                  <li key={item.title} className="hairline-row">
                    <p className="flow-callout-num" aria-hidden="true">{item.n}</p>
                    <h3 className="title">{item.title}</h3>
                    <p className="mt-2 text-slate">{item.body}</p>
                  </li>
                ))}
              </ol>
            </div>
            <dl className="mt-14 divide-y divide-line border-y border-line">
              {pairs.map(([problem, build]) => (
                <div key={problem} className="grid md:grid-cols-2 gap-4 py-6">
                  <dt className="text-slate">{problem}</dt>
                  <dd className="text-ink font-medium">{build}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>

        <section className="section">
          <Container className="max-w-[800px]">
            <h2 className="display-m mb-8">What you get from a foundation build.</h2>
            <ul>
              {deliverables.map((item) => (
                <li key={item} className="check-row">
                  <span aria-hidden="true">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8">
              <Link href="/how-it-works#pricing" className="text-link">See pricing</Link>
            </p>
          </Container>
        </section>

        <section className="section">
          <Container>
            <h2 className="display-m mb-10">Questions about HubSpot and RevOps</h2>
            <FaqList
              items={faqs.map((item) =>
                item.q === 'Is this a cleanup or a rebuild?'
                  ? {
                      q: item.q,
                      a: (
                        <>
                          It depends on the state of the portal. A cleanup repairs and simplifies what you have. A rebuild replaces the structure where it is fundamentally broken. See{' '}
                          <Link href="/hubspot-cleanup" className="text-link">HubSpot cleanup</Link>.
                        </>
                      ),
                    }
                  : item
              )}
            />
          </Container>
        </section>

        <CtaBand
          title="See what is broken in your HubSpot."
          body="We review your lifecycle stages, pipeline, properties, workflows, ownership and reporting. You get a specific findings document and a prioritised fix list. The $1,200 GTM audit is the fixed-price way to do that, and we scope it on the call."
          utmContent="hubspot_revops_cta"
        />
      </main>
      <Footer />
    </>
  );
}
