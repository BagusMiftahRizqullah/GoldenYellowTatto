"use client";

import React from "react";
import {
  AboutHeroSkeleton,
  FrameImageSkeleton,
  StorySectionSkeleton,
  AwardsSectionSkeleton,
  AboutCTASkeleton,
} from "@/components/ui/SectionSkeleton";

export default function AboutLoading() {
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