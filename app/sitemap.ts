import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

// Gunakan SITE_URL (tanpa NEXT_PUBLIC_) agar di-read di runtime, bukan build time
const SITE_URL =
  process.env.SITE_URL ||
  process.env.NEXT_PUBLIC_BASE_URL ||
  "https://goldenyellowtattoo.com";

// Static page yang selalu ada
const staticPages: MetadataRoute.Sitemap = [
  {
    url: SITE_URL,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 1,
  },
  {
    url: `${SITE_URL}/about`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  },
  {
    url: `${SITE_URL}/artists`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/portfolio`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  },
  {
    url: `${SITE_URL}/studio`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/process`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  },
  {
    url: `${SITE_URL}/blogs`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  },
  {
    url: `${SITE_URL}/contact`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  },
  {
    url: `${SITE_URL}/booking`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  },
  {
    url: `${SITE_URL}/tattoo-bali`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  },
  {
    url: `${SITE_URL}/fine-line-tattoo-bali`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  },
  {
    url: `${SITE_URL}/realism-tattoo-bali`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  },
  {
    url: `${SITE_URL}/tattoo-seminyak`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  },
  {
    url: `${SITE_URL}/tattoo-canggu`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  },
  {
    url: `${SITE_URL}/bali-tattoo-prices`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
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
