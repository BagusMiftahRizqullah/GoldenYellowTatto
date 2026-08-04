import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";
import PublicShell from "@/components/PublicShell";
import { prisma } from "@/lib/prisma";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, SITE_DESCRIPTION, SITE_NAME, SITE_URL, websiteSchema } from "@/lib/seo";
async function getSiteSettings(): Promise<Record<string, string>> {
  try {
    const settings = await prisma.siteSetting.findMany();
    const map: Record<string, string> = {};
    for (const s of settings) {
      map[s.key] = s.value;
    }
    return map;
  } catch {
    return {};
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();

  const title = settings.site_title || "Tattoo Bali | Premium Tattoo Studio - Golden Yellow";
  const description = settings.site_description || "Book custom tattoos in Seminyak, Bali with experienced fine line, realism, blackwork, Japanese and minimalist artists. View portfolios and consult today.";
  const keywords = settings.site_keywords || "";
  const faviconApiPath = "/api/favicon";

  const meta: Metadata = {
    ...pageMetadata({ title, description, path: "/" }),
    title,
    description,
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: "Tattoo studio",
    other: {
      "geo.region": "ID-BA",
      "geo.placename": "Seminyak, Bali",
    },
    icons: {
      icon: [
        { url: faviconApiPath, sizes: "16x16 32x32 48x48", type: "image/x-icon" },
        { url: "/favicon.ico", sizes: "16x16 32x32", type: "image/x-icon" },
      ],
      apple: "/apple-touch-icon.png",
    },
  };

  if (keywords) {
    (meta as Record<string, unknown>).keywords = keywords;
  }

  return meta;
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();
  const whatsapp = (settings.footer_whatsapp || "6282111445704").replace(/[^0-9]/g, "");
  const businessSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["TattooParlor", "Organization"],
    "@id": `${SITE_URL}/#business`,
    name: "Golden Yellow Tattoo",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.webp`,
    image: `${SITE_URL}/hero-bg.webp`,
    email: settings.footer_email || "hello@goldenyellowtattoo.com",
    telephone: whatsapp ? `+${whatsapp}` : undefined,
    address: settings.footer_address || undefined,
    areaServed: ["Seminyak", "Canggu", "Bali"],
    priceRange: "$$$",
    knowsAbout: [
      "Fine line tattoos",
      "Realism tattoos",
      "Blackwork tattoos",
      "Japanese tattoos",
      "Minimalist tattoos",
      "Tattoo aftercare",
    ],
    sameAs: [settings.footer_instagram || "https://www.instagram.com/goldenyellow_bali/", settings.footer_tiktok, settings.footer_google_maps].filter(Boolean),
  };

  return (
    <html lang="en" className="scroll-smooth">
      <body suppressHydrationWarning className="font-sans bg-[#ede8e1] text-[#1A1A1A] antialiased">
        <Providers>
          <JsonLd data={businessSchema} />
          <JsonLd data={websiteSchema()} />
          <PublicShell initialSettings={settings}>
            {children}
          </PublicShell>
        </Providers>
      </body>
    </html>
  );
}
