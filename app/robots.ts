import type { MetadataRoute } from "next";

// Gunakan SITE_URL (tanpa NEXT_PUBLIC_) agar di-read di runtime, bukan build time
const SITE_URL =
  process.env.SITE_URL ||
  process.env.NEXT_PUBLIC_BASE_URL ||
  "https://www.goldenyellowtattoo.com";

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