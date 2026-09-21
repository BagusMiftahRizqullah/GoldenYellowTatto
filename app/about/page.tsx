import AboutPageClient from "./AboutPageClient";
import { getLandingSection } from "@/lib/landing-server";

export const revalidate = 60;

export default async function AboutPage() {
  const initialData = await getLandingSection("page_about");
  return <AboutPageClient initialData={initialData} />;
}
