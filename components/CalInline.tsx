'use client';

import { useEffect, useRef } from 'react';

type CalApi = {
  (...args: unknown[]): void;
};

declare global {
  interface Window {
    Cal?: ((...args: unknown[]) => void) & { ns?: Record<string, CalApi> };
  }
}

export default function CalInline({ utmContent }: { utmContent: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const calLink = `growthstackhq/discovery?utm_source=growthstackhq&utm_medium=website&utm_campaign=discovery_call&utm_content=${utmContent}`;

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

    let poll: number | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        io.disconnect();
        if (start()) return;
        poll = window.setInterval(() => {
          if (start() && poll) window.clearInterval(poll);
        }, 250);
        window.setTimeout(() => {
          if (poll) window.clearInterval(poll);
        }, 15000);
      },
      { rootMargin: '200px 0px' },
    );
    io.observe(host);
    return () => {
      io.disconnect();
      if (poll) window.clearInterval(poll);
    };
  }, [utmContent]);

  return (
    <figure className="ui-window cal-embed-window">
      <div className="ui-window-header">
        <p>Book a discovery call</p>
      </div>
      <div
        ref={hostRef}
        className="cal-inline-slot"
        data-cal-namespace="discovery"
        style={{ minHeight: 680, height: 680 }}
      />
    </figure>
  );
}
