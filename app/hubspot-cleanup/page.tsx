import type { Metadata } from 'next';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import BookDiscoveryButton from '@/components/BookDiscoveryButton';
import CtaBand from '@/components/CtaBand';
import FaqList, { faqJsonLd } from '@/components/FaqList';
import { Container, Eyebrow } from '@/components/MarketingPrimitives';
import { CleanupCompare } from '@/components/Diagrams';
import { jsonLd, pageMeta, absoluteUrl } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'HubSpot Cleanup for Early-Stage B2B Teams | GrowthStack',
  description:
    'HubSpot cleanup for early-stage B2B startups: fix messy lifecycle stages, pipeline structure, workflows, reporting, and CRM hygiene.',
  path: '/hubspot-cleanup',
  ogImage: '/hubspot-cleanup/opengraph-image',
  ogAlt: 'HubSpot Cleanup | GrowthStack',
});

const signs = [
  'Nobody fully trusts the CRM data.',
  'Lifecycle or deal stages are inconsistent.',
  'Reports do not match what the team thinks is happening.',
  'Workflows feel brittle or confusing.',
  'Founders still do too much by hand outside the portal.',
];

const fixes = [
  'Lifecycle stages and deal pipelines',
  'Key properties and field sprawl',
  'Views, dashboards and reporting logic',
  'Workflow automation and routing rules',
  'Ownership and handoff structure',
];

const outcomes = [
  { title: 'A CRM the team uses', body: 'Clear stages, cleaner data and simpler workflows make the portal operational again.' },
  { title: 'Reporting founders can read', body: 'Dashboards and views reflect the real motion, instead of a partly maintained version of it.' },
  { title: 'A base to build on', body: 'Once the CRM works, outbound and other pipeline motions can live inside it.' },
];

const faqs = [
  {
    q: 'What does a cleanup include?',
    a: 'We review lifecycle stages, deal pipelines, core properties, workflow logic, reporting views, ownership rules and the CRM hygiene problems that make the portal hard to trust.',
  },
  {
    q: 'Do you change things without telling us?',
    a: 'No. We audit the portal before any changes, and we document what changed and why.',
  },
  {
    q: 'Can you clean up HubSpot without replacing our whole setup?',
    a: 'Yes. We simplify and repair what is there. We only rebuild from scratch where the current setup is fundamentally broken.',
  },
  {
    q: 'How long does a cleanup take?',
    a: '5 to 15 days, depending on the state of the portal.',
  },
  {
    q: 'Who is it best for?',
    a: 'Early-stage teams with a live CRM where the structure is messy, reporting is weak or workflows create more confusion than clarity.',
  },
];

export default function HubSpotCleanupPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'HubSpot Cleanup', item: absoluteUrl('/hubspot-cleanup') },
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
              <Eyebrow>HubSpot cleanup</Eyebrow>
              <h1 className="display-l">HubSpot cleanup for early-stage B2B teams.</h1>
              <p className="lead mt-5">
                Fix the lifecycle stages, pipelines, properties, workflows and reporting in the portal you already have, so the team works in the CRM again.
              </p>
              <div className="mt-8">
                <BookDiscoveryButton utmContent="hubspot_cleanup_hero" />
              </div>
            </div>
            <div className="lg:col-span-6" data-reveal>
              <CleanupCompare />
            </div>
          </Container>
        </section>

        <section className="section border-t border-line">
          <Container className="max-w-[800px]">
            <h2 className="display-m mb-8">You probably need a cleanup if...</h2>
            <ul className="space-y-3">
              {signs.map((item) => (
                <li key={item} className="pl-4 relative">
                  <span className="absolute left-0 text-signal" aria-hidden="true">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section className="section border-t border-line">
          <Container className="max-w-[800px]">
            <h2 className="display-m mb-8">What we fix</h2>
            <ul className="space-y-3">
              {fixes.map((item) => (
                <li key={item} className="pl-4 relative">
                  <span className="absolute left-0 text-signal" aria-hidden="true">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section className="section border-t border-line">
          <Container>
            <h2 className="display-m mb-10">What a cleanup gives you</h2>
            <div className="grid md:grid-cols-3 gap-8" data-stagger>
              {outcomes.map((item) => (
                <div key={item.title} className="border-t border-line pt-6">
                  <h3 className="title">{item.title}</h3>
                  <p className="mt-3 text-slate">{item.body}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section className="section border-t border-line">
          <Container>
            <h2 className="display-m mb-10">Questions about HubSpot cleanup</h2>
            <FaqList items={faqs} />
          </Container>
        </section>

        <CtaBand
          title="Fix the CRM before you scale the motion."
          body="Book a discovery call and we will tell you whether your next move is a cleanup, a rebuild or a broader GTM engagement."
          utmContent="hubspot_cleanup_cta"
          link={{ href: '/services', label: 'See all services' }}
        />
      </main>
      <Footer />
    </>
  );
}
