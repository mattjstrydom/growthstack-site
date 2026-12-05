import { Check, X } from 'lucide-react';
import BookDiscoveryButton from './BookDiscoveryButton';
import { Container, Eyebrow } from './MarketingPrimitives';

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

export default function WhoItIsFor() {
  return (
    <section className="section border-t border-line">
      <Container>
        <div data-reveal className="max-w-[40rem] mb-12">
          <Eyebrow>Who it&apos;s for</Eyebrow>
          <h2 className="display-m">Built for post-seed and Series A teams.</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16" data-stagger>
          <div>
            <h3 className="fit-border title">Good fit</h3>
            <ul className="mt-6 space-y-4">
              {fit.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="text-slate shrink-0 mt-0.5" size={20} strokeWidth={1.75} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="fit-border title">Not a fit</h3>
            <ul className="mt-6 space-y-4">
              {notFit.map((item) => (
                <li key={item} className="flex gap-3">
                  <X className="text-slate shrink-0 mt-0.5" size={20} strokeWidth={1.75} aria-hidden="true" />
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
          <BookDiscoveryButton utmContent="who_its_for_cta" />
        </div>
      </Container>
    </section>
  );
}
