'use client';

import { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';

interface Props {
  utmContent: string;
  className?: string;
  style?: CSSProperties;
  hoverStyle?: CSSProperties;
  children?: React.ReactNode;
}

export default function BookDiscoveryButton({
  utmContent,
  className,
  style,
  children,
}: Props) {
  const handleClick = () => {
    if (typeof window !== 'undefined') {
      const w = window as Window & { dataLayer?: unknown[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({
        event: 'cal_book_click',
        utm_content: utmContent,
        page_path: window.location.pathname,
      });
    }
  };

  const calLink = `growthstackhq/discovery?utm_source=growthstackhq&utm_medium=website&utm_campaign=discovery_call&utm_content=${utmContent}`;

  return (
    <button
      type="button"
      data-cal-link={calLink}
      data-cal-namespace="discovery"
      data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
      onClick={handleClick}
      className={className ?? 'btn-primary inline-flex items-center justify-center gap-2'}
      style={style}
    >
      {children ?? (
        <>
          Book a Discovery Call
          <ArrowRight className="btn-arrow" size={16} strokeWidth={2} aria-hidden="true" />
        </>
      )}
    </button>
  );
}
