"use client";

import React from "react";
import {
  ArtistsHeroSkeleton,
  ArtistsGridSkeleton,
  GallerySectionSkeleton,
  ArtistsCTASkeleton,
} from "@/components/ui/SectionSkeleton";

export default function ArtistsLoading() {
  return (
    <main className="min-h-screen bg-[#f4efed]">
      <ArtistsHeroSkeleton />
      <ArtistsGridSkeleton />
      <GallerySectionSkeleton />
      <ArtistsCTASkeleton />
    </main>
  );
}