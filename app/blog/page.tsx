import type { Metadata } from 'next';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CtaBand from '@/components/CtaBand';
import { Container, Eyebrow } from '@/components/MarketingPrimitives';
import { posts } from '@/lib/posts';
import { pageMeta } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'HubSpot, RevOps & GTM Guides for B2B Startups | GrowthStack',
  description:
    'Practical guides on HubSpot setup, CRM structure, RevOps, outbound activation, and GTM systems for early-stage B2B startups.',
  path: '/blog',
});

function parseDate(d: string): number {
  const t = Date.parse(d);
  return Number.isNaN(t) ? 0 : t;
}

export default function BlogPage() {
  const sorted = [...posts].sort((a, b) => parseDate(b.date) - parseDate(a.date));

  return (
    <>
      <Navigation />
      <main className="pt-nav">
        <section className="section-hero">
          <Container className="max-w-[800px]">
            <Eyebrow>Resources</Eyebrow>
            <h1 className="display-l">HubSpot, RevOps and outbound guides for early-stage B2B.</h1>
            <p className="lead mt-5">
              Practical guides on HubSpot setup, CRM structure, RevOps, outbound and GTM systems for teams building a repeatable revenue motion.
            </p>
          </Container>
        </section>

        <section className="section border-t border-line pt-0">
          <Container className="max-w-[800px]">
            <ul>
              {sorted.map((post) => (
                <li key={post.slug} className="border-t border-line py-8">
                  <p className="text-label font-medium text-faint">{post.category}</p>
                  <h2 className="title mt-2">
                    <Link href={`/blog/${post.slug}`} className="hover:underline">
                      {post.h1}
                    </Link>
                  </h2>
                  <p className="mt-2 text-slate">{post.lede.slice(0, 140)}</p>
                  <p className="mt-3 text-small">
                    {post.date} · {post.readTime}
                  </p>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <CtaBand
          title="Want this built for you?"
          body="If the guides describe your CRM, book a discovery call and we will tell you what to fix first."
          utmContent="blog_index_cta"
        />
      </main>
      <Footer />
    </>
  );
}
