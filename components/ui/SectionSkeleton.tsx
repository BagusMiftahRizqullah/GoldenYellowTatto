"use client";

import React from "react";

// ============================================================
// SKELETON PRIMITIVES
// ============================================================

export function SkeletonBlock({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      className={`animate-pulse bg-[#d5cfc9] rounded ${className}`}
    />
  );
}

// ============================================================
// HERO SKELETON — fullscreen skeleton
// ============================================================

export function HeroSectionSkeleton() {
  return (
    <section className="relative w-full h-screen min-h-[650px] max-h-[900px] overflow-hidden bg-[#0f0b0a]">
      {/* Content placeholder */}
      <div className="relative z-10 container mx-auto px-4 lg:px-14 h-full flex items-center">
        <div className="max-w-2xl lg:max-w-3xl w-full">
          {/* Label */}
          <SkeletonBlock className="w-48 h-7 mb-4" />

          {/* Heading Line 1 */}
          <SkeletonBlock className="w-full max-w-lg h-12 md:h-16 mb-3" />
          {/* Heading Line 2 */}
          <SkeletonBlock className="w-3/4 max-w-md h-12 md:h-16 mb-6" />

          {/* Description */}
          <SkeletonBlock className="w-full max-w-md h-5 mb-2" />
          <SkeletonBlock className="w-2/3 max-w-sm h-5 mb-10" />

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <SkeletonBlock className="w-52 h-12 rounded-md" />
            <SkeletonBlock className="w-52 h-12 rounded-md" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// ACHIEVEMENTS SKELETON
// ============================================================

export function AchievementsSectionSkeleton() {
  return (
    <section className="pt-16 pb-8 bg-[#f4efed] border-t border-[#C4BCB3]/30 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-12 text-center">
        <SkeletonBlock className="w-72 h-7 mx-auto mb-3" />
      </div>

      {/* Mobile rows */}
      <div className="flex flex-col items-center gap-4 px-4 max-w-5xl mx-auto lg:hidden">
        <div className="flex justify-center gap-4 w-full">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="w-[28%] max-w-[200px] aspect-[4/3] flex items-center justify-center">
              <SkeletonBlock className="w-full h-full rounded" />
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-4 w-full">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="w-[28%] max-w-[200px] aspect-[4/3] flex items-center justify-center">
              <SkeletonBlock className="w-full h-full rounded" />
            </div>
          ))}
        </div>
      </div>

      {/* Desktop row */}
      <div className="hidden lg:flex justify-center items-center gap-4 px-4 max-w-7xl mx-auto">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="w-[20%] max-w-[200px] aspect-[4/3]">
            <SkeletonBlock className="w-full h-full rounded" />
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-2 lg:hidden">
        <SkeletonBlock className="w-40 h-6" />
      </div>
    </section>
  );
}

// ============================================================
// STATS BANNER SKELETON
// ============================================================

export function StatsBannerSkeleton() {
  return (
    <section className="py-16 bg-[#f4efed] border-y border-black/5">
      <div className="container mx-auto px-4 lg:px-8">
        <SkeletonBlock className="w-56 h-7 mx-auto mb-12" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-6">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex flex-col items-center px-2">
              <SkeletonBlock className="w-[42px] h-[42px] rounded-full mb-5" />
              <SkeletonBlock className="w-32 h-4 mb-4" />
              <SkeletonBlock className="w-full max-w-[200px] h-4" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// CONSULTATION BANNER SKELETON
// ============================================================

export function ConsultationBannerSkeleton() {
  return (
    <section className="py-8 md:py-10 lg:py-6 bg-[#0f0b0a]">
      <div className="container mx-auto px-4 lg:px-12 flex flex-row justify-between items-center gap-4">
        <div className="hidden lg:block lg:w-1/4">
          <SkeletonBlock className="w-44 h-8 mb-1" />
          <SkeletonBlock className="w-36 h-4" />
        </div>
        <div className="lg:w-2/4 shrink-0">
          <SkeletonBlock className="w-64 md:w-96 h-8 mx-auto" />
        </div>
        <div className="lg:w-1/4 shrink-0 flex justify-end">
          <SkeletonBlock className="w-28 md:w-36 h-10 md:h-14" />
        </div>
      </div>
    </section>
  );
}

// ============================================================
// STUDIO SKELETON
// ============================================================

export function StudioSectionSkeleton() {
  return (
    <section className="py-20 md:py-28 bg-[#f4efed]">
      <div className="container mx-auto px-4 lg:px-12">
        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-20">
          {/* Left */}
          <div className="w-full lg:w-1/2">
            <div className="flex items-center gap-3 mb-6">
              <SkeletonBlock className="w-8 h-[1px]" />
              <SkeletonBlock className="w-32 h-4" />
            </div>
            <SkeletonBlock className="w-3/4 h-10 md:h-14 mb-4" />
            <SkeletonBlock className="w-2/3 h-10 md:h-14 mb-6" />
            <SkeletonBlock className="w-full max-w-lg h-5 mb-2" />
            <SkeletonBlock className="w-5/6 max-w-lg h-5 mb-2" />
            <SkeletonBlock className="w-3/4 max-w-lg h-5" />
          </div>

          {/* Right: Stats */}
          <div className="w-full lg:w-1/2">
            <div className="grid grid-cols-3 gap-6 md:gap-10">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="text-center">
                  <SkeletonBlock className="w-20 h-10 mx-auto mb-2" />
                  <SkeletonBlock className="w-16 h-4 mx-auto" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// PORTFOLIO SKELETON
// ============================================================

export function PortfolioSectionSkeleton() {
  return (
    <section className="py-20 md:py-28 bg-[#f4efed]">
      <div className="container mx-auto px-4 lg:px-12">
        <div className="text-center mb-10">
          <SkeletonBlock className="w-36 h-7 mx-auto mb-8" />

          {/* Category pills */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-10">
            {[...Array(6)].map((_, i) => (
              <SkeletonBlock key={i} className="w-24 h-9 rounded-full" />
            ))}
          </div>
        </div>

        {/* Desktop grid */}
        <div className="hidden lg:grid lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
          {[...Array(5)].map((_, i) => (
            <SkeletonBlock key={i} className="aspect-[3/4] rounded-xl" />
          ))}
        </div>

        {/* Mobile */}
        <div className="flex lg:hidden gap-2 px-4 pb-4">
          {[...Array(3)].map((_, i) => (
            <SkeletonBlock key={i} className="w-20 h-28 rounded-xl shrink-0" />
          ))}
        </div>

        <div className="text-center mt-12">
          <SkeletonBlock className="w-60 h-12 rounded-full mx-auto" />
        </div>
      </div>
    </section>
  );
}

// ============================================================
// ABOUT HERO SKELETON — fullscreen hero for About page
// ============================================================

export function AboutHeroSkeleton() {
  return (
    <section className="relative w-full h-screen min-h-[700px] max-h-[1080px] overflow-hidden bg-[#0f0b0a]">
      <div className="relative z-10 container mx-auto px-4 lg:px-14 h-full flex flex-col items-center justify-center text-center">
        {/* Label */}
        <SkeletonBlock className="w-40 h-5 mb-6 mx-auto" />
        {/* Heading */}
        <SkeletonBlock className="w-3/4 max-w-2xl h-16 md:h-24 mb-8 mx-auto" />
        {/* Divider */}
        <SkeletonBlock className="w-32 h-[1px] mb-6 mx-auto" />
        {/* Subtitle */}
        <SkeletonBlock className="w-full max-w-md h-5 mx-auto" />
      </div>
    </section>
  );
}

// ============================================================
// FRAME IMAGE SKELETON
// ============================================================

export function FrameImageSkeleton() {
  return (
    <section className="relative -mt-20 md:-mt-28 lg:-mt-36 z-20">
      <div className="container mx-auto px-4 lg:px-12 max-w-6xl">
        <div className="relative mx-auto max-w-4xl">
          <SkeletonBlock className="w-full aspect-[16/9] md:aspect-[2.2/1] rounded-sm border-[8px] md:border-[12px] border-[#f4efed]" />
        </div>
      </div>
    </section>
  );
}

// ============================================================
// STORY SECTION SKELETON
// ============================================================

export function StorySectionSkeleton() {
  return (
    <section className="relative pt-20 md:pt-32 pb-20 md:pb-28 bg-[#f4efed]">
      <div className="container relative z-10 mx-auto max-w-3xl px-4 text-center">
        {/* Label */}
        <SkeletonBlock className="w-24 h-5 mb-4 mx-auto" />
        {/* Heading */}
        <SkeletonBlock className="w-full max-w-xl h-10 md:h-12 mb-2 mx-auto" />
        <SkeletonBlock className="w-3/4 max-w-md h-10 md:h-12 mb-6 mx-auto" />
        {/* Divider */}
        <SkeletonBlock className="w-40 h-[1px] mb-10 mx-auto" />
        {/* Paragraphs */}
        {[...Array(4)].map((_, i) => (
          <SkeletonBlock key={i} className="w-full h-4 mb-3" />
        ))}
        <SkeletonBlock className="w-3/4 h-4 mb-3" />
        {/* Quote */}
        <div className="mt-14 mx-auto max-w-2xl px-6 py-10 border-y border-[#1a1512]/10">
          <SkeletonBlock className="w-full h-6 md:h-8 mx-auto" />
        </div>
      </div>
    </section>
  );
}

// ============================================================
// AWARDS SECTION SKELETON
// ============================================================

export function AwardsSectionSkeleton() {
  return (
    <section className="relative overflow-hidden bg-[#1a1512] py-24 md:py-32">
      <div className="relative z-10 container mx-auto px-4 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <SkeletonBlock className="w-36 h-5 mb-6 mx-auto" />
          <SkeletonBlock className="w-2/3 max-w-lg h-12 md:h-16 mb-2 mx-auto bg-[#2a2522]" />
          <SkeletonBlock className="w-1/2 max-w-sm h-12 md:h-16 mb-6 mx-auto bg-[#2a2522]" />
          <SkeletonBlock className="w-32 h-[1px] mb-6 mx-auto bg-[#2a2522]" />
          <SkeletonBlock className="w-full max-w-md h-4 mx-auto bg-[#2a2522]" />
        </div>
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mb-16 pb-12 border-b border-[#F5EFE6]/10">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex flex-col items-center">
              <SkeletonBlock className="w-20 h-12 mb-3 bg-[#2a2522]" />
              <SkeletonBlock className="w-24 h-4 bg-[#2a2522]" />
            </div>
          ))}
        </div>
        {/* Award Cards Grid */}
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 max-w-7xl mx-auto">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex items-stretch h-full">
              <SkeletonBlock className="w-[24px] sm:w-[32px] md:w-[38px] h-24 bg-[#2a2522]" />
              <div className="flex-1 flex flex-col items-center justify-center px-2">
                <SkeletonBlock className="w-12 h-4 mb-2 bg-[#2a2522]" />
                <SkeletonBlock className="w-full h-5 mb-1 bg-[#2a2522]" />
                <SkeletonBlock className="w-10 h-6 mb-1 bg-[#2a2522]" />
                <SkeletonBlock className="w-16 h-3 bg-[#2a2522]" />
              </div>
              <SkeletonBlock className="w-[24px] sm:w-[32px] md:w-[38px] h-24 bg-[#2a2522]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// ARTISTS HERO SKELETON — fullscreen hero for Artists page
// ============================================================

export function ArtistsHeroSkeleton() {
  return (
    <section className="relative w-full h-screen min-h-[700px] max-h-[1080px] overflow-hidden bg-[#0f0b0a]">
      <div className="relative z-10 container mx-auto px-4 lg:px-14 h-full flex flex-col items-center justify-center text-center">
        {/* Label */}
        <SkeletonBlock className="w-40 h-5 mb-6 mx-auto" />
        {/* Heading */}
        <SkeletonBlock className="w-3/4 max-w-3xl h-20 md:h-32 lg:h-40 mb-8 mx-auto" />
        {/* Decorative line */}
        <SkeletonBlock className="w-32 h-[1px] mb-6 mx-auto" />
        {/* Subtitle */}
        <SkeletonBlock className="w-full max-w-md h-4 mx-auto" />
        {/* Navigation dots */}
        <div className="mt-10 flex items-center gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <SkeletonBlock className="w-2 h-2 rounded-full" />
              <SkeletonBlock className="w-16 h-2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// ARTISTS GRID SKELETON
// ============================================================

export function ArtistsGridSkeleton() {
  return (
    <section className="relative bg-[#f4efed] overflow-hidden py-20 md:py-28">
      <div className="container relative z-10 mx-auto px-4 lg:px-12 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <SkeletonBlock className="w-36 h-5 mb-4 mx-auto" />
          <SkeletonBlock className="w-2/3 max-w-md h-10 md:h-14 mx-auto" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-6 md:gap-8 lg:gap-10">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="flex flex-row gap-3 sm:gap-5 md:gap-6 p-3 sm:p-5 md:p-6 bg-white/60 border border-[#1a1512]/6 rounded-sm"
            >
              {/* Portrait */}
              <SkeletonBlock className="flex-shrink-0 w-20 h-24 sm:w-32 sm:h-40 md:w-36 md:h-44 lg:w-40 lg:h-48 rounded-sm" />
              {/* Info */}
              <div className="flex-1 flex flex-col justify-center min-w-0">
                <SkeletonBlock className="w-3/4 h-5 sm:h-6 md:h-7 mb-1 sm:mb-2" />
                <SkeletonBlock className="w-1/2 h-3 sm:h-4 mb-1 sm:mb-3" />
                <SkeletonBlock className="hidden sm:block w-full h-4 mb-1" />
                <SkeletonBlock className="hidden sm:block w-3/4 h-4 mb-3 md:mb-4" />
                {/* Tags */}
                <div className="hidden sm:flex flex-wrap gap-1.5 mb-3 md:mb-4">
                  {[...Array(3)].map((_, j) => (
                    <SkeletonBlock key={j} className="w-16 h-4 rounded-sm" />
                  ))}
                </div>
                {/* Meta */}
                <div className="flex items-center gap-2 sm:gap-4">
                  <SkeletonBlock className="w-20 h-2 sm:h-3" />
                  <SkeletonBlock className="w-24 h-2 sm:h-3" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// GALLERY SECTION SKELETON
// ============================================================

export function GallerySectionSkeleton() {
  return (
    <section className="relative overflow-hidden bg-[#1a1512]">
      <div className="relative z-10 container mx-auto px-4 lg:px-12 py-24 md:py-32">
        <div className="text-center mb-14 md:mb-18">
          <SkeletonBlock className="w-32 h-5 mb-6 mx-auto bg-[#2a2522]" />
          <SkeletonBlock className="w-2/3 max-w-lg h-10 md:h-16 mx-auto bg-[#2a2522]" />
        </div>
        <div className="text-center py-16">
          <SkeletonBlock className="w-full max-w-md h-5 mx-auto bg-[#2a2522]" />
        </div>
      </div>
    </section>
  );
}

// ============================================================
// CTA SECTION SKELETON (dark variant for artists page)
// ============================================================

export function ArtistsCTASkeleton() {
  return (
    <section className="relative overflow-hidden bg-[#1a1512]">
      <div className="relative z-10 container mx-auto px-4 py-24 md:py-32 text-center">
        <SkeletonBlock className="w-40 h-5 mb-6 mx-auto bg-[#2a2522]" />
        <SkeletonBlock className="w-2/3 max-w-lg h-10 md:h-16 mb-2 mx-auto bg-[#2a2522]" />
        <SkeletonBlock className="w-1/2 max-w-sm h-10 md:h-16 mb-6 mx-auto bg-[#2a2522]" />
        <SkeletonBlock className="w-full max-w-md h-4 mb-10 mx-auto bg-[#2a2522]" />
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <SkeletonBlock className="w-52 h-12 rounded-sm bg-[#2a2522]" />
          <SkeletonBlock className="w-52 h-12 rounded-sm bg-[#2a2522]" />
        </div>
      </div>
    </section>
  );
}

// ============================================================
// ABOUT US SKELETON
// ============================================================

export function AboutUsSectionSkeleton() {
  return (
    <section className="pt-16 md:pt-24 pb-8 md:pb-12 bg-[#f4efed]">
      <div className="container mx-auto px-4 lg:px-12 max-w-7xl">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16 mb-16">
          <div className="w-full lg:w-5/12">
            <SkeletonBlock className="w-36 h-7 mb-6" />
            <SkeletonBlock className="w-full max-w-md h-5 mb-2" />
            <SkeletonBlock className="w-full max-w-md h-5 mb-2" />
            <SkeletonBlock className="w-2/3 max-w-sm h-5 mb-8" />
            <SkeletonBlock className="w-40 h-5" />
          </div>
          <div className="w-full lg:w-7/12">
            <SkeletonBlock className="w-full aspect-[16/9] rounded-2xl" />
          </div>
        </div>

        <div className="w-full h-[1px] bg-black/10 mb-12" />

        {/* Reviews area */}
        <div className="flex flex-col items-center pb-10 border-b border-black/10">
          <div className="flex items-center gap-4 mb-3">
            <SkeletonBlock className="w-12 h-8" />
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <SkeletonBlock key={i} className="w-5 h-5 rounded" />
              ))}
            </div>
            <SkeletonBlock className="w-36 h-5" />
          </div>
          <SkeletonBlock className="w-80 h-5 mb-6" />
          <SkeletonBlock className="w-40 h-5" />
        </div>
      </div>
    </section>
  );
}

// ============================================================
// FAQ SKELETON
// ============================================================

export function FAQSectionSkeleton() {
  return (
    <section className="py-12 md:py-16 bg-[#f4efed]">
      <div className="container mx-auto px-4 lg:px-12 max-w-7xl">
        <SkeletonBlock className="w-16 h-7 mb-6" />

        <div className="flex flex-col gap-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-[#e9e3df] rounded-xl p-4">
              <div className="flex items-center justify-between">
                <SkeletonBlock className="w-3/4 h-5" />
                <SkeletonBlock className="w-6 h-6 rounded" />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 flex flex-col items-center gap-3">
          <SkeletonBlock className="w-28 h-4" />
          <SkeletonBlock className="w-24 h-5" />
        </div>
      </div>
    </section>
  );
}

// ============================================================
// CTA BANNER SKELETON
// ============================================================

export function CTABannerSkeleton() {
  return (
    <section className="py-12 bg-[#2a2a2a]">
      <div className="container mx-auto px-4 lg:px-12 flex flex-col items-start md:items-center text-left md:text-center">
        <SkeletonBlock className="w-72 md:w-96 h-9 mb-3 bg-[#3a3a3a]" />
        <SkeletonBlock className="w-64 h-6 mb-6 bg-[#3a3a3a]" />
        <SkeletonBlock className="w-48 h-10 bg-[#3a3a3a]" />
      </div>
    </section>
  );
}

// ============================================================
// PROCESS PAGE SKELETON
// ============================================================

export function ProcessPageSkeleton() {
  return (
    <main className="min-h-screen bg-[#f4efed] overflow-x-hidden">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[500px] bg-[#0f0b0a] flex items-center justify-center">
        <div className="text-center flex flex-col items-center gap-4">
          <SkeletonBlock className="w-36 h-4 bg-[#2a1f1a]" />
          <SkeletonBlock className="w-80 md:w-[500px] h-16 bg-[#2a1f1a]" />
          <SkeletonBlock className="w-64 md:w-96 h-5 bg-[#2a1f1a]" />
        </div>
      </section>

      {/* Legacy Timeline */}
      <section className="py-20 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12 flex flex-col md:flex-row gap-12">
          <div className="w-full md:w-[35%] flex flex-col gap-3">
            <SkeletonBlock className="w-28 h-4" />
            <SkeletonBlock className="w-64 h-10" />
            <SkeletonBlock className="w-56 h-4" />
            <SkeletonBlock className="w-full max-w-[280px] h-20" />
            <SkeletonBlock className="w-36 h-4" />
          </div>
          <div className="w-full md:w-[65%] space-y-8">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex gap-4">
                <SkeletonBlock className="w-8 h-5 shrink-0" />
                <div className="flex-1">
                  <SkeletonBlock className="w-48 h-5 mb-2" />
                  <SkeletonBlock className="w-full h-12" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12 text-center">
          <div className="flex flex-col items-center gap-3 mb-12">
            <SkeletonBlock className="w-28 h-4" />
            <SkeletonBlock className="w-72 h-10" />
            <SkeletonBlock className="w-96 h-5" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-[#f4efed] p-8 flex flex-col items-center text-center gap-3">
                <SkeletonBlock className="w-10 h-10" />
                <SkeletonBlock className="w-32 h-5" />
                <SkeletonBlock className="w-full h-12" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12 max-w-3xl">
          <div className="text-center flex flex-col items-center gap-3 mb-12">
            <SkeletonBlock className="w-16 h-4" />
            <SkeletonBlock className="w-72 h-10" />
            <SkeletonBlock className="w-64 h-5" />
          </div>
          <div className="space-y-2">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="border-b border-[#C4BCB3]/30 py-4 flex justify-between items-center">
                <SkeletonBlock className="w-3/4 h-5" />
                <SkeletonBlock className="w-6 h-6 rounded" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#2a2a2a]">
        <div className="text-center flex flex-col items-center gap-4">
          <SkeletonBlock className="w-80 h-12 bg-[#3a3a3a]" />
          <SkeletonBlock className="w-64 h-5 bg-[#3a3a3a]" />
          <SkeletonBlock className="w-48 h-10 bg-[#3a3a3a]" />
        </div>
      </section>
    </main>
  );
}

// ============================================================
// STUDIO PAGE SKELETON
// ============================================================

export function StudioPageSkeleton() {
  return (
    <main className="min-h-screen bg-[#f4efed]">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[500px] bg-[#0f0b0a] flex items-center justify-center">
        <div className="text-center flex flex-col items-center gap-4">
          <SkeletonBlock className="w-32 h-4 bg-[#2a1f1a]" />
          <SkeletonBlock className="w-80 md:w-[500px] h-14 bg-[#2a1f1a]" />
          <SkeletonBlock className="w-72 md:w-96 h-5 bg-[#2a1f1a]" />
        </div>
      </section>

      {/* Studio Content */}
      <section className="py-20 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="w-full lg:w-1/2">
              <SkeletonBlock className="w-full aspect-[4/3] rounded" />
            </div>
            <div className="w-full lg:w-1/2 flex flex-col gap-4">
              <SkeletonBlock className="w-28 h-4" />
              <SkeletonBlock className="w-64 h-10" />
              <SkeletonBlock className="w-full h-24" />
              <SkeletonBlock className="w-48 h-10 mt-4" />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12 text-center">
          <div className="flex flex-col items-center gap-3 mb-10">
            <SkeletonBlock className="w-28 h-4" />
            <SkeletonBlock className="w-64 h-10" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <SkeletonBlock key={i} className="aspect-square rounded" />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#2a2a2a]">
        <div className="text-center flex flex-col items-center gap-4">
          <SkeletonBlock className="w-80 h-12 bg-[#3a3a3a]" />
          <SkeletonBlock className="w-64 h-5 bg-[#3a3a3a]" />
          <SkeletonBlock className="w-48 h-10 bg-[#3a3a3a]" />
        </div>
      </section>
    </main>
  );
}

// ============================================================
// PORTFOLIO HERO SKELETON — fullscreen cinematic skeleton
// ============================================================

export function PortfolioHeroSkeleton() {
  return (
    <section className="relative w-full h-screen min-h-[700px] max-h-[1080px] overflow-hidden bg-[#0f0b0a]">
      {/* Background placeholder */}
      <div className="absolute inset-0 bg-[#0f0b0a]" />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f0b0a]/90 via-[#0f0b0a]/75 to-[#1a1512]/85" />

      {/* Decorative lines — left */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-3 pl-10 xl:pl-16">
        <SkeletonBlock className="w-[1px] h-20 bg-[#2a2522]" />
        <SkeletonBlock className="w-[1px] h-32 bg-[#2a2522]" />
        <SkeletonBlock className="w-[1px] h-20 bg-[#2a2522]" />
      </div>

      {/* Decorative lines — right */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-3 pr-10 xl:pr-16">
        <SkeletonBlock className="w-[1px] h-20 bg-[#2a2522] ml-auto" />
        <SkeletonBlock className="w-[1px] h-32 bg-[#2a2522] ml-auto" />
        <SkeletonBlock className="w-[1px] h-20 bg-[#2a2522] ml-auto" />
      </div>

      {/* Central Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-14 h-full flex flex-col items-center justify-center text-center">
        {/* Label */}
        <SkeletonBlock className="w-48 h-4 bg-[#2a2522] mb-6" />
        {/* Title — large */}
        <SkeletonBlock className="w-[280px] sm:w-[400px] md:w-[560px] lg:w-[720px] xl:w-[880px] h-16 sm:h-20 md:h-28 lg:h-36 xl:h-44 bg-[#2a2522]" />
        {/* Decorative line */}
        <div className="mt-8 flex items-center gap-4">
          <SkeletonBlock className="w-16 h-px bg-[#2a2522]" />
          <SkeletonBlock className="w-4 h-4 rounded-full bg-[#2a2522]" />
          <SkeletonBlock className="w-16 h-px bg-[#2a2522]" />
        </div>
        {/* Description */}
        <SkeletonBlock className="mt-6 w-64 md:w-96 h-5 bg-[#2a2522]" />
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <SkeletonBlock className="w-16 h-2 bg-[#2a2522]" />
        <SkeletonBlock className="w-[1px] h-10 bg-[#2a2522]" />
      </div>

      {/* Gradient transition */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent via-[#f4efed]/60 to-[#f4efed]" />
    </section>
  );
}

// ============================================================
// PORTFOLIO FEATURED MASTERPIECES SKELETON
// ============================================================

export function PortfolioFeaturedMasterpiecesSkeleton() {
  return (
    <section className="py-16 bg-[#ede8e1] overflow-hidden">
      <div className="container mx-auto px-4 lg:px-12 max-w-7xl">
        {/* Section header */}
        <div className="mb-12">
          <SkeletonBlock className="w-64 md:w-80 h-8 md:h-10 mb-2" />
          <SkeletonBlock className="w-48 md:w-64 h-3" />
        </div>

        {/* Masterpieces list — 3 items */}
        <div className="space-y-16">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
              {/* Image — 3/5 width on desktop */}
              <div className="w-full lg:w-3/5">
                <div className="relative aspect-[16/9] md:aspect-[21/9] lg:aspect-[16/9] overflow-hidden bg-[#2a2522]">
                  <SkeletonBlock className="absolute inset-0 bg-[#2a2522]" />
                </div>
              </div>

              {/* Content — 2/5 width on desktop */}
              <div className="w-full lg:w-2/5 flex flex-col gap-2">
                {/* Title */}
                <SkeletonBlock className="w-48 md:w-64 h-8" />
                {/* Style */}
                <SkeletonBlock className="w-36 h-2.5 mb-4" />
                {/* Stats row */}
                <div className="flex gap-8 border-y border-[#C4BCB3]/30 py-4 mb-4">
                  <div className="flex flex-col gap-1">
                    <SkeletonBlock className="w-16 h-1.5" />
                    <SkeletonBlock className="w-20 h-4" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <SkeletonBlock className="w-16 h-1.5" />
                    <SkeletonBlock className="w-20 h-4" />
                  </div>
                </div>
                {/* Story */}
                <SkeletonBlock className="w-full h-3" />
                <SkeletonBlock className="w-full h-3" />
                <SkeletonBlock className="w-2/3 h-3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// PORTFOLIO FILTER SKELETON — Search + Category Filter
// ============================================================

export function PortfolioFilterSkeleton() {
  return (
    <>
      {/* Gold divider */}
      <div className="container mx-auto px-5 lg:px-12 my-4 md:my-6">
        <div className="flex items-center gap-4">
          <SkeletonBlock className="h-px flex-1" />
          <SkeletonBlock className="w-1 h-1 rounded-full" />
          <SkeletonBlock className="h-px flex-1" />
        </div>
      </div>

      {/* Search + Filter Section */}
      <section className="relative z-10 bg-[#faf8f5]/95 border-b border-[#c9a84c]/10">
        <div className="container mx-auto px-5 lg:px-12 py-5">
          {/* Top row: search bar + results count */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-4">
            {/* Search input */}
            <div className="relative flex-1 max-w-md">
              <SkeletonBlock className="w-full h-12" />
            </div>
            {/* Results count */}
            <SkeletonBlock className="w-32 h-3" />
          </div>

          {/* Category filter tabs */}
          <div className="flex items-center gap-2 overflow-x-auto">
            {[...Array(6)].map((_, i) => (
              <SkeletonBlock key={i} className="w-24 md:w-28 h-10 shrink-0" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// ============================================================
// PORTFOLIO MASONRY GALLERY SKELETON
// ============================================================

export function PortfolioMasonryGallerySkeleton() {
  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-5 lg:px-12">
        {/* Masonry grid — 4 columns desktop */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 md:gap-5 space-y-4 md:space-y-5">
          {[...Array(12)].map((_, i) => {
            const aspectClasses = [
              'aspect-[4/5]',
              'aspect-[3/4]',
              'aspect-[4/5]',
              'aspect-[1/1]',
              'aspect-[3/4]',
              'aspect-[4/5]',
              'aspect-[4/5]',
              'aspect-[3/4]',
              'aspect-[1/1]',
              'aspect-[4/5]',
              'aspect-[3/4]',
              'aspect-[1/1]',
            ];
            const aspect = aspectClasses[i];
            return (
              <div key={i} className={`break-inside-avoid relative ${aspect} bg-[#1a1512] overflow-hidden`}>
                <SkeletonBlock className="absolute inset-0 bg-[#2a2522]" />
                {/* Category tag */}
                <SkeletonBlock className="absolute top-2.5 left-2.5 w-14 h-3 bg-[#1a1512]/50" />
              </div>
            );
          })}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2 mt-16 md:mt-20">
          <SkeletonBlock className="w-10 h-10" />
          {[...Array(4)].map((_, i) => (
            <SkeletonBlock key={i} className="w-10 h-10" />
          ))}
          <SkeletonBlock className="w-10 h-10" />
        </div>
      </div>
    </section>
  );
}

// ============================================================
// PORTFOLIO CTA SKELETON
// ============================================================

export function PortfolioCTASkeleton() {
  return (
    <>
      {/* Gold ornate divider */}
      <div className="container mx-auto px-5 lg:px-12">
        <div className="flex items-center gap-6">
          <SkeletonBlock className="h-px flex-1" />
          <SkeletonBlock className="w-4 h-4 rounded-full" />
          <SkeletonBlock className="h-px flex-1" />
        </div>
      </div>

      {/* CTA Section */}
      <section className="py-20 md:py-28 relative">
        <div className="container mx-auto px-5 lg:px-12 relative z-10">
          <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-6">
            {/* Label */}
            <SkeletonBlock className="w-40 h-3 mb-2" />
            {/* Title */}
            <SkeletonBlock className="w-64 md:w-80 h-10 md:h-14" />
            <SkeletonBlock className="w-48 md:w-64 h-10 md:h-14" />
            {/* Divider */}
            <div className="flex items-center gap-4 max-w-[180px] mx-auto mt-2">
              <SkeletonBlock className="h-px flex-1" />
              <SkeletonBlock className="w-1 h-1 rounded-full" />
              <SkeletonBlock className="h-px flex-1" />
            </div>
            {/* Description */}
            <SkeletonBlock className="w-full max-w-lg h-4" />
            <SkeletonBlock className="w-3/4 h-4" />
            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-4">
              <SkeletonBlock className="w-52 h-12" />
              <SkeletonBlock className="w-52 h-12" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// ============================================================
// PORTFOLIO PAGE SKELETON — composite, mengikuti struktur page.tsx
// ============================================================

export function PortfolioPageSkeleton() {
  return (
    <main className="relative min-h-screen bg-[#f4efed] text-[#1a1512]">
      <PortfolioHeroSkeleton />
      <PortfolioFeaturedMasterpiecesSkeleton />
      <PortfolioFilterSkeleton />
      <PortfolioMasonryGallerySkeleton />
      <PortfolioCTASkeleton />
    </main>
  );
}

// ============================================================
// CONTACT PAGE SKELETON
// ============================================================

export function ContactPageSkeleton() {
  return (
    <main className="min-h-screen bg-[#f4efed]">
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[350px] bg-[#0f0b0a] flex items-center justify-center">
        <div className="text-center flex flex-col items-center gap-4">
          <SkeletonBlock className="w-32 h-4 bg-[#2a1f1a]" />
          <SkeletonBlock className="w-72 md:w-96 h-12 bg-[#2a1f1a]" />
          <SkeletonBlock className="w-64 h-5 bg-[#2a1f1a]" />
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="flex flex-col gap-4">
              <SkeletonBlock className="w-48 h-8" />
              <SkeletonBlock className="w-64 h-5" />
              <div className="grid grid-cols-2 gap-4 mt-4">
                <SkeletonBlock className="h-12" />
                <SkeletonBlock className="h-12" />
              </div>
              <SkeletonBlock className="h-12" />
              <SkeletonBlock className="h-12" />
              <SkeletonBlock className="h-32" />
              <SkeletonBlock className="w-40 h-10" />
            </div>
            {/* Info */}
            <div className="flex flex-col gap-6">
              <div className="flex gap-3">
                <SkeletonBlock className="w-10 h-10 shrink-0" />
                <div className="flex flex-col gap-2 flex-1">
                  <SkeletonBlock className="w-32 h-5" />
                  <SkeletonBlock className="w-56 h-4" />
                </div>
              </div>
              <div className="flex gap-3">
                <SkeletonBlock className="w-10 h-10 shrink-0" />
                <div className="flex flex-col gap-2 flex-1">
                  <SkeletonBlock className="w-32 h-5" />
                  <SkeletonBlock className="w-48 h-4" />
                </div>
              </div>
              <div className="flex gap-3">
                <SkeletonBlock className="w-10 h-10 shrink-0" />
                <div className="flex flex-col gap-2 flex-1">
                  <SkeletonBlock className="w-32 h-5" />
                  <SkeletonBlock className="w-40 h-4" />
                </div>
              </div>
              <SkeletonBlock className="w-full h-48 rounded mt-4" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

// ============================================================
// BLOGS PAGE SKELETON
// ============================================================

export function BlogsPageSkeleton() {
  return (
    <main className="min-h-screen bg-[#f4efed] overflow-x-hidden">
      {/* 1. Hero — fullscreen skeleton */}
      <section className="relative h-[55vh] md:h-[65vh] min-h-[450px] bg-[#0f0b0a] flex items-center justify-center overflow-hidden">
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto flex flex-col items-center gap-4">
          {/* Label */}
          <SkeletonBlock className="w-48 h-4 bg-[#2a1f1a]" />
          {/* Title */}
          <SkeletonBlock className="w-[280px] sm:w-[400px] md:w-[500px] lg:w-[600px] h-14 md:h-20 lg:h-24 bg-[#2a1f1a]" />
          {/* Description */}
          <SkeletonBlock className="w-64 md:w-96 h-5 bg-[#2a1f1a] mt-2" />
        </div>
        {/* Gradient transition */}
        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#f4efed] to-transparent pointer-events-none" />
      </section>

      {/* 2. Featured Article */}
      <section className="py-16 md:py-24 bg-[#f4efed] relative overflow-hidden">
        <div className="container mx-auto px-4 lg:px-12 relative z-10">
          {/* Featured label */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-6">
              <SkeletonBlock className="w-8 h-px" />
              <SkeletonBlock className="w-20 h-4" />
            </div>
          </div>

          {/* Featured card — horizontal layout */}
          <div className="flex flex-col lg:flex-row items-stretch bg-[#faf7f3] border border-[#C4BCB3]/20 overflow-hidden">
            {/* Image */}
            <div className="relative w-full lg:w-7/12 aspect-[16/10] lg:aspect-auto lg:min-h-[380px] bg-[#1a1512]">
              <SkeletonBlock className="w-full h-full bg-[#2a1f1a]" />
              {/* Category badge — top-left */}
              <div className="absolute top-4 left-4">
                <SkeletonBlock className="w-24 h-7" />
              </div>
            </div>
            {/* Content */}
            <div className="w-full lg:w-5/12 flex flex-col justify-center p-8 md:p-12 lg:p-14">
              {/* Gold divider */}
              <div className="flex items-center justify-center gap-3 py-3">
                <SkeletonBlock className="w-8 h-px" />
                <SkeletonBlock className="w-1.5 h-1.5" />
                <SkeletonBlock className="w-8 h-px" />
              </div>
              {/* Title */}
              <SkeletonBlock className="w-full h-8 md:h-10 mt-3" />
              <SkeletonBlock className="w-3/4 h-8 md:h-10 mb-4" />
              {/* Excerpt */}
              <SkeletonBlock className="w-full h-4" />
              <SkeletonBlock className="w-full h-4" />
              <SkeletonBlock className="w-2/3 h-4 mb-6" />
              {/* Meta */}
              <div className="flex items-center gap-3 mb-6">
                <SkeletonBlock className="w-24 h-4" />
                <SkeletonBlock className="w-2 h-2 rounded-full" />
                <SkeletonBlock className="w-20 h-4" />
                <SkeletonBlock className="w-2 h-2 rounded-full" />
                <SkeletonBlock className="w-16 h-4" />
              </div>
              {/* Read more */}
              <SkeletonBlock className="w-32 h-4" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Blog Categories Filter */}
      <section className="py-10 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="flex items-center justify-center flex-wrap gap-2 md:gap-3">
            {[...Array(4)].map((_, i) => (
              <SkeletonBlock key={i} className="w-24 md:w-28 h-10" />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Latest Articles Grid */}
      <section className="py-16 md:py-24 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12">
          {/* Section header */}
          <div className="text-center mb-14 md:mb-18 flex flex-col items-center gap-3">
            <div className="flex items-center justify-center gap-3 mb-6">
              <SkeletonBlock className="w-8 h-px" />
              <SkeletonBlock className="w-32 h-4" />
            </div>
            <SkeletonBlock className="w-72 md:w-96 h-8 md:h-10" />
          </div>

          {/* Cards grid — 3 columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex flex-col h-full">
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden mb-5 bg-[#1a1512]/10">
                  <SkeletonBlock className="w-full h-full" />
                  {/* Category badge — top-left */}
                  <div className="absolute top-3 left-3">
                    <SkeletonBlock className="w-20 h-6" />
                  </div>
                </div>
                {/* Meta */}
                <div className="flex items-center gap-2 mb-2">
                  <SkeletonBlock className="w-12 h-3" />
                  <SkeletonBlock className="w-1.5 h-1.5 rounded-full" />
                  <SkeletonBlock className="w-16 h-3" />
                  <SkeletonBlock className="w-1.5 h-1.5 rounded-full" />
                  <SkeletonBlock className="w-20 h-3" />
                </div>
                {/* Title */}
                <SkeletonBlock className="w-full h-5 mb-2" />
                <SkeletonBlock className="w-3/4 h-5 mb-2" />
                {/* Excerpt */}
                <SkeletonBlock className="w-full h-3.5 mb-1.5" />
                <SkeletonBlock className="w-full h-3.5 mb-1.5" />
                <SkeletonBlock className="w-2/3 h-3.5 mb-3 flex-1" />
                {/* Read more */}
                <SkeletonBlock className="w-28 h-3" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Newsletter CTA */}
      <section className="py-20 md:py-28 bg-[#0f0b0a] border-y border-[#F5EFE6]/5 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-64 h-64 border-l border-t border-[#ba8426]/10 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-64 h-64 border-r border-b border-[#ba8426]/10 pointer-events-none" />

        <div className="container mx-auto px-4 lg:px-12 relative z-10">
          <div className="text-center max-w-xl mx-auto flex flex-col items-center gap-4">
            {/* Label */}
            <SkeletonBlock className="w-40 h-3 bg-[#2a1f1a]" />
            {/* Heading */}
            <SkeletonBlock className="w-64 md:w-80 h-10 md:h-12 bg-[#2a1f1a]" />
            {/* Description */}
            <SkeletonBlock className="w-full h-4 bg-[#2a1f1a]" />
            <SkeletonBlock className="w-3/4 h-4 bg-[#2a1f1a] mb-4" />
            {/* Gold divider */}
            <div className="flex items-center justify-center gap-3 py-3">
              <SkeletonBlock className="w-8 h-px bg-[#2a1f1a]" />
              <SkeletonBlock className="w-1.5 h-1.5 bg-[#2a1f1a]" />
              <SkeletonBlock className="w-8 h-px bg-[#2a1f1a]" />
            </div>
            {/* Form */}
            <div className="flex flex-col sm:flex-row gap-3 mt-4 w-full">
              <SkeletonBlock className="flex-1 h-14 bg-[#2a1f1a]" />
              <SkeletonBlock className="w-full sm:w-36 h-14 bg-[#2a1f1a]" />
            </div>
            {/* Small note */}
            <SkeletonBlock className="w-36 h-3 bg-[#2a1f1a] mt-5" />
          </div>
        </div>
      </section>
    </main>
  );
}

// ============================================================
// ABOUT CTA SKELETON — mengikuti struktur CTASection di about/page.tsx
// ============================================================

export function AboutCTASkeleton() {
  return (
    <section className="py-20 md:py-32 bg-[#0f0b0a] relative overflow-hidden">
      {/* Decorative corner borders */}
      <div className="absolute top-0 left-0 w-40 h-40 border-l border-t border-[#ba8426]/15 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-40 h-40 border-r border-b border-[#ba8426]/15 pointer-events-none" />

      {/* Glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#ba8426]/[0.04] rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-12 text-center relative z-10">
        {/* Heading */}
        <SkeletonBlock className="w-3/4 max-w-2xl h-10 md:h-12 lg:h-14 mx-auto bg-[#2a2522]" />

        {/* Description */}
        <SkeletonBlock className="w-full max-w-lg h-4 mx-auto mt-6 bg-[#2a2522]" />

        {/* Gold divider */}
        <div className="flex items-center justify-center gap-3 py-6">
          <SkeletonBlock className="w-8 h-px bg-[#2a2522]" />
          <SkeletonBlock className="w-1.5 h-1.5 bg-[#2a2522] rotate-45" />
          <SkeletonBlock className="w-8 h-px bg-[#2a2522]" />
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-4">
          <SkeletonBlock className="w-52 h-12 bg-[#2a2522]" />
          <SkeletonBlock className="w-52 h-12 bg-[#2a2522]" />
        </div>
      </div>
    </section>
  );
}

// ============================================================
// BLOG DETAIL SKELETON
// ============================================================

export function BlogDetailSkeleton() {
  return (
    <main className="min-h-screen bg-[#f4efed]">
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] bg-[#0f0b0a] flex items-end pb-12">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-3">
            <SkeletonBlock className="w-24 h-4 bg-[#2a1f1a]" />
            <SkeletonBlock className="w-full h-14 bg-[#2a1f1a]" />
            <div className="flex gap-4">
              <SkeletonBlock className="w-20 h-4 bg-[#2a1f1a]" />
              <SkeletonBlock className="w-24 h-4 bg-[#2a1f1a]" />
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12 max-w-3xl">
          <div className="flex flex-col gap-4">
            <SkeletonBlock className="w-full h-6" />
            <SkeletonBlock className="w-full h-6" />
            <SkeletonBlock className="w-3/4 h-6" />
            <SkeletonBlock className="w-full h-4 mt-4" />
            <SkeletonBlock className="w-full h-4" />
            <SkeletonBlock className="w-full h-4" />
            <SkeletonBlock className="w-5/6 h-4" />
            <SkeletonBlock className="w-full h-4 mt-4" />
            <SkeletonBlock className="w-full h-4" />
            <SkeletonBlock className="w-full h-4" />
            <SkeletonBlock className="w-2/3 h-4" />
            <SkeletonBlock className="w-full h-4 mt-4" />
            <SkeletonBlock className="w-full h-4" />
            <SkeletonBlock className="w-3/4 h-4" />
            <SkeletonBlock className="w-full h-4 mt-8" />
            <SkeletonBlock className="w-full h-4" />
            <SkeletonBlock className="w-1/2 h-4" />
          </div>
        </div>
      </section>
    </main>
  );
}

// ============================================================
// BOOKING PAGE SKELETON — mengikuti struktur booking/page.tsx
// ============================================================

export function BookingPageSkeleton() {
  return (
    <main className="min-h-screen bg-[#f4efed]">
      {/* Hero Header — dark section */}
      <section className="relative bg-[#0f0b0a] text-center py-20 md:py-28 px-4 overflow-hidden">
        {/* Decorative corner accents */}
        <div className="absolute top-0 left-0 w-32 h-32 border-l border-t border-[#ba8426]/15 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-32 h-32 border-r border-b border-[#ba8426]/15 pointer-events-none" />

        {/* Gold glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#ba8426]/[0.03] rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          {/* Label */}
          <SkeletonBlock className="w-40 h-4 bg-[#2a1f1a] mx-auto mb-4" />
          {/* Heading */}
          <SkeletonBlock className="w-[300px] sm:w-[400px] md:w-[480px] h-14 md:h-20 mx-auto bg-[#2a1f1a]" />
          {/* Divider */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <SkeletonBlock className="w-10 h-px bg-[#2a1f1a]" />
            <SkeletonBlock className="w-3 h-3 rounded-full bg-[#2a1f1a]" />
            <SkeletonBlock className="w-10 h-px bg-[#2a1f1a]" />
          </div>
          {/* Description */}
          <SkeletonBlock className="w-72 md:w-96 h-4 bg-[#2a1f1a] mx-auto mt-6" />
        </div>

        {/* Gradient transition */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-[#f4efed] pointer-events-none" />
      </section>

      {/* Main content area */}
      <div className="max-w-4xl mx-auto px-4 py-10 sm:py-16">
        {/* Stepper */}
        <div className="flex items-center justify-center gap-0 mb-10">
          {[...Array(4)].map((_, i) => (
            <React.Fragment key={i}>
              <div className="flex flex-col items-center gap-2">
                <SkeletonBlock className="w-10 h-10 rounded-full" />
                <SkeletonBlock className="w-14 h-2.5" />
              </div>
              {i < 3 && <SkeletonBlock className="w-12 sm:w-20 h-px mt-[-6px]" />}
            </React.Fragment>
          ))}
        </div>

        {/* Form Card */}
        <div className="bg-white border border-[#ba8426]/10 shadow-[0_2px_20px_rgba(0,0,0,0.04)] p-6 sm:p-8">
          {/* Calendar / Form placeholder */}
          <div className="space-y-4">
            <SkeletonBlock className="w-48 h-5" />
            <div className="flex gap-3">
              <SkeletonBlock className="w-full h-12" />
              <SkeletonBlock className="w-full h-12" />
            </div>
            <SkeletonBlock className="w-full h-12" />
            <SkeletonBlock className="w-full h-12" />
            <SkeletonBlock className="w-full h-28" />
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-6">
          <SkeletonBlock className="w-24 h-12" />
          <SkeletonBlock className="w-24 h-12" />
        </div>
      </div>
    </main>
  );
}
