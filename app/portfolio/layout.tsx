import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Tattoo Portfolio Bali | Golden Yellow Artists",
  description: "Explore original fine line, realism, blackwork, Japanese, and custom tattoos created by Golden Yellow Tattoo artists in Bali.",
  path: "/portfolio",
  image: "/1tatoexample.webp",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }])} />{children}</>;
}
