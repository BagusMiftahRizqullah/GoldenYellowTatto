"use client";

import React from "react";

// ─── Skeleton Card ────────────────────────────────────
function PortfolioCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-sm">
      <div className="aspect-[4/3] animate-pulse bg-[#d5cfc9]" />
      <div className="p-4">
        <div className="mb-2 h-4 w-3/4 animate-pulse rounded bg-[#d5cfc9]" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-[#d5cfc9]" />
      </div>
    </div>
  );
}

// ─── Filter Bar Skeleton ──────────────────────────────
function FilterBarSkeleton() {
  return (
    <div className="relative mb-8">
      <div className="flex items-center gap-2 overflow-x-auto px-2 md:px-8 scrollbar-hide">
        {/* "All" button skeleton */}
        <div className="h-9 w-16 flex-shrink-0 animate-pulse rounded-full bg-[#d5cfc9] md:h-11 md:w-20" />
        {/* Category pills */}
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="h-9 w-24 flex-shrink-0 animate-pulse rounded-full bg-[#d5cfc9] md:h-11 md:w-28"
          />
        ))}
      </div>
    </div>
  );
}

// ─── CTA Banner Skeleton ──────────────────────────────
function CTABannerSkeleton() {
  return (
    <section className="bg-[#1a1512] px-4 py-16 md:py-20">
      <div className="mx-auto max-w-2xl space-y-5 text-center">
        <div className="mx-auto h-8 w-64 animate-pulse rounded bg-[#3a3532] md:h-10 md:w-80" />
        <div className="space-y-2">
          <div className="mx-auto h-3 w-full max-w-md animate-pulse rounded bg-[#3a3532]" />
          <div className="mx-auto h-3 w-3/4 max-w-sm animate-pulse rounded bg-[#3a3532]" />
        </div>
        <div className="mx-auto h-12 w-36 animate-pulse rounded-full bg-[#3a3532]" />
      </div>
    </section>
  );
}

// ─── Skeleton Halaman Portfolio ───────────────────────
export default function PortfolioLoading() {
  return (
    <main className="relative min-h-screen bg-[#f4efed]">
      {/* ═══ Hero Section Skeleton ═══ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#1a1512] to-[#2a2522] px-4 py-16 md:py-24 lg:py-32">
        {/* Decorative blobs */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-[#c4a265] blur-3xl md:h-96 md:w-96" />
          <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-[#c4a265] blur-3xl md:h-96 md:w-96" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl space-y-4 text-center">
          {/* "Our Works" label */}
          <div className="mx-auto h-3 w-20 animate-pulse rounded bg-[#c4a265]/40 md:h-4 md:w-24" />
          {/* Title */}
          <div className="space-y-3">
            <div className="mx-auto h-8 w-56 animate-pulse rounded bg-[#3a3532] md:h-10 md:w-72" />
            <div className="mx-auto h-8 w-48 animate-pulse rounded bg-[#c4a265]/40 md:h-10 md:w-56" />
          </div>
          {/* Description */}
          <div className="mx-auto max-w-xl space-y-2">
            <div className="mx-auto h-3 w-full animate-pulse rounded bg-[#3a3532]" />
            <div className="mx-auto h-3 w-4/5 animate-pulse rounded bg-[#3a3532]" />
          </div>
        </div>
      </section>

      {/* ═══ Filter & Grid Section Skeleton ═══ */}
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16 lg:px-8 lg:py-20">
        {/* Filter bar */}
        <FilterBarSkeleton />

        {/* Item count info */}
        <div className="mb-6">
          <div className="h-4 w-48 animate-pulse rounded bg-[#d5cfc9]" />
        </div>

        {/* Grid — 2 columns mobile, 3 desktop */}
        <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-3">
          {Array.from({ length: 12 }).map((_, i) => (
            <PortfolioCardSkeleton key={i} />
          ))}
        </div>

        {/* Pagination skeleton */}
        <div className="mt-12 flex flex-col items-center gap-4">
          <div className="h-4 w-24 animate-pulse rounded bg-[#d5cfc9]" />
          <div className="flex items-center gap-1">
            <div className="h-10 w-14 animate-pulse rounded-lg bg-[#d5cfc9]" />
            <div className="h-10 w-10 animate-pulse rounded-lg bg-[#d5cfc9]" />
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-10 w-10 animate-pulse rounded-lg bg-[#d5cfc9]" />
            ))}
            <div className="h-10 w-10 animate-pulse rounded-lg bg-[#d5cfc9]" />
            <div className="h-10 w-14 animate-pulse rounded-lg bg-[#d5cfc9]" />
          </div>
        </div>
      </section>

      {/* ═══ CTA Banner Skeleton ═══ */}
      <CTABannerSkeleton />
    </main>
  );
}
