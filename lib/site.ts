export const siteConfig = {
  name: "GrowthStack",
  shortName: "GrowthStack",
  url: "https://www.growthstackhq.com",
  title: "GrowthStack | GTM Infrastructure for Early-Stage B2B Teams",
  description:
    "GrowthStack builds GTM infrastructure for early-stage B2B teams: HubSpot setup, workflow automation, outbound systems and CRM architecture. Fixed scope. 10-day delivery. You own everything.",
  email: "hello@growthstackhq.com",
  ogImage: "/opengraph-image",
  social: {
    x: "@growthstackhq",
  },
} as const;

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

export function jsonLd<T>(data: T) {
  return JSON.stringify(data).replace(/</g, "\u003c");
}

type MetaInput = {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  ogAlt?: string;
};

export function pageMeta({
  title,
  description,
  path,
  ogImage,
  ogAlt,
}: MetaInput) {
  const image = ogImage ?? siteConfig.ogImage;
  const twitterImage = image.replace("opengraph-image", "twitter-image");
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      title,
      description,
      url: absoluteUrl(path),
      images: [
        {
          url: absoluteUrl(image),
          width: 1200,
          height: 630,
          alt: ogAlt ?? `${title} preview image`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [absoluteUrl(twitterImage)],
    },
  };
}
