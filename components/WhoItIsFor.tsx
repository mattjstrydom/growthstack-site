'use client';

import BookDiscoveryButton from './BookDiscoveryButton';
import { Eyebrow, primaryButtonHoverStyle, primaryButtonStyle } from './MarketingPrimitives';

export default function WhoItIsFor() {
  return (
    <>
      <section
        id="about"
        style={{
          background: '#FDFAF6',
          borderTop: '1px solid #EAE4DB',
          borderBottom: '1px solid #EAE4DB',
          padding: '72px 0',
        }}
      >
        <div className="max-w-[1100px] mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <div className="mb-3">
              <Eyebrow subtle>Who It&apos;s For</Eyebrow>
            </div>
            <h2
              className="font-bold text-[#1A1A1A]"
              style={{
                fontSize: 'clamp(1.875rem,3.5vw,3rem)',
                fontWeight: 700,
                lineHeight: 1.2,
              }}
            >
              This works for a specific kind of team.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
            <div
              className="rounded-2xl"
              style={{
                background: '#FFFFFF',
                border: '1px solid #ECE2D4',
                padding: '24px 22px',
                boxShadow: '0 10px 28px rgba(23, 32, 51, 0.04)',
              }}
            >
              <h4
                className="font-bold uppercase tracking-[0.08em] mb-4 pb-3"
                style={{
                  fontSize: '0.75rem',
                  color: '#F15A24',
                  borderBottom: '2px solid #F15A24',
                }}
              >
                Good fit
              </h4>
              <p style={{ fontSize: '0.9375rem', color: '#1A1A1A', lineHeight: 1.75, margin: 0 }}>
                You&apos;re post-seed or at Series A. You have product-market signal
                and some customers, but the commercial system is still informal.
                Founder-led sales is carrying too much. You know outbound needs to
                happen properly but haven&apos;t had the bandwidth to build it.
                HubSpot is either not set up right or set up by someone who&apos;s no
                longer there. You want to own the system — not pay a retainer for
                someone to run it for you indefinitely.
              </p>
            </div>

            <div
              className="rounded-2xl"
              style={{
                background: '#FFFFFF',
                border: '1px solid #ECE2D4',
                padding: '24px 22px',
                boxShadow: '0 10px 28px rgba(23, 32, 51, 0.04)',
              }}
            >
              <h4
                className="font-bold uppercase tracking-[0.08em] mb-4 pb-3"
                style={{
                  fontSize: '0.75rem',
                  color: '#888888',
                  borderBottom: '2px solid #ECE2D4',
                }}
              >
                Not a fit
              </h4>
              <p style={{ fontSize: '0.9375rem', color: '#4A4A4A', lineHeight: 1.75, margin: 0 }}>
                You&apos;re still finding your first customers. You have a mature
                RevOps function in-house. You want strategy slides and
                recommendations, not implementation. You&apos;re looking for a pure
                lead-gen vendor who runs outbound campaigns for you with no systems
                work involved.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div style={{ background: '#FDFAF6', padding: '0 0 56px' }}>
        <div className="max-w-[1100px] mx-auto px-6 lg:px-8">
          <div
            style={{
              borderLeft: '4px solid #F15A24',
              padding: '20px 0 20px 24px',
            }}
          >
            <p style={{ fontSize: '1rem', color: '#4A4A4A', marginBottom: '16px', lineHeight: 1.65 }}>
              If this sounds like your team, a 45-minute discovery call is the right next step.
              You&apos;ll leave with a clear picture of what needs fixing — whether you work with us or not.
            </p>
            <BookDiscoveryButton
              utmContent="who_its_for_cta"
              className="inline-flex items-center gap-2 text-white font-semibold rounded-lg cursor-pointer transition-all"
              style={primaryButtonStyle}
              hoverStyle={primaryButtonHoverStyle}
            >
              Book a Discovery Call
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </BookDiscoveryButton>
          </div>
        </div>
      </div>
    </>
  );
}
