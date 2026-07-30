import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Tattoo Artists Bali | Meet the Golden Yellow Team",
  description: "Meet Golden Yellow Tattoo artists in Bali and explore their specialties, biographies, and original tattoo portfolios.",
  path: "/artists",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Artists", path: "/artists" }])} />{children}</>;
}
