"use client";

import React from "react";
import {
  HeroSectionSkeleton,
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
      <HeroSectionSkeleton />
      <AchievementsSectionSkeleton />
      <StatsBannerSkeleton />
      <ConsultationBannerSkeleton />
      <PortfolioSectionSkeleton />
      <AboutUsSectionSkeleton />
      <CTABannerSkeleton />
    </main>
  );
}