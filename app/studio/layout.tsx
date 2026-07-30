import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Tattoo Studio Seminyak | Golden Yellow Tattoo Bali",
  description: "Explore Golden Yellow Tattoo's Seminyak studio, consultation experience, equipment, and approach to client comfort and hygiene.",
  path: "/studio",
  image: "/bg-about-us.webp",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Studio", path: "/studio" }])} />{children}</>;
}
