import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CtaBand from '@/components/CtaBand';
import { Container } from '@/components/MarketingPrimitives';
import { getPost, getAllSlugs, getRelatedPosts } from '@/lib/posts';
import { absoluteUrl, jsonLd, siteConfig } from '@/lib/site';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: `${post.title} | GrowthStack`,
    description: post.description,
    alternates: {
      canonical: absoluteUrl(`/blog/${slug}`),
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      url: absoluteUrl(`/blog/${slug}`),
      images: [
        {
          url: absoluteUrl(`/blog/${slug}/opengraph-image`),
          width: 1200,
          height: 630,
          alt: `${post.h1} preview image`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [absoluteUrl(`/blog/${slug}/twitter-image`)],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const relatedPosts = getRelatedPosts(slug);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.h1,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: absoluteUrl(`/blog/${slug}`),
    author: {
      '@type': 'Person',
      name: 'Matt Strydom',
      url: absoluteUrl('/about'),
      sameAs: ['https://www.linkedin.com/company/growthstack'],
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl(siteConfig.ogImage),
      },
    },
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: absoluteUrl('/blog') },
      { '@type': 'ListItem', position: 3, name: post.h1, item: absoluteUrl(`/blog/${slug}`) },
    ],
  };

  return (
    <>
      <Navigation />
      <main className="pt-nav">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(articleJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd) }} />

        <section className="bg-ink text-paper section">
          <Container className="max-w-[760px]">
            <Link href="/blog" className="text-small text-on-ink-muted hover:text-paper">
              Back to Blog
            </Link>
            <p className="text-label font-medium text-signal-soft mt-8">{post.category}</p>
            <p className="text-small text-on-ink-muted mt-2">
              {post.date} · {post.readTime}
            </p>
            <h1 className="display-l text-paper mt-4">{post.h1}</h1>
          </Container>
        </section>

        <article className="section bg-paper">
          <div
            className="post-body container-site"
            dangerouslySetInnerHTML={{ __html: post.body }}
          />
        </article>

        <CtaBand
          title="Ready to build a working GTM system?"
          body="GrowthStack helps early-stage B2B teams build HubSpot, pipeline, workflows, reporting, and activation into one usable commercial system. Book a discovery call to see if we're a fit."
          utmContent={`blog_post_${slug}`}
        />

        {relatedPosts.length > 0 && (
          <section className="section border-t border-line">
            <Container className="max-w-[800px]">
              <h2 className="display-m mb-8">Related guides</h2>
              <ul className="divide-y divide-line border-y border-line">
                {relatedPosts.map((relatedPost) => (
                  <li key={relatedPost.slug} className="py-5">
                    <p className="text-label font-medium text-faint">{relatedPost.category}</p>
                    <Link href={`/blog/${relatedPost.slug}`} className="title mt-1 inline-block hover:underline">
                      {relatedPost.h1}
                    </Link>
                    <p className="text-small mt-2">
                      {relatedPost.date} · {relatedPost.readTime}
                    </p>
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
