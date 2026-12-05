import BookDiscoveryButton from './BookDiscoveryButton';
import { Container, Eyebrow } from './MarketingPrimitives';

const cards = [
  {
    title: 'No retainer',
    body: 'Fixed scope and fixed price, agreed before work starts.',
  },
  {
    title: 'No lock-in',
    body: 'Every property, workflow, sequence and dashboard belongs to you.',
  },
  {
    title: 'No black box',
    body: 'Documented, with a walkthrough for your team at handover.',
  },
];

export default function Testimonials() {
  return (
    <section className="section border-t border-line">
      <Container>
        <div data-reveal className="max-w-[40rem] mb-12">
          <Eyebrow>Ownership</Eyebrow>
          <h2 className="display-m">Everything we build sits in your accounts.</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8" data-stagger>
          {cards.map((card) => (
            <div key={card.title} className="border-t border-line pt-6">
              <h3 className="title">{card.title}</h3>
              <p className="mt-3 text-slate">{card.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-10" data-reveal>
          <BookDiscoveryButton utmContent="ownership_cta" />
        </div>
      </Container>
    </section>
  );
}
