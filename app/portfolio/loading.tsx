"use client";

import React from "react";
import {
  PortfolioHeroSkeleton,
  PortfolioFeaturedMasterpiecesSkeleton,
  PortfolioFilterSkeleton,
  PortfolioMasonryGallerySkeleton,
  PortfolioCTASkeleton,
} from "@/components/ui/SectionSkeleton";

export default function PortfolioLoading() {
  return (
    <main className="relative min-h-screen bg-[#f4efed] text-[#1a1512]">
      {/* <PortfolioHeroSkeleton /> */}
      {/* <PortfolioFeaturedMasterpiecesSkeleton /> */}
      <PortfolioFilterSkeleton />
      <PortfolioMasonryGallerySkeleton />
      <PortfolioCTASkeleton />
    </main>
  );
}