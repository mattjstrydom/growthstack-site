import { Container } from './MarketingPrimitives';
import FaqList, { type FaqItem } from './FaqList';
import CtaBand from './CtaBand';

export const homeFaqs: { q: string; a: string }[] = [
  {
    q: 'What does GrowthStack do?',
    a: 'We build and rebuild the GTM operating layer for early-stage B2B teams: HubSpot setup, workflow automation, lead routing, outbound infrastructure and reporting. You get a documented system your team owns and can run without us.',
  },
  {
    q: 'Are you an outbound agency or a RevOps consultant?',
    a: 'Neither. We build and implement the system, then hand it over. We do not run your outbound campaigns month to month, and we do not stop at a recommendations deck. Think infrastructure contractor rather than agency retainer.',
  },
  {
    q: 'How long does it take?',
    a: 'A GTM foundation build takes 10 days from kickoff to handover. HubSpot cleanups take 5 to 15 days depending on the state of the portal. Outbound infrastructure builds take 10 to 15 days. We fix the scope before we start.',
  },
  {
    q: 'What does it cost?',
    a: 'Fixed scope and fixed price: $1,200 for a GTM audit, $4,500 for a GTM foundation build, $7,500 for foundation plus outbound, and $10,000 for the complete GTM system. There is no retainer unless you want ongoing support after the build. The full breakdown is on the How It Works page.',
  },
  {
    q: 'Do you only work in HubSpot?',
    a: 'HubSpot is the primary CRM we build on. Clay, Apollo, Instantly and n8n make up the surrounding stack. We choose based on what fits your motion and budget.',
  },
  {
    q: 'Our HubSpot is live but a mess. Can you fix it?',
    a: 'Yes. We audit what exists, decide what is worth keeping, and rebuild the structure properly instead of adding more on top of something broken.',
  },
  {
    q: 'Do we have to keep paying you after the build?',
    a: 'No. Everything sits in your accounts and is documented. Ongoing support after the build is optional and separate.',
  },
];

const items: FaqItem[] = homeFaqs.map((item) => ({ q: item.q, a: item.a }));

export default function FAQ() {
  return (
    <>
      <section className="section">
        <Container>
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 min-w-0 lg:sticky lg:top-[120px] self-start" data-reveal>
              <h2 className="display-m">Questions founders ask</h2>
            </div>
            <div className="lg:col-span-7 lg:col-start-6 min-w-0">
              <FaqList items={items} />
            </div>
          </div>
        </Container>
      </section>
      <CtaBand
        eyebrow="Next step"
        title="Book a 45-minute discovery call."
        body="We look at your CRM setup, pipeline flow, outbound motion and reporting, then tell you what to fix first. You leave with a clear view, whether you work with us or not."
        utmContent="homepage_cta"
        microcopy="No pitch deck. No generic audit report. A working session."
      />
    </>
  );
}
