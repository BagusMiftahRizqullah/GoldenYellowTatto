import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Book a Tattoo in Bali | Golden Yellow Tattoo",
  description: "Book a custom tattoo consultation in Bali. Choose your preferred date and share your style, placement, size, and reference ideas.",
  path: "/booking",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Booking", path: "/booking" }])} />{children}</>;
}
