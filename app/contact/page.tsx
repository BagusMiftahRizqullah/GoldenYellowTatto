import ContactPageClient from "./ContactPageClient";
import { getLandingSection } from "@/lib/landing-server";

export const revalidate = 60;

export default async function ContactPage() {
  const initialData = await getLandingSection("page_contact");
  return <ContactPageClient initialData={initialData} />;
}
