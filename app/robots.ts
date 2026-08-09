import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const protectedPaths = [
    "/adminGoldenYellowTattoo",
    "/api/",
    "/blogs/preview",
  ];

  const publicCrawlerRule = (userAgent: string) => ({
    userAgent,
    allow: ["/", "/api/media/proxy/"],
    disallow: protectedPaths,
  });

  return {
    rules: [
      publicCrawlerRule("Googlebot"),
      publicCrawlerRule("Bingbot"),
      publicCrawlerRule("OAI-SearchBot"),
      publicCrawlerRule("ChatGPT-User"),
      {
        userAgent: "GPTBot",
        disallow: "/",
      },
      publicCrawlerRule("PerplexityBot"),
      publicCrawlerRule("Perplexity-User"),
      publicCrawlerRule("*"),
    ],
    sitemap: [
      `${SITE_URL}/sitemap.xml`,
      `${SITE_URL}/video-sitemap.xml`,
    ],
  };
}
