import StudioPageClient from "./StudioPageClient";
import { getLandingSection } from "@/lib/landing-server";
import { prisma } from "@/lib/prisma";
import type { StudioPhoto } from "@/lib/api-client";

export const revalidate = 60;

async function getStudioPhotos(): Promise<StudioPhoto[]> {
  try {
    const photos = await prisma.studioPhoto.findMany({
      orderBy: { order: "asc" },
      take: 50,
    });
    return photos as unknown as StudioPhoto[];
  } catch (error) {
    console.error("Failed to prepare studio photos:", error);
    return [];
  }
}

export default async function StudioPage() {
  const [initialData, initialStudioPhotos] = await Promise.all([
    getLandingSection("page_studio"),
    getStudioPhotos(),
  ]);

  return (
    <StudioPageClient
      initialData={initialData}
      initialStudioPhotos={initialStudioPhotos}
    />
  );
}
