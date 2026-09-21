import BlogsPageClient from "./BlogsPageClient";
import { getLandingSection } from "@/lib/landing-server";

export const revalidate = 60;

export default async function BlogsPage() {
  const initialData = await getLandingSection("page_blog");
  return <BlogsPageClient initialData={initialData} />;
}
