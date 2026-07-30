import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Tattoo Prices Bali | Costs and Booking Guide",
  description: "Understand the factors that shape tattoo prices in Bali, from size and placement to detail, artist time, and multi-session projects.",
  path: "/bali-tattoo-prices",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Tattoo Prices", path: "/bali-tattoo-prices" }])} />{children}</>;
}
