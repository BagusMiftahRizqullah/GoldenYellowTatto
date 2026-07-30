import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Tattoo Process and Aftercare | Golden Yellow Bali",
  description: "Learn how consultation, custom design, preparation, tattoo sessions, and aftercare work at Golden Yellow Tattoo in Bali.",
  path: "/process",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Process", path: "/process" }])} />{children}</>;
}
