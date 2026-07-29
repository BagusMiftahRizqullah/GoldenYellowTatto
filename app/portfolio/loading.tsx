"use client";

import React from "react";

// ─── Skeleton untuk loading halaman portfolio ─────────
export default function PortfolioLoading() {
  return (
    <main className="relative min-h-screen bg-[#f4efed]">
      {/* Hero Skeleton */}
      <section className="bg-gradient-to-b from-[#1a1512] to-[#2a2522] px-4 py-16 md:py-24 lg:py-32">
        <div className="mx-auto max-w-3xl space-y-4 text-center">
          <div className="mx-auto h-4 w-24 animate-pulse rounded bg-[#3a3532]" />
          <div className="space-y-2">
            <div className="mx-auto h-8 w-64 animate-pulse rounded bg-[#3a3532] md:h-10 md:w-80" />
            <div className="mx-auto h-6 w-48 animate-pulse rounded bg-[#3a3532] md:h-8 md:w-60" />
          </div>
          <div className="mx-auto max-w-xl space-y-2">
            <div className="mx-auto h-3 w-full animate-pulse rounded bg-[#3a3532]" />
            <div className="mx-auto h-3 w-4/5 animate-pulse rounded bg-[#3a3532]" />
          </div>
        </div>
      </section>

      {/* Filter & Grid Skeleton */}
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16 lg:px-8 lg:py-20">
        {/* Filter skeleton — horizontal scroll single line */}
        <div className="mb-8 flex gap-2 overflow-hidden">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-9 w-20 flex-shrink-0 animate-pulse rounded-full bg-[#d5cfc9] md:h-11 md:w-24"
            />
          ))}
        </div>

        {/* Grid skeleton — 2 kolom di mobile */}
        <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-3">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl bg-white shadow-sm"
            >
              <div className="aspect-[4/3] animate-pulse bg-[#d5cfc9]" />
              <div className="space-y-2 p-4">
                <div className="h-4 w-3/4 animate-pulse rounded bg-[#d5cfc9]" />
                <div className="h-3 w-1/2 animate-pulse rounded bg-[#d5cfc9]" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Skeleton */}
      <section className="bg-[#1a1512] px-4 py-16 md:py-20">
        <div className="mx-auto max-w-2xl space-y-4 text-center">
          <div className="mx-auto h-7 w-72 animate-pulse rounded bg-[#3a3532] md:h-9 md:w-96" />
          <div className="space-y-2">
            <div className="mx-auto h-3 w-full max-w-md animate-pulse rounded bg-[#3a3532]" />
            <div className="mx-auto h-3 w-3/4 max-w-sm animate-pulse rounded bg-[#3a3532]" />
          </div>
          <div className="mx-auto mt-6 h-12 w-40 animate-pulse rounded-full bg-[#3a3532]" />
        </div>
      </section>
    </main>
  );
}