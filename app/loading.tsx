import React from "react";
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

export default function HomeLoading() {
  return (
    <div className="flex flex-col w-full bg-[#f4efed]">
      {/* 1. Hero */}
      <div className="bg-[#0f0b0a] text-[#F5EFE6]">
        <HeroSectionSkeleton />
      </div>

      {/* 2. Achievements */}
      <AchievementsSectionSkeleton />

      {/* 3. Stats Banner */}
      <StatsBannerSkeleton />

      {/* 4. Consultation Banner */}
      <ConsultationBannerSkeleton />

      {/* 5. Portfolio */}
      <PortfolioSectionSkeleton />

      {/* 6. Consultation Banner */}
      <ConsultationBannerSkeleton />

      {/* 7. About Us */}
      <AboutUsSectionSkeleton />

      {/* 8. FAQ */}
      <FAQSectionSkeleton />

      {/* 9. CTA Banner */}
      <div className="bg-[#0f0b0a] text-[#F5EFE6]">
        <CTABannerSkeleton />
      </div>
    </div>
  );
}