'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import BookDiscoveryButton from '@/components/BookDiscoveryButton';
import { Container, Eyebrow } from '@/components/MarketingPrimitives';
import { absoluteUrl, jsonLd } from '@/lib/site';

const callCovers = [
  'We ask how your GTM motion and CRM are set up.',
  'We identify the biggest gaps in pipeline, reporting or workflow design.',
  'If there is a fit, we outline the right first build and the next steps.',
];

export default function ContactPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'Contact', item: absoluteUrl('/contact') },
    ],
  };

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const response = await fetch('https://formspree.io/f/xjgpoggq', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) {
        throw new Error('Form submission failed');
      }
      setSubmitted(true);
    } catch {
      setSubmitError('Something went wrong. Please email hello@growthstackhq.com directly.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Navigation />
      <main className="pt-nav">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd) }} />

        <section className="section-hero">
          <Container className="max-w-[760px]">
            <Eyebrow>Contact</Eyebrow>
            <h1 className="display-l">Talk to us about your GTM setup.</h1>
            <p className="lead mt-5">
              The fastest route is a 45-minute discovery call. If you would rather write, email or use the form below. We reply within one business day.
            </p>
            <div className="mt-8">
              <BookDiscoveryButton utmContent="contact_hero" />
            </div>
          </Container>
        </section>

        <section className="section border-t border-line">
          <Container>
            <div className="grid lg:grid-cols-12 gap-12">
              <div className="lg:col-span-5">
                <h2 className="title">What happens on the call</h2>
                <ol className="mt-6 space-y-4">
                  {callCovers.map((item, i) => (
                    <li key={item} className="flex gap-3">
                      <span className="text-label font-medium text-faint w-8 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>

                <h3 className="title mt-12">Email us directly</h3>
                <p className="mt-3 text-slate">Prefer not to use a form? Email us and we will reply within one business day.</p>
                <a href="mailto:hello@growthstackhq.com" className="text-link inline-block mt-3">
                  hello@growthstackhq.com
                </a>

                <h3 className="title mt-12">What we can help with</h3>
                <p className="mt-3 text-slate">
                  HubSpot setup or cleanup, lifecycle stages, pipeline design, reporting, automations, handoffs and activation workflows for early-stage B2B teams.
                </p>
              </div>

              <div className="lg:col-span-7">
                <h2 className="title">Send us a message</h2>
                {submitted ? (
                  <div className="mt-6 rounded-[10px] border border-line bg-mist p-6">
                    <h3 className="title">Message sent</h3>
                    <p className="mt-2 text-slate">
                      We will be in touch within one business day. In the meantime you can read{' '}
                      <Link href="/blog" className="text-link">the blog</Link>.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                    <p className="text-slate">
                      Tell us about your company, your GTM motion and where the system feels messy. We will come to any call prepared.
                    </p>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="field-label" htmlFor="fname">First name *</label>
                        <input className="field-input" id="fname" name="first_name" required autoComplete="given-name" />
                      </div>
                      <div>
                        <label className="field-label" htmlFor="lname">Last name *</label>
                        <input className="field-input" id="lname" name="last_name" required autoComplete="family-name" />
                      </div>
                    </div>
                    <div>
                      <label className="field-label" htmlFor="email">Work email *</label>
                      <input className="field-input" id="email" name="email" type="email" required autoComplete="email" />
                    </div>
                    <div>
                      <label className="field-label" htmlFor="company">Company</label>
                      <input className="field-input" id="company" name="company" autoComplete="organization" />
                    </div>
                    <div>
                      <label className="field-label" htmlFor="stage">Funding stage</label>
                      <select className="field-input" id="stage" name="stage">
                        <option value="">Select stage...</option>
                        <option>Pre-seed / bootstrapped</option>
                        <option>Seed</option>
                        <option>Series A</option>
                        <option>Series B+</option>
                        <option>Not applicable</option>
                      </select>
                    </div>
                    <div>
                      <label className="field-label" htmlFor="message">What are you working on? *</label>
                      <textarea
                        className="field-input"
                        id="message"
                        name="message"
                        rows={5}
                        required
                        placeholder="Briefly describe your GTM setup, your HubSpot or CRM situation, and where pipeline or reporting feels broken right now."
                        style={{ resize: 'vertical', minHeight: '8rem' }}
                      />
                    </div>
                    <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />
                    <button type="submit" className="btn-primary" disabled={submitting}>
                      {submitting ? 'Sending…' : 'Send Message'}
                    </button>
                    <p className="text-small">We reply within one business day. No unsolicited follow-ups.</p>
                    {submitError ? <p className="field-error">{submitError}</p> : null}
                  </form>
                )}
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
