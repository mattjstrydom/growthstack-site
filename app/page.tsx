import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import TriggerCards from '@/components/TriggerCards';
import HowItWorks from '@/components/HowItWorks';
import Testimonials from '@/components/Testimonials';
import WhoItIsFor from '@/components/WhoItIsFor';
import FAQ, { homeFaqs } from '@/components/FAQ';
import Footer from '@/components/Footer';
import { jsonLd, pageMeta, siteConfig } from '@/lib/site';
import { faqJsonLd } from '@/components/FaqList';

export const metadata: Metadata = pageMeta({
  title: 'GTM Infrastructure for Early-Stage B2B | GrowthStack',
  description:
    'HubSpot setup, pipeline architecture, workflow automation and Clay enrichment for early-stage B2B teams. Fixed scope. 10-day delivery. You own everything.',
  path: '/',
});

export default function Home() {
  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.url,
  };

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'GTM Infrastructure for Early-Stage B2B',
    provider: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: 'Global',
    serviceType: [
      'HubSpot setup',
      'HubSpot RevOps',
      'Pipeline architecture',
      'Workflow automation',
      'Outbound systems',
    ],
    description: siteConfig.description,
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      lowPrice: '1200',
      highPrice: '10000',
      offerCount: '4',
    },
  };

  return (
    <>
      <Navigation />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(websiteJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(serviceJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd(homeFaqs)) }} />
        <Hero />
        <TriggerCards />
        <HowItWorks />
        <Testimonials />
        <WhoItIsFor />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
