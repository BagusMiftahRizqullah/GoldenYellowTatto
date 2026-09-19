import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/seo";

const STATIC_LAST_MODIFIED = new Date("2026-07-30T00:00:00+08:00");

// Static page yang selalu ada
const staticPages: MetadataRoute.Sitemap = [
  {
    url: SITE_URL,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: 1,
  },
  {
    url: `${SITE_URL}/about`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  },
  {
    url: `${SITE_URL}/artists`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/portfolio`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  },
  {
    url: `${SITE_URL}/studio`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/process`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  },
  {
    url: `${SITE_URL}/blogs`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  },
  {
    url: `${SITE_URL}/contact`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  },
  {
    url: `${SITE_URL}/booking`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/fine-line-tattoo-bali`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  },
  {
    url: `${SITE_URL}/realism-tattoo-bali`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  },
  {
    url: `${SITE_URL}/tattoo-seminyak`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  },
  {
    url: `${SITE_URL}/tattoo-canggu`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  },
  {
    url: `${SITE_URL}/bali-tattoo-prices`,
    lastModified: new Date("2026-09-20T00:00:00+08:00"),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  },
  {
    url: `${SITE_URL}/privacy-policy`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "yearly" as const,
    priority: 0.2,
  },
  {
    url: `${SITE_URL}/terms-of-service`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "yearly" as const,
    priority: 0.2,
  },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let blogUrls: MetadataRoute.Sitemap = [];

  try {
    const blogs = await prisma.blog.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true },
      orderBy: { updatedAt: "desc" },
    });
    blogUrls = blogs.map((blog) => ({
      url: `${SITE_URL}/blogs/${blog.slug}`,
      lastModified: blog.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

    // Page bali-tattoo-prices bisa diupdate lastModified-nya kalau ada perubahan
    // Untuk sekarang menggunakan lastModified statis yang didefinisikan di staticPages
  } catch {
    // Prisma client mungkin belum siap saat build, skip dynamic URLs
    console.warn("Failed to fetch blog posts for the sitemap; skipping them.");
  }

  return [...staticPages, ...blogUrls];
}
