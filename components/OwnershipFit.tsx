import { Check, X } from 'lucide-react';
import BookDiscoveryButton from './BookDiscoveryButton';
import { Container } from './MarketingPrimitives';

const cards = [
  { title: 'No retainer', body: 'Fixed scope and fixed price, agreed before work starts.' },
  { title: 'No lock-in', body: 'Every property, workflow, sequence and dashboard belongs to you.' },
  { title: 'No black box', body: 'Documented, with a walkthrough for your team at handover.' },
];

const handover = [
  'Documented HubSpot setup',
  'Routing and handoff rules',
  'Working dashboards',
  'Everything in your accounts',
];

const fit = [
  'You have product-market signal and some customers, but the commercial system is still informal.',
  'Founder-led sales is carrying too much.',
  'HubSpot is not set up right, or was set up by someone who has left.',
  'You want to own the system, not pay a retainer for someone to run it.',
];

const notFit = [
  'You are still finding your first customers.',
  'You have a mature RevOps function in-house.',
  'You want strategy slides, not implementation.',
  'You want a lead-gen vendor to run outbound for you with no systems work.',
];

export default function OwnershipFit() {
  return (
    <section className="section bg-paper">
      <Container>
        <div data-reveal className="max-w-[40rem] mb-12">
          <h2 className="display-m">Everything we build sits in your accounts.</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8" data-reveal>
          {cards.map((card) => (
            <div key={card.title} className="ownership-tile min-w-0">
              <h3 className="title">{card.title}</h3>
              <p className="mt-3 text-slate">{card.body}</p>
            </div>
          ))}
        </div>
        <ul className="mt-12 grid sm:grid-cols-2 gap-x-8">
          {handover.map((item) => (
            <li key={item} className="check-row">
              <Check className="text-[var(--ok)] shrink-0 mt-0.5" size={18} strokeWidth={2} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 mt-16" data-reveal>
          <div className="min-w-0">
            <h3 className="title">Good fit</h3>
            <ul className="fit-list mt-4">
              {fit.map((item) => (
                <li key={item}>
                  <Check className="text-[var(--ok)] shrink-0 mt-0.5" size={18} strokeWidth={2} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0">
            <h3 className="title">Not a fit</h3>
            <ul className="fit-list mt-4">
              {notFit.map((item) => (
                <li key={item}>
                  <X className="text-slate shrink-0 mt-0.5" size={18} strokeWidth={1.75} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-10 text-slate" data-reveal>
          Not sure which side you are on? The discovery call settles it, whether you work with us or not.
        </p>
        <div className="mt-6" data-reveal>
          <BookDiscoveryButton utmContent="ownership_cta" />
        </div>
      </Container>
    </section>
  );
}
