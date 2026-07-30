import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Golden Yellow Tattoo | Bali Tattoo Studio",
  description: "Meet the team and discover the story, values, and tattoo artistry behind Golden Yellow Tattoo in Seminyak, Bali.",
  path: "/about",
  image: "/about-us.webp",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />{children}</>;
}
