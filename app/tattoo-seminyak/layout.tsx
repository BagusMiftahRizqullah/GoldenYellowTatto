import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Tattoo Seminyak", path: "/tattoo-seminyak" }])} />{children}</>;
}
