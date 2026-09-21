import ArtistsPageClient from "./ArtistsPageClient";
import { prisma } from "@/lib/prisma";

export const revalidate = 60;

async function getArtists() {
  try {
    const artists = await prisma.artist.findMany({ orderBy: { createdAt: "asc" } });
    // Alias field agar sama dengan GET /api/artists.
    return artists.map((a) => ({ ...a, photo: a.image, role: a.specialty }));
  } catch (error) {
    console.error("Failed to prepare artists:", error);
    return [];
  }
}

export default async function ArtistsPage() {
  const initialArtists = await getArtists();
  return <ArtistsPageClient initialArtists={initialArtists as never} />;
}
