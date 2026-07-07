import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import PublicShell from "@/components/PublicShell";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const cormorant = Cormorant_Garamond({ 
  subsets: ["latin"], 
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant' 
});

export const metadata: Metadata = {
  title: "Golden Yellow Tattoo | Premium Studio in Canggu, Bali",
  description: "Experience premium tattoo artistry at Golden Yellow Tattoo in Canggu, Bali. Specializing in fine line, realism, and custom designs since 2015.",
  metadataBase: new URL('https://www.goldenyellowtattoo.com'),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/icon.webp',
    apple: '/icon.webp',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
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
