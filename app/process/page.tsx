import ProcessPageClient from "./ProcessPageClient";
import { getLandingSection } from "@/lib/landing-server";

export const revalidate = 60;

export default async function ProcessPage() {
  const initialData = await getLandingSection("process");
  return <ProcessPageClient initialData={initialData} />;
}
