/**
 * 🏗️ Golden Yellow Tattoo — Strategi Caching
 *
 * File ini adalah pusat caching untuk seluruh aplikasi.
 * Kami menggunakan 3 layer caching Next.js:
 *
 * 1. React `cache()` — deduplikasi request dalam satu render cycle.
 *    Mencegah Prisma dipanggil berkali-kali untuk query yang sama
 *    dalam satu request HTTP.
 *
 * 2. `unstable_cache` — cache di Data Cache Next.js (persisten).
 *    Data disimpan di server dan bisa di-revalidate via tag/path.
 *    Sangat ideal untuk data CMS yang jarang berubah.
 *
 * 3. `revalidateTag` / `revalidatePath` — invalidasi cache on-demand.
 *    Dipanggil setelah admin selesai mengubah data (dari Route Handler
 *    atau Server Action).
 *
 * ─── Kapan menggunakan masing-masing ─────────────────────
 *
 * | Mekanisme          | Gunakan untuk                                        |
 * |--------------------|------------------------------------------------------|
 * | React cache()      | Query DB dalam request yang sama dipanggil >1x       |
 * | unstable_cache     | Data CMS yang jarang berubah (Settings, FAQ, dll)    |
 * | revalidateTag      | Invalidasi setelah admin edit konten spesifik        |
 * | revalidatePath     | Invalidasi seluruh halaman setelah perubahan besar   |
 *
 * ─── Tag standar ─────────────────────────────────────────
 *
 * Tag-tag ini digunakan secara konsisten di seluruh aplikasi:
 * - "site-settings"     : SiteSetting (tunggal untuk semua key)
 * - "hero"              : Hero section data
 * - "services"          : Services/Layanan
 * - "gallery"           : Gallery/Portfolio items
 * - "testimonials"      : Testimoni
 * - "faq"              : FAQ
 * - "landing-page"      : Semua data landing page (kasar)
 * - "artists"           : Artist
 * - "blogs"             : Blog posts
 */

import { cache } from "react";
import { unstable_cache } from "next/cache";
import { revalidateTag, revalidatePath } from "next/cache";

// ─── Re-export ──────────────────────────────────────────
export { cache, unstable_cache, revalidateTag, revalidatePath };

// ─── Konstanta Tag ──────────────────────────────────────
export const CacheTags = {
  SITE_SETTINGS: "site-settings",
  HERO: "hero",
  SERVICES: "services",
  GALLERY: "gallery",
  TESTIMONIALS: "testimonials",
  FAQ: "faq",
  LANDING_PAGE: "landing-page",
  ARTISTS: "artists",
  BLOGS: "blogs",
  BOOKINGS: "bookings",
  PORTFOLIO: "portfolio",
} as const;

// ─── Helper: Invalidate All Landing Page ────────────────
/**
 * Panggil ini dari admin Route Handler setelah perubahan
 * konten landing page disimpan.
 *
 * Contoh penggunaan di API route:
 * ```ts
 * import { invalidateAllLandingPage } from "@/lib/cache";
 *
 * export async function PUT() {
 *   // ... update data ...
 *   invalidateAllLandingPage();
 *   return NextResponse.json({ success: true });
 * }
 * ```
 */
export function invalidateAllLandingPage(): void {
  // Revalidate tag individual
  revalidateTag(CacheTags.SITE_SETTINGS, "page");
  revalidateTag(CacheTags.HERO, "page");
  revalidateTag(CacheTags.SERVICES, "page");
  revalidateTag(CacheTags.GALLERY, "page");
  revalidateTag(CacheTags.TESTIMONIALS, "page");
  revalidateTag(CacheTags.FAQ, "page");
  revalidateTag(CacheTags.LANDING_PAGE, "page");
  revalidateTag(CacheTags.ARTISTS, "page");
  revalidateTag(CacheTags.PORTFOLIO, "page");

  // Revalidate path untuk halaman yang terpengaruh
  revalidatePath("/", "layout");
}

// ─── Helper: Invalidate Specific ────────────────────────
export function invalidateSettings(): void {
  revalidateTag(CacheTags.SITE_SETTINGS, "page");
  revalidatePath("/", "layout");
}

export function invalidateHero(): void {
  revalidateTag(CacheTags.HERO, "page");
  revalidateTag(CacheTags.LANDING_PAGE, "page");
  revalidatePath("/", "page");
}

// ─── Revalidation Time Constants ────────────────────────
/**
 * Durasi revalidate untuk masing-masing tipe data.
 * Makin jarang berubah, makin lama durasinya.
 */
export const RevalidateTime = {
  /** Site Settings — 1 jam */
  SETTINGS: 3600,
  /** Landing page sections — 30 menit */
  LANDING_PAGE: 1800,
  /** Hero — 15 menit (lebih sering berubah untuk campaign) */
  HERO: 900,
  /** Blog — 5 menit */
  BLOG: 300,
  /** Portfolio / Gallery — 10 menit */
  PORTFOLIO: 600,
  /** FAQ — 1 jam */
  FAQ: 3600,
  /** Artists — 30 menit */
  ARTISTS: 1800,
} as const;