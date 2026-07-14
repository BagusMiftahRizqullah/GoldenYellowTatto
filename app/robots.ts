import type { MetadataRoute } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://goldenyellowtattoo.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/adminGoldenYellowTattoo/",
          "/api/",
          "/blogs/preview/",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}