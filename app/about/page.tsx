import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CtaBand from '@/components/CtaBand';
import { Container, Eyebrow } from '@/components/MarketingPrimitives';
import { jsonLd, pageMeta, absoluteUrl } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'About GrowthStack | GTM Infrastructure for B2B Teams',
  description:
    'GrowthStack is a GTM infrastructure practice for early-stage B2B teams. We build HubSpot, outbound and reporting systems, document them and hand them over.',
  path: '/about',
});

const stack = [
  ['CRM', 'HubSpot (primary)'],
  ['Enrichment and lead building', 'Clay'],
  ['Outbound sending', 'Apollo, Instantly'],
  ['Workflow automation', 'n8n, HubSpot workflows'],
  ['AI personalisation', 'OpenAI via Clay and n8n'],
  ['Reporting', 'HubSpot dashboards, Google Looker Studio where needed'],
];

const principles = [
  {
    title: 'We build it.',
    body: 'Every engagement ends with a working system in your tools, under your accounts, documented so your team can run it.',
  },
  {
    title: 'Fixed scope, no surprises.',
    body: "We agree scope and price before work starts. If something changes during the build that affects scope, we flag it before acting on it.",
  },
  {
    title: 'You own everything.',
    body: 'No proprietary layer, no dependency, no lock-in. Every workflow, property, sequence and dashboard belongs to you.',
  },
];

export default function AboutPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'About', item: absoluteUrl('/about') },
    ],
  };

  return (
    <>
      <Navigation />
      <main className="pt-nav">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd) }} />

        <section className="section-hero">
          <Container className="max-w-[760px]">
            <Eyebrow>About</Eyebrow>
            <h1 className="display-l">We build the system, then hand it over.</h1>
            <p className="lead mt-5">
              GrowthStack is a GTM infrastructure practice for early-stage B2B teams. We deliver working systems in your tools, documented, so they run without us.
            </p>
          </Container>
        </section>

        <section className="section border-t border-line">
          <Container className="max-w-[760px]" data-reveal>
            <Eyebrow>Who builds it</Eyebrow>
            <h2 className="display-m">Built by a marketing operations specialist.</h2>
            <div className="mt-6 space-y-4 text-slate">
              <p>GrowthStack was founded by a marketing operations and revenue infrastructure specialist. The work covers HubSpot architecture, outbound infrastructure, Clay enrichment pipelines, CRM automation and reporting.</p>
              <p>Most early-stage B2B teams have tools. They do not have a system. We build the system.</p>
              <p>Agencies run campaigns. Consultants give recommendations. We build the operating layer and hand it over.</p>
            </div>
          </Container>
        </section>

        <section className="section border-t border-line">
          <Container data-reveal>
            <Eyebrow>Stack</Eyebrow>
            <h2 className="display-m max-w-[40rem]">The stack we build on.</h2>
            <p className="lead mt-4 max-w-[65ch]">
              Tools chosen for reliability, interoperability and your team's ability to run them after handover. Nothing is built to lock you in.
            </p>
            <dl className="mt-10 divide-y divide-line border-y border-line max-w-[800px]">
              {stack.map(([cat, tools]) => (
                <div key={cat} className="grid sm:grid-cols-2 gap-2 py-4">
                  <dt className="font-medium text-ink">{cat}</dt>
                  <dd className="text-slate">{tools}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>

        <section className="section border-t border-line">
          <Container>
            <h2 className="display-m mb-10">How we work</h2>
            <div className="space-y-8 max-w-[760px]">
              {principles.map((item) => (
                <div key={item.title} data-reveal>
                  <h3 className="title">{item.title}</h3>
                  <p className="mt-2 text-slate">{item.body}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <CtaBand
          title="Start with a discovery call."
          body="We look at your current setup and tell you honestly whether GrowthStack is the right fit, and if so, what the scope and timeline look like."
          utmContent="about_cta"
        />
      </main>
      <Footer />
    </>
  );
}
