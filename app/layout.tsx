import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import PublicShell from "@/components/PublicShell";
import { prisma } from "@/lib/prisma";
const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant'
});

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

  const title = settings.site_title || "Golden Yellow Tattoo | Premium Studio in Canggu, Bali";
  const description = settings.site_description || "Experience premium tattoo artistry at Golden Yellow Tattoo in Canggu, Bali. Specializing in fine line, realism, and custom designs since 2015.";
  const keywords = settings.site_keywords || "";
  const faviconApiPath = "/api/favicon";

  const meta: Metadata = {
    title,
    description,
    metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://goldenyellowtattoo.com"),
    alternates: {
      canonical: "/",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Preload 4 gambar default portfolio agar langsung tersedia di cache — above the fold di desktop */}
        <link rel="preload" href="/default-porto/tato1.webp" as="image" type="image/webp" fetchPriority="high" />
        <link rel="preload" href="/default-porto/tato2.webp" as="image" type="image/webp" fetchPriority="high" />
        <link rel="preload" href="/default-porto/tato3.webp" as="image" type="image/webp" fetchPriority="high" />
        <link rel="preload" href="/default-porto/tato4.webp" as="image" type="image/webp" fetchPriority="high" />
      </head>
      <body suppressHydrationWarning className={`${inter.variable} ${cormorant.variable} font-sans bg-[#ede8e1] text-[#1A1A1A] antialiased`}>
        <Providers>
          <PublicShell>
            {children}
          </PublicShell>
        </Providers>
      </body>
    </html>
  );
}
