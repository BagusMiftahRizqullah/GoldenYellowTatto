import {
  AboutHeroSkeleton,
  FrameImageSkeleton,
  StorySectionSkeleton,
  AwardsSectionSkeleton,
  AboutCTASkeleton,
} from "@/components/ui/SectionSkeleton";

// Urutannya mengikuti app/about/AboutPageClient.tsx.
export default function Loading() {
  return (
    <main className="relative min-h-screen bg-[#f4efed] text-[#1a1512]">
      <AboutHeroSkeleton />
      <FrameImageSkeleton />
      <StorySectionSkeleton />
      <AwardsSectionSkeleton />
      <AboutCTASkeleton />
    </main>
  );
}
