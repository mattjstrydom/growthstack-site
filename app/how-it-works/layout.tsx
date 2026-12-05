import type { Metadata } from 'next';
import { pageMeta } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'How GrowthStack Works: GTM Build in 10 Days | GrowthStack',
  description:
    'GrowthStack builds GTM infrastructure for early-stage B2B teams in 10 days. Fixed scope, fixed price, full handover. See the process, timeline and pricing.',
  path: '/how-it-works',
});

export default function HowItWorksLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
