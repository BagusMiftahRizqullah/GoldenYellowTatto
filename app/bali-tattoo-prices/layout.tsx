import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bali Tattoo Prices 2026: Cost by Size | Golden Yellow Tattoo",
  description: "How much is a tattoo in Bali? Small tattoos from AUD 120, half sleeves from AUD 800, full sleeves from AUD 2,000. Size-by-size price guide from a Seminyak studio.",
  path: "/bali-tattoo-prices",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Tattoo Prices", path: "/bali-tattoo-prices" }])} />{children}</>;
}
