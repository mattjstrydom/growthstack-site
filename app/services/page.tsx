import { Check } from 'lucide-react';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import BookDiscoveryButton from '@/components/BookDiscoveryButton';
import CtaBand from '@/components/CtaBand';
import FaqList, { faqJsonLd } from '@/components/FaqList';
import { Container } from '@/components/MarketingPrimitives';
import { jsonLd, pageMeta } from '@/lib/site';
import { PipelineDiagram, RoutingDiagram, CleanupCompare, AuditScope } from '@/components/Diagrams';

export const metadata: Metadata = pageMeta({
  title: 'GTM & HubSpot RevOps Services for B2B SaaS | GrowthStack',
  description:
    'Fixed-scope HubSpot foundations, workflow automation, HubSpot cleanup, outbound infrastructure and GTM audit for early-stage B2B teams. You own everything.',
  path: '/services',
  ogImage: '/services/opengraph-image',
  ogAlt: 'GrowthStack services preview image',
});

const servicesFaqs = [
  {
    q: 'Which service should we start with?',
    a: 'Start with the audit if you do not yet know what is broken. Start with the foundation build or a cleanup if you already do. The discovery call is usually enough to tell which.',
  },
  {
    q: 'Can you help with HubSpot without rebuilding the whole GTM motion?',
    a: 'Yes. HubSpot Cleanup & RevOps Rebuild is for teams whose main problem is the CRM layer, not the whole outbound and activation stack.',
  },
  {
    q: 'Do you implement, or only recommend?',
    a: 'We implement. Every offer delivers working infrastructure in your tools, with documentation and handover included.',
  },
  {
    q: 'What does it cost?',
    a: 'Fixed scope, fixed price. The audit is $1,200, a GTM foundation build is $4,500, foundation plus outbound is $7,500 and the complete GTM system is $10,000. See How It Works for what each includes.',
  },
];

export default function ServicesPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.growthstackhq.com/' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.growthstackhq.com/services' },
    ],
  };

  return (
    <>
      <Navigation />
      <main className="pt-nav">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd(servicesFaqs)) }} />

        <section className="section-hero" data-hero>
          <Container>
            <div className="grid lg:grid-cols-12 gap-12 items-end">
              <div className="lg:col-span-6 min-w-0">
                <h1 className="display-l">Four fixed-scope builds for early-stage B2B teams.</h1>
                <p className="lead mt-5">Working infrastructure in your own tools, documented and handed over. No retainer.</p>
                <div className="mt-8">
                  <BookDiscoveryButton utmContent="services_hero" />
                </div>
              </div>
              <aside className="hidden lg:block lg:col-span-6 min-w-0 services-hero-builds" aria-label="The four builds">
                <ul>
                  {[
                    'GTM Foundation Build',
                    'HubSpot Cleanup & RevOps Rebuild',
                    'Outbound Infrastructure Build',
                    'GTM Audit',
                  ].map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              </aside>
            </div>
          </Container>
        </section>

        <section className="section">
          <Container>
            <h2 className="display-m mb-16">Choose the build that fits.</h2>

            <ServiceRow
              reveal={false}
              title="GTM Foundation Build"
              best="Teams past founder-led selling that have not formalised the system yet. The CRM does not reflect how revenue moves, follow-up is inconsistent, and nobody can give you conversion rates by stage without pulling numbers by hand."
              scope={[
                'HubSpot contact, company and deal property architecture',
                'Lifecycle stage design matched to your actual funnel',
                'Pipeline setup with stage-specific exit criteria',
                'Lead ownership and routing rules',
                'Core dashboards: source-to-pipeline, stage conversion, deal velocity',
                'Workflow automation for routing, task creation and handoffs',
                'Full documentation of everything built',
              ]}
              outcome="A CRM your team trusts, a pipeline they can act on, and reporting that answers the questions leadership asks."
              delivery="10 days from kickoff"
              price="$4,500"
              diagram={<PipelineDiagram />}
            />

            <ServiceRow
              title="HubSpot Cleanup & RevOps Rebuild"
              best="Teams with HubSpot live that is no longer working: duplicate properties, broken workflows, lifecycle stages untouched since the original setup, dashboards nobody opens because nobody trusts them."
              scope={[
                'Full audit of the current portal structure before any changes',
                'Property consolidation and archive of redundant fields',
                'Workflow audit: what stays, what gets fixed, what gets cut',
                'Lifecycle stage and pipeline rebuild to match your current motion',
                'Reporting rebuild with dashboards that answer real questions',
                'Documentation of what changed and why',
              ]}
              outcome="A portal that reflects what is happening in the business, with guardrails so it stays clean."
              delivery="5 to 15 days depending on portal complexity"
              scoped
              utmContent="services_cleanup_scope"
              link={{ href: '/hubspot-cleanup', label: 'See HubSpot cleanup' }}
              diagram={<CleanupCompare />}
              flip
            />

            <ServiceRow
              title="Outbound Infrastructure Build"
              best="Teams that know outbound has to happen properly but have not built it. You have tried some version of cold email, the results were underwhelming, and you cannot tell if the problem was the list, the copy, the tooling or all three."
              scope={[
                'ICP definition and segmentation framework',
                'Clay enrichment workflow for signal-based lead building',
                'Apollo or Instantly sending infrastructure setup',
                'Multi-channel sequence architecture (email, plus LinkedIn where relevant)',
                'CRM integration so replies, statuses and next steps flow back into HubSpot automatically',
                'Reporting on open rate, reply rate, meetings booked and pipeline generated',
                'Full documentation and handover',
              ]}
              outcome="A working outbound system that generates pipeline inside your CRM, where the team can see it."
              delivery="10 to 15 days from kickoff"
              scoped
              utmContent="services_outbound_scope"
              diagram={<RoutingDiagram />}
            />

            <ServiceRow
              title="GTM Audit"
              best="Teams that are not sure what to fix first. You know the commercial system has problems but not whether the priority is the CRM, the outbound motion or the reporting."
              scope={[
                'Review of current CRM structure, lifecycle stages and pipeline',
                'Outbound motion audit: tooling, sequences, CRM connection',
                'Reporting and visibility assessment',
                'Prioritised fix list with clear sequencing',
                '60-minute working session to walk through the findings',
              ]}
              outcome="A clear map of what is broken, what to fix first and why, with a specific scope for whatever build makes sense next."
              price="$1,200"
              credit="The audit fee credits toward any build engagement booked within 30 days."
              diagram={<AuditScope />}
              flip
            />
          </Container>
        </section>

        <section className="section bg-[var(--mist)]">
          <Container>
            <div className="grid lg:grid-cols-12 gap-10 items-center" data-reveal>
              <div className="lg:col-span-5 min-w-0">
                <h2 className="display-m">Start with a cleanup</h2>
                <p className="mt-3 text-slate">
                  If the portal exists but the structure is messy, cleanup is usually the faster path: lifecycle stages, fields, workflows, reporting and ownership logic made usable again.
                </p>
                <p className="mt-5">
                  <Link href="/hubspot-cleanup" className="text-link">See HubSpot cleanup</Link>
                </p>
              </div>
              <div className="lg:col-span-7 min-w-0">
                <CleanupCompare />
              </div>
            </div>
          </Container>
        </section>

        <section className="section">
          <Container>
            <h2 className="display-m mb-10" data-reveal>Questions about the services</h2>
            <FaqList items={servicesFaqs} />
          </Container>
        </section>

        <CtaBand
          title="Not sure which one fits?"
          body="Book a discovery call and we will tell you whether you need an audit, a foundation build, a HubSpot rebuild or outbound infrastructure next."
          utmContent="services_cta"
        />
      </main>
      <Footer />
    </>
  );
}

function ServiceRow({
  title,
  best,
  scope,
  outcome,
  delivery,
  price,
  credit,
  scoped,
  utmContent,
  link,
  diagram,
  flip,
  reveal,
}: {
  title: string;
  best: string;
  scope: string[];
  outcome: string;
  delivery?: string;
  price?: string;
  credit?: string;
  scoped?: boolean;
  utmContent?: string;
  link?: { href: string; label: string };
  diagram: ReactNode;
  flip?: boolean;
  reveal?: boolean;
}) {
  return (
    <article
      className={`grid lg:grid-cols-12 gap-10 items-start mb-24 last:mb-0 ${flip ? '' : ''}`}
      {...(reveal === false ? {} : { 'data-reveal': true })}
    >
      <div className={`lg:col-span-6 min-w-0 ${flip ? 'lg:order-2' : ''}`}>
        <h3 className="title">{title}</h3>
        <p className="mt-3 best-for text-slate">
          <span className="font-medium text-ink">Best for: </span>
          {best}
        </p>
        <ul className="mt-5">
          {scope.map((item) => (
            <li key={item} className="check-row">
              <Check className="text-[var(--ok)] shrink-0 mt-0.5" size={16} strokeWidth={2} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-slate"><span className="font-medium text-ink">Outcome: </span>{outcome}</p>
        {delivery || price || scoped ? (
          <div className="service-meta-row">
            {delivery ? <p className="service-delivery">Delivery: {delivery}</p> : null}
            {price ? <p className="service-price">{price}</p> : null}
            {scoped ? (
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                <p className="service-price">Scoped on a quick call.</p>
                {utmContent ? <BookDiscoveryButton utmContent={utmContent} className="btn-link" /> : null}
              </div>
            ) : null}
          </div>
        ) : null}
        {credit ? <p className="mt-2 text-small">{credit}</p> : null}
        {link ? (
          <p className="mt-4">
            <Link href={link.href} className="text-link">{link.label}</Link>
          </p>
        ) : null}
      </div>
      <div className={`lg:col-span-6 min-w-0 ${flip ? 'lg:order-1' : ''}`}>{diagram}</div>
    </article>
  );
}
