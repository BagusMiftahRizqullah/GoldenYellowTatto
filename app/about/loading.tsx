"use client";

import React from "react";
import {
  AboutHeroSkeleton,
  FrameImageSkeleton,
  StorySectionSkeleton,
  AwardsSectionSkeleton,
  CTABannerSkeleton,
} from "@/components/ui/SectionSkeleton";

export default function AboutLoading() {
  return (
    <main className="min-h-screen bg-[#f4efed]">
      <AboutHeroSkeleton />
      <FrameImageSkeleton />
      <StorySectionSkeleton />
      <AwardsSectionSkeleton />
      <CTABannerSkeleton />
    </main>
  );
}