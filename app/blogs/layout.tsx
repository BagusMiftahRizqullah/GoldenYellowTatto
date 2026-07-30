import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bali Tattoo Guides and Aftercare | Golden Yellow",
  description: "Read practical Bali tattoo guides, style inspiration, preparation tips, and aftercare advice from Golden Yellow Tattoo.",
  path: "/blogs",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Blog", path: "/blogs" }])} />{children}</>;
}
