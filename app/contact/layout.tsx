import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Golden Yellow Tattoo | Seminyak, Bali",
  description: "Contact Golden Yellow Tattoo in Seminyak, Bali for directions, opening hours, WhatsApp consultation, and booking assistance.",
  path: "/contact",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />{children}</>;
}
