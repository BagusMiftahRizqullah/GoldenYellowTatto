import {
  HeroSectionSkeleton,
  AchievementsSectionSkeleton,
  StatsBannerSkeleton,
  ConsultationBannerSkeleton,
  PortfolioSectionSkeleton,
  AboutUsSectionSkeleton,
  FAQSectionSkeleton,
  CTABannerSkeleton,
} from "@/components/ui/SectionSkeleton";

// Urutannya mengikuti app/page.tsx.
export default function Loading() {
  return (
    <div className="flex flex-col w-full bg-[#f4efed] text-[#1a1512]">
      <HeroSectionSkeleton />
      <AchievementsSectionSkeleton />
      <StatsBannerSkeleton />
      <ConsultationBannerSkeleton />
      <PortfolioSectionSkeleton />
      <ConsultationBannerSkeleton />
      <AboutUsSectionSkeleton />
      <FAQSectionSkeleton />
      <CTABannerSkeleton />
    </div>
  );
}
