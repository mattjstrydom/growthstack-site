'use client';

import { useEffect, useRef, useState } from 'react';

type CalApi = {
  (...args: unknown[]): void;
};

declare global {
  interface Window {
    Cal?: ((...args: unknown[]) => void) & { ns?: Record<string, CalApi> };
  }
}

export function calBookingUrl(utmContent: string) {
  const q = `utm_source=growthstackhq&utm_medium=website&utm_campaign=discovery_call&utm_content=${utmContent}`;
  return `https://cal.com/growthstackhq/discovery?${q}`;
}

export default function CalInline({ utmContent }: { utmContent: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const [ready, setReady] = useState(false);
  const href = calBookingUrl(utmContent);

  useEffect(() => {
    const host = hostRef.current;
    const frame = frameRef.current;
    if (!host || !frame) return;

    const calLink = `growthstackhq/discovery?utm_source=growthstackhq&utm_medium=website&utm_campaign=discovery_call&utm_content=${utmContent}`;

    const markReady = () => {
      if (host.querySelector('iframe')) setReady(true);
    };

    const start = () => {
      if (started.current) return true;
      const api = window.Cal?.ns?.discovery;
      if (!api) return false;
      started.current = true;
      api('inline', {
        elementOrSelector: host,
        calLink,
        config: { layout: 'month_view', useSlotsViewOnSmallScreen: 'true' },
      });
      return true;
    };

    const mo = new MutationObserver(markReady);
    mo.observe(host, { childList: true, subtree: true });

    let poll: number | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        io.disconnect();
        if (start()) {
          markReady();
          return;
        }
        poll = window.setInterval(() => {
          if (start() && poll) {
            window.clearInterval(poll);
            markReady();
          }
        }, 250);
        window.setTimeout(() => {
          if (poll) window.clearInterval(poll);
        }, 15000);
      },
      { rootMargin: '200px 0px' },
    );
    io.observe(frame);
    return () => {
      io.disconnect();
      mo.disconnect();
      if (poll) window.clearInterval(poll);
    };
  }, [utmContent]);

  return (
    <figure className="ui-window cal-embed-window" id="book-a-call">
      <div className="ui-window-header">
        <p>Book a discovery call</p>
      </div>
      <div ref={frameRef} className={`cal-frame${ready ? ' is-ready' : ''}`}>
        <div className="cal-fallback">
          <div className="cal-loading-dots cal-loading" aria-hidden="true" />
          <p className="cal-loading">Loading the calendar…</p>
          <a className="text-link" href={href}>
            Book a 45-minute call
          </a>
        </div>
        <div
          ref={hostRef}
          className="cal-inline-slot"
          data-cal-namespace="discovery"
          style={{ minHeight: 680, height: 680 }}
        />
      </div>
    </figure>
  );
}
