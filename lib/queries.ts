/**
 * 🔥 Optimized Queries — Golden Yellow Tattoo
 *
 * Semua query database untuk landing page dan halaman publik.
 * Menggunakan caching layer dari lib/cache.ts.
 *
 * STRATEGI:
 * - React `cache()` → deduplikasi query dalam 1 render cycle
 * - `unstable_cache()` → cache di Data Cache Next.js (persisten)
 * - `revalidateTag()` → invalidasi cache setelah admin edit konten
 *
 * ANTI-PATTERN YANG DIHINDARI:
 * ❌ Fetch client-side untuk data landing page → menyebabkan flicker & SEO buruk
 * ❌ Query N+1 → tidak ada loop query dalam query
 * ❌ Default value kosong → gunakan data default di server sebelum kirim HTML
 * ❌ Multiple round-trip query → gunakan Promise.all untuk query independent
 */

import { prisma } from "@/lib/prisma";
import { cache, unstable_cache, CacheTags } from "@/lib/cache";

// ─── Types ────────────────────────────────────────────

export interface SiteSettings {
  site_title: string;
  site_description: string;
  site_keywords: string;
  favicon: string;
  navbar_logo: string;
  footer_logo: string;
  footer_text: string;
  footer_address: string;
  footer_email: string;
  footer_instagram: string;
  footer_tiktok: string;
  footer_whatsapp: string;
  footer_google_maps: string;
  [key: string]: string;
}

export interface HeroData {
  backgroundType: string;
  backgroundVideo: string | null;
  backgroundImage: string | null;
  label: string;
  labelColor: string;
  labelFont: string;
  headingLine1: string;
  headingLine2: string;
  headingColor: string;
  headingFont: string;
  descriptionLine1: string;
  descriptionLine2: string;
  descriptionColor: string;
  descriptionFont: string;
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText: string;
  secondaryButtonLink: string;
}

export interface AboutData {
  title: string;
  titleColor: string;
  titleFont: string;
  description: string;
  descriptionColor: string;
  descriptionFont: string;
  linkText: string;
  linkUrl: string;
  imageUrl: string;
  rating: number;
  reviewsLabel: string;
  reviewsText: string;
  reviewsLinkText: string;
  reviewsLinkUrl: string;
}

export interface AchievementItem {
  year: string;
  title: string;
  subtitle: string;
}

export interface AchievementsData {
  title: string;
  titleColor: string;
  titleFont: string;
  description?: string | null;
  descriptionColor?: string | null;
  descriptionFont?: string | null;
  items: AchievementItem[];
}

export interface PortfolioData {
  title: string;
  titleColor: string;
  titleFont: string;
  description: string;
  descriptionColor: string;
  descriptionFont: string;
  items: Record<string, unknown>[];
  primaryButtonText: string;
  primaryButtonLink: string;
}

export interface CTAData {
  title: string;
  titleColor: string;
  titleFont: string;
  description: string;
  descriptionColor: string;
  descriptionFont: string;
  buttonText: string;
  buttonLink: string;
  backgroundImage: string;
  backgroundColor: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQData {
  title: string;
  titleColor: string;
  titleFont: string;
  description: string;
  descriptionColor: string;
  descriptionFont: string;
  items: FAQItem[];
}

export interface StudioData {
  label: string;
  labelColor: string;
  labelFont: string;
  title: string;
  titleColor: string;
  titleFont: string;
  description: string;
  descriptionColor: string;
  descriptionFont: string;
  stats: { value: string; label: string }[];
}

export interface StatsData {
  title: string;
  titleColor: string;
  titleFont: string;
  items: { value: string; label: string }[];
}

export interface ConsultationData {
  title: string;
  titleColor: string;
  titleFont: string;
  description: string;
  descriptionColor: string;
  descriptionFont: string;
  buttonText: string;
  buttonLink: string;
  backgroundImage: string;
}

export interface LandingPageData {
  hero: HeroData | null;
  about: AboutData | null;
  achievements: AchievementsData | null;
  studio: StudioData | null;
  stats: StatsData | null;
  consultation: ConsultationData | null;
  portfolio: PortfolioData | null;
  cta: CTAData | null;
  faq: FAQData | null;
}

export interface PortfolioItemData {
  id: string;
  title: string;
  imageUrl: string;
  category: string | null;
  artist: string | null;
  createdAt: Date;
}

export interface ArtistData {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  image: string | null;
  instagram: string | null;
}

// ─── Site Settings ────────────────────────────────────

/**
 * Mengambil SEMUA Site Settings dalam 1 query.
 *
 * HANYA menggunakan React cache() (bukan unstable_cache) karena:
 * 1. Dipanggil di layout, harus fresh tiap request untuk menjaga konsistensi
 * 2. React cache() mencegah duplicate query dalam 1 render tree
 * 3. Jika langganan/unsubscribe berubah, perlu langsung ter-reflect
 *
 * Untuk invalidasi paksa: panggil revalidatePath("/", "layout") dari admin.
 *
 * TIDAK ADA DEFAULT VALUE — semua data berasal dari database.
 * Jika belum ada setting, akan mengembalikan objek kosong.
 */
export const getSiteSettings = cache(
  async (): Promise<SiteSettings> => {
    try {
      const settings = await prisma.siteSetting.findMany();
      const map: Record<string, string> = {};

      for (const s of settings) {
        map[s.key] = s.value;
      }

      return map as unknown as SiteSettings;
    } catch (error) {
      console.error("[getSiteSettings] Error:", error);
      return {} as unknown as SiteSettings;
    }
  }
);

// ─── Landing Page — Semua Section Sekaligus ───────────

/**
 * Query MENTAH (tanpa cache) untuk landing page.
 * Mengambil semua section dalam 1 database round-trip.
 *
 * 🚀 Optimasi:
 * - 1 query findMany() menggantikan N query findUnique()
 * - Promise.all tidak diperlukan karena data homogen (1 tabel)
 * - Semua section landing page disimpan sebagai row di SiteSetting
 *
 * TIDAK ADA DEFAULT VALUE — semua data berasal dari database.
 * Jika admin belum mengisi section, akan mengembalikan null.
 */
async function fetchLandingPageRaw(): Promise<LandingPageData> {
  try {
    const allSettings = await prisma.siteSetting.findMany();
    const settingsMap: Record<string, string> = {};

    for (const s of allSettings) {
      settingsMap[s.key] = s.value;
    }

    // Parse section JSON dari key landing_<section>
    const parseSection = (prefix: string): Record<string, unknown> | null => {
      const raw = settingsMap[`landing_${prefix}`];
      if (!raw) return null;
      try {
        return JSON.parse(raw) as Record<string, unknown>;
      } catch {
        return null;
      }
    };

    // Parse hero data — menggunakan key landing_hero (JSON) seperti section lainnya
    const hero = parseSection("hero") as unknown as HeroData | null;

    return {
      hero,
      about: parseSection("about") as unknown as AboutData | null,
      achievements: parseSection("achievements") as unknown as AchievementsData | null,
      studio: parseSection("studio") as unknown as StudioData | null,
      stats: parseSection("stats") as unknown as StatsData | null,
      consultation: parseSection("consultation") as unknown as ConsultationData | null,
      portfolio: parseSection("portfolio") as unknown as PortfolioData | null,
      cta: parseSection("cta") as unknown as CTAData | null,
      faq: parseSection("faq") as unknown as FAQData | null,
    };
  } catch (error) {
    console.error("[fetchLandingPageRaw] Error:", error);
    return {
      hero: null,
      about: null,
      achievements: null,
      studio: null,
      stats: null,
      consultation: null,
      portfolio: null,
      cta: null,
      faq: null,
    };
  }
}

/**
 * Landing page data dengan ISR cache (unstable_cache).
 *
 * Cache selama 1 jam (3600 detik) atau sampai admin invalidasi.
 * Tag: CacheTags.LANDING_PAGE → revalidateTag dari admin API.
 */
export const getLandingPage = cache(
  unstable_cache(
    fetchLandingPageRaw,
    ["landing-page", "v1"],
    {
      tags: [CacheTags.LANDING_PAGE, CacheTags.HERO],
      revalidate: 3600,
    }
  )
);

// ─── Single Section Query ─────────────────────────────

/**
 * Mengambil data untuk 1 section landing page saja.
 * Digunakan di admin preview atau public API.
 */
export const getLandingSection = cache(
  async (section: string): Promise<Record<string, unknown> | null> => {
    try {
      const setting = await prisma.siteSetting.findUnique({
        where: { key: `landing_${section}` },
      });
      if (!setting?.value) return null;
      try {
        return JSON.parse(setting.value) as Record<string, unknown>;
      } catch {
        return null;
      }
    } catch {
      return null;
    }
  }
);

// ─── Portfolio Section (public) ───────────────────────

async function fetchLatestPortfolios(): Promise<PortfolioItemData[]> {
  try {
    const items = await prisma.portfolioItem.findMany({
      take: 6,
      orderBy: { createdAt: "desc" },
      include: {
        portfolioCategory: { select: { name: true } },
        artist: { select: { name: true } },
      },
    });

    return items.map((item) => ({
      id: item.id,
      title: item.title,
      imageUrl: item.imageUrl,
      category: item.portfolioCategory?.name ?? null,
      artist: item.artist?.name ?? null,
      createdAt: item.createdAt,
    }));
  } catch (error) {
    console.error("[getLatestPortfolios] Error:", error);
    return [];
  }
}

export const getLatestPortfolios = cache(
  unstable_cache(
    fetchLatestPortfolios,
    ["latest-portfolios", "v1"],
    {
      tags: [CacheTags.PORTFOLIO],
      revalidate: 3600,
    }
  )
);

// ─── Artists (public) ─────────────────────────────────

async function fetchArtists(): Promise<ArtistData[]> {
  try {
    const artists = await prisma.artist.findMany({
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        specialty: true,
        bio: true,
        image: true,
      },
    });

    return artists.map((a) => ({
      ...a,
      instagram: null,
    }));
  } catch (error) {
    console.error("[getArtists] Error:", error);
    return [];
  }
}

export const getArtists = cache(
  unstable_cache(
    fetchArtists,
    ["artists", "v1"],
    {
      tags: [CacheTags.ARTISTS],
      revalidate: 3600,
    }
  )
);