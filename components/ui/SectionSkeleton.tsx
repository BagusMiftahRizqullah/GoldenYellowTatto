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