"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { HeroSectionSkeleton } from "@/components/ui/SectionSkeleton";

interface HeroData {
  backgroundType: string;
  backgroundVideo: string;
  backgroundImage: string;
  label: string;
  labelColor: string;
  labelFont: string;
  headingLine1: string;
  headingLine2: string;
  headingColor: string;
  headingFont: string;
  descriptionLine1: string;
  descriptionLine2: string;
  descriptionColor: string;
  descriptionFont: string;
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText: string;
  secondaryButtonLink: string;
}

const defaults: HeroData = {
  backgroundType: "video",
  backgroundVideo: "/hero-video.mp4",
  backgroundImage: "/hero-bg.webp",
  label: "MORE THAN INK",
  labelColor: "#ba8426",
  labelFont: "font-serif",
  headingLine1: "TIMELESS ART,",
  headingLine2: "MADE FOR YOU.",
  headingColor: "#F5EFE6",
  headingFont: "font-serif",
  descriptionLine1: "Custom tattoos with meaning, precision, and care.",
  descriptionLine2: "Every piece is unique—just like you.",
  descriptionColor: "#A89F91",
  descriptionFont: "font-sans",
  primaryButtonText: "Book Consultation",
  primaryButtonLink: "/booking",
  secondaryButtonText: "View Portofolio",
  secondaryButtonLink: "/portfolio",
};

export default function HeroSection() {
  const [hero, setHero] = useState<HeroData>(defaults);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/landing-page/hero")
      .then((res) => res.json())
      .then((data) => {
        setHero({ ...defaults, ...data });
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <HeroSectionSkeleton />;
  }

  return (
    <section className="relative w-full h-screen min-h-[650px] max-h-[900px] overflow-hidden">
      {/* Background: Video or Image */}
      {hero.backgroundType === "video" ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={hero.backgroundImage}
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={hero.backgroundVideo} type="video/mp4" />
        </video>
      ) : (
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url('${hero.backgroundImage}')` }}
        />
      )}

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
            <p
              className={`text-[28px] font-bold uppercase ${hero.labelFont}`}
              style={{ color: hero.labelColor }}
            >
              {hero.label}
            </p>
          </div>

          {/* Main Heading */}
          <h1
            className={`text-[2rem] md:text-[3.5rem] lg:text-[4.5rem] font-bold leading-[1.1] mb-6 tracking-tight ${hero.headingFont}`}
            style={{ color: hero.headingColor }}
          >
            {hero.headingLine1}
            <br />
            {hero.headingLine2}
          </h1>

          {/* Description */}
          <p
            className={`text-sm md:text-base max-w-lg leading-relaxed mb-10 ${hero.descriptionFont}`}
            style={{ color: hero.descriptionColor }}
          >
            {hero.descriptionLine1}
            <br />
            {hero.descriptionLine2}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <Link
              href={hero.primaryButtonLink}
              className="group inline-flex items-center gap-3 bg-[#ba8426] hover:bg-[#d4a03c] text-[#F5EFE6] text-[11px] font-bold tracking-[0.2em] uppercase py-4 px-10 rounded-md transition-all duration-300"
            >
              {hero.primaryButtonText}
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </Link>

            <Link
              href={hero.secondaryButtonLink}
              className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#F5EFE6] hover:text-[#C9A74B] py-4 px-10 transition-colors border border-[#F5EFE6]/20 hover:border-[#C9A74B]/40"
            >
              {hero.secondaryButtonText}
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