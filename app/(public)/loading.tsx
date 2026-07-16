"use client";

import React from "react";
import {
  AchievementsSectionSkeleton,
  StatsBannerSkeleton,
  ConsultationBannerSkeleton,
  PortfolioSectionSkeleton,
  AboutUsSectionSkeleton,
  CTABannerSkeleton,
} from "@/components/ui/SectionSkeleton";

export default function HomeLoading() {
  return (
    <main className="min-h-screen bg-[#f4efed]">
      <AchievementsSectionSkeleton />
      <StatsBannerSkeleton />
      <ConsultationBannerSkeleton />
      <PortfolioSectionSkeleton />
      <AboutUsSectionSkeleton />
      <CTABannerSkeleton />
    </main>
  );
}
