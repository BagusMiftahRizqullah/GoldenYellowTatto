import type { Metadata } from "next";

export const SITE_URL = "https://goldenyellowtattoo.com";
export const SITE_NAME = "Golden Yellow Tattoo";
export const SITE_DESCRIPTION =
  "Premium custom tattoo studio in Seminyak, Bali, specializing in fine line, realism, blackwork, Japanese, minimalist, and custom tattoo work.";

export const HERO_VIDEO = {
  name: "Golden Yellow Tattoo Studio Experience in Bali",
  description:
    "See the tattooing experience and artistry at Golden Yellow Tattoo, a premium custom tattoo studio in Bali.",
  contentUrl: `${SITE_URL}/hero-video.mp4`,
  thumbnailUrl: `${SITE_URL}/hero-video-thumbnail.webp`,
  uploadDate: "2026-07-04T21:07:25+08:00",
  duration: "PT10S",
} as const;

export function heroVideoSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${SITE_URL}/#hero-video`,
    name: HERO_VIDEO.name,
    description: HERO_VIDEO.description,
    thumbnailUrl: HERO_VIDEO.thumbnailUrl,
    uploadDate: HERO_VIDEO.uploadDate,
    duration: HERO_VIDEO.duration,
    contentUrl: HERO_VIDEO.contentUrl,
    url: SITE_URL,
  };
}

export function pageMetadata({
  title,
  description,
  path,
  image = "/hero-bg.webp",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const canonical = path === "/" ? SITE_URL : `${SITE_URL}${path}`;

  return {
    title,
    description,
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    alternates: { canonical },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      title,
      description,
      url: canonical,
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  const current = items[items.length - 1];
  const currentUrl = current.path === "/" ? SITE_URL : `${SITE_URL}${current.path}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${currentUrl}#webpage`,
        url: currentUrl,
        name: current.name,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#business` },
        inLanguage: "en",
        breadcrumb: { "@id": `${currentUrl}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${currentUrl}#breadcrumb`,
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
        })),
      },
    ],
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    inLanguage: "en",
    publisher: { "@id": `${SITE_URL}/#business` },
  };
}
