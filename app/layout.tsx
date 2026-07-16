import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import { SiteSettingsProvider } from "@/lib/settings-context";
import { getSiteSettings, type SiteSettings } from "@/lib/queries";

// ─── Fonts ────────────────────────────────────────────
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

// ─── Dynamic Metadata ─────────────────────────────────
export async function generateMetadata(): Promise<Metadata> {
  const settings: SiteSettings = await getSiteSettings();

  return {
    title: {
      default: settings.site_title,
      template: `%s | ${settings.site_title}`,
    },
    description: settings.site_description,
    keywords: settings.site_keywords || undefined,
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
    ),
    icons: {
      icon: settings.favicon,
    },
    openGraph: {
      title: settings.site_title,
      description: settings.site_description,
      type: "website",
      locale: "en_US",
      siteName: "Golden Yellow Tattoo",
    },
    twitter: {
      card: "summary_large_image",
      title: settings.site_title,
      description: settings.site_description,
    },
  };
}

// ─── Root Layout ──────────────────────────────────────
/**
 * Root Layout — HANYA berisi elemen global.
 *
 * ❌ JANGAN pasang Navbar, Footer, atau PublicShell di sini.
 *    Itu tugas layout route group masing-masing:
 *    - app/(public)/layout.tsx  → Navbar + Footer publik
 *    - app/adminGoldenYellowTattoo/layout.tsx → Sidebar admin
 *
 * ✅ Site Settings difetch SEKALI dan di-inject via React Context
 *    (SiteSettingsProvider). Dengan begitu komponen client seperti
 *    Navbar bisa membaca settings tanpa client-side fetch.
 *
 * ✅ React cache() via deduplicate() di lib/queries.ts mencegah
 *    double-fetch saat generateMetadata() juga panggil getSiteSettings().
 */
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings: SiteSettings = await getSiteSettings();

  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-[#12100E] text-[#F5EFE6] antialiased" suppressHydrationWarning>
        <Providers>
          <SiteSettingsProvider settings={settings}>
            {children}
          </SiteSettingsProvider>
        </Providers>
      </body>
    </html>
  );
}