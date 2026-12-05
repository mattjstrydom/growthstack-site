import Link from 'next/link';
import BookDiscoveryButton from './BookDiscoveryButton';
import { Container } from './MarketingPrimitives';
import { DealBoard, ToolLogoStrip } from './Diagrams';

const lead =
  'For early-stage B2B teams whose deals still sit in inboxes and whose follow-up depends on who remembers. We structure your HubSpot, automate routing and handoffs, and build the reports that show what is in the pipeline. Fixed scope. Fixed price. You own everything.';

const toolsSentence =
  'HubSpot is the core. Clay, Apollo, Instantly and n8n sit around it when the scope calls for them. Everything lives in your accounts.';

export default function Hero() {
  return (
    <section
      data-hero
      className="section-hero pt-[calc(var(--space-nav)+32px)] pb-14 lg:pt-[calc(var(--space-nav)+72px)] lg:pb-24"
    >
      <Container>
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-6 min-w-0">
            <h1 className="display-xl hero-anim-h1">
              A pipeline your whole team can see. Built in HubSpot in 10 days.
            </h1>
            <p className="lead mt-5 lg:mt-6 hidden lg:block hero-anim-lead">{lead}</p>
            <div className="mt-6 lg:mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 hero-anim-cta">
              <BookDiscoveryButton utmContent="homepage_hero" />
              <Link href="/how-it-works#pricing" className="text-link inline-flex items-center min-h-11">
                See pricing
              </Link>
            </div>
            <p className="mt-3 meta text-ink hero-anim-cta">
              45 minutes. No pitch deck. You leave knowing what to fix first.
            </p>
          </div>
          <div className="lg:col-span-6 min-w-0">
            <DealBoard />
          </div>
          <p className="lead lg:hidden min-w-0 lg:col-span-12">{lead}</p>
        </div>
        <div className="mt-14 lg:mt-14">
          <ToolLogoStrip sentence={toolsSentence} />
        </div>
      </Container>
    </section>
  );
}
