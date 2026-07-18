import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

const SITE_URL =
  process.env.NEXT_PUBLIC_BASE_URL || "https://www.goldenyellowtattoo.com";

// Static halaman yang selalu ada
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
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let blogUrls: MetadataRoute.Sitemap = [];
  let artistUrls: MetadataRoute.Sitemap = [];
  let portfolioUrls: MetadataRoute.Sitemap = [];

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
  } catch {
    // Prisma client mungkin belum siap saat build, skip dynamic URLs
    console.warn("Gagal fetch blogs untuk sitemap, lewati.");
  }

  try {
    const artists = await prisma.artist.findMany({
      select: { id: true, updatedAt: true },
      orderBy: { updatedAt: "desc" },
    });
    artistUrls = artists.map((artist) => ({
      url: `${SITE_URL}/artists/${artist.id}`,
      lastModified: artist.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    }));
  } catch {
    console.warn("Gagal fetch artists untuk sitemap, lewati.");
  }

  try {
    const portfolios = await prisma.portfolioItem.findMany({
      select: { id: true, updatedAt: true },
      orderBy: { updatedAt: "desc" },
    });
    portfolioUrls = portfolios.map((item) => ({
      url: `${SITE_URL}/portfolio/${item.id}`,
      lastModified: item.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    }));
  } catch {
    console.warn("Gagal fetch portfolios untuk sitemap, lewati.");
  }

  return [...staticPages, ...blogUrls, ...artistUrls, ...portfolioUrls];
}