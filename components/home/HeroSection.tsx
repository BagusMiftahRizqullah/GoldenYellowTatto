'use client';

import React from 'react';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen min-h-[650px] max-h-[900px] overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/hero-bg.webp"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay with gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f0b0a]/95 via-[#0f0b0a]/80 to-[#0f0b0a]/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f0b0a] via-transparent to-[#0f0b0a]/30" />

      {/* Gold accent lines - left */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-2 pl-8 lg:pl-14 pointer-events-none">
        <div className="w-[1px] h-16 bg-[#C9A74B]/30" />
        <div className="w-[1px] h-24 bg-[#C9A74B]/50" />
        <div className="w-[1px] h-16 bg-[#C9A74B]/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-14 h-full flex items-center">
        <div className="max-w-2xl lg:max-w-3xl">
          {/* Label */}
          <div className="flex items-center gap-3">
            <p className="text-[28px] font-serif font-bold  uppercase text-[#ba8426]">
              MORE THAN INK
            </p>
          </div>

          {/* Main Heading */}
          <h1 className="text-[2rem] md:text-[3.5rem] lg:text-[4.5rem] font-serif font-bold text-[#F5EFE6] leading-[1.1] mb-6 tracking-tight">
            TIMELESS ART,
            <br />
            MADE FOR YOU.
          </h1>

          {/* Description */}
          <p className="text-sm md:text-base text-[#A89F91] max-w-lg leading-relaxed mb-10">
            Custom tattoos with meaning, precision, and care.
            <br />
            Every piece is unique—just like you.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <Link
              href="/booking"
              className="group inline-flex items-center gap-3 bg-[#ba8426] hover:bg-[#d4a03c] text-[#F5EFE6] text-[11px] font-bold tracking-[0.2em] uppercase py-4 px-10 rounded-md transition-all duration-300"
            >
              Book Consultation
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </Link>

            <Link
              href="/portfolio"
              className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#F5EFE6] hover:text-[#C9A74B] py-4 px-10 transition-colors border border-[#F5EFE6]/20 hover:border-[#C9A74B]/40"
            >
              View Portofolio
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2 animate-pulse">
          <span className="text-[8px] font-bold tracking-[0.3em] uppercase text-[#A89F91]">
            Scroll
          </span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-[#C9A74B]/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}