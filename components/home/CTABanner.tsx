"use client";

import React from "react";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { useUIStore } from "@/stores/uiStore";
import { usePublicLandingPageSectionWithInitialData } from "@/hooks/usePublicQueries";

function getProxyUrl(p: string | undefined) {
  if (!p || typeof p !== "string" || p.trim().length === 0) return undefined;
  const path = p.replace(/^\/+/, "");
  return `/api/media/proxy/${path}`;
}

export default function CTABanner({ initialData = {} }: { initialData?: Record<string, unknown> }) {
  const { openSocialMediaModal } = useUIStore();
  const { data } = usePublicLandingPageSectionWithInitialData("cta", initialData);

  const sectionData = (data as Record<string, string>) ?? {};

  const title = sectionData?.title ?? "READY TO GET INKED?";
  const titleColor = sectionData?.titleColor ?? "#ede8e1";
  const titleFont = sectionData?.titleFont ?? "font-serif";
  const description = sectionData?.description ?? "Let's create something timeless together.";
  const descriptionColor = sectionData?.descriptionColor ?? "#9ca3af";
  const linkText = sectionData?.linkText ?? "BOOK CONSULTATION";
  const bgColor = sectionData?.bgColor ?? "#2a2a2a";
  const bgImagePath = sectionData?.bgImagePath ?? "";
  const bgImageUrl = getProxyUrl(bgImagePath) ?? "/about-us.webp";

  return (
    <section
      className="relative py-12 overflow-hidden"
      style={{ backgroundColor: bgColor }}
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 mix-blend-luminosity opacity-40">
        <OptimizedImage
          src={bgImageUrl}
          alt="Black and grey back tattoo masterpiece"
          fill
          sizes="100vw"
          className="object-cover"
          placeholderColor={bgColor}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/80 to-transparent"></div>

      <div className="container mx-auto px-4 lg:px-12 flex flex-col items-start md:items-center text-left md:text-center relative z-10">
        <h2
          className={`w-full text-[1.8rem] md:text-[2.2rem] ${titleFont} font-bold mb-3 leading-tight tracking-wide`}
          style={{ color: titleColor }}
        >
          {title}
        </h2>
        <p
          className="text-sm md:text-[24px] font-sans mb-6 lowercase tracking-wide"
          style={{ color: descriptionColor }}
        >
          {description}
        </p>
        <button
          onClick={openSocialMediaModal}
          className="inline-flex items-center gap-2 bg-[#ba8426] hover:bg-[#d4a03c] text-white text-[9px] font-bold uppercase tracking-[0.2em] py-3 px-8 transition-colors cursor-pointer"
        >
          {linkText}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-3.5 h-3.5 md:hidden"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}
