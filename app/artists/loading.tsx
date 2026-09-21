import {
  ArtistsHeroSkeleton,
  ArtistsGridSkeleton,
  GallerySectionSkeleton,
  ArtistsCTASkeleton,
} from "@/components/ui/SectionSkeleton";

// Urutannya mengikuti app/artists/ArtistsPageClient.tsx.
export default function Loading() {
  return (
    <main className="relative min-h-screen bg-[#f4efed] text-[#1a1512]">
      <ArtistsHeroSkeleton />
      <ArtistsGridSkeleton />
      <GallerySectionSkeleton />
      <ArtistsCTASkeleton />
    </main>
  );
}
