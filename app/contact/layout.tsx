import type { Metadata } from 'next';
import { pageMeta } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Contact GrowthStack | Book a Discovery Call',
  description:
    'Contact GrowthStack to discuss HubSpot setup, GTM systems, RevOps support, pipeline design, and activation for early-stage B2B teams.',
  path: '/contact',
});

export default function ContactLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
