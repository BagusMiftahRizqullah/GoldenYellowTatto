"use client";

import React from "react";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { useUIStore } from "@/stores/uiStore";
import { usePublicLandingPageSectionWithInitialData } from "@/hooks/usePublicQueries";

// Helper: ambil URL proxy dari path Minio (untuk public)
function getPublicProxyUrl(p: string | undefined) {
  if (!p || typeof p !== "string" || p.trim().length === 0) return undefined;
  const path = p.replace(/^\/+/, "");
  // Gunakan public media proxy, bukan admin
  return `/api/media/proxy/${path}`;
}

export default function ConsultationBanner({ initialData = {} }: { initialData?: Record<string, unknown> }) {
  const { openSocialMediaModal } = useUIStore();
  const { data } = usePublicLandingPageSectionWithInitialData("consultation", initialData);

  const sectionData = (data as Record<string, string>) ?? {};

  // ── Teks ──────────────────────────────────────────────
  const leftTitle = sectionData?.leftTitle ?? "Ready to Wear\nYour Story?";
  const leftSubtitle = sectionData?.leftSubtitle ?? "Let's create something timeless\ntogether.";
  const centerText = sectionData?.centerText ?? "LET'S DO CONSULTATION";
  const buttonText = sectionData?.buttonText ?? "BOOK NOW";

  // ── Color ─────────────────────────────────────────────
  const leftTitleColor = sectionData?.leftTitleColor ?? "#ba8426";
  const leftSubtitleColor = sectionData?.leftSubtitleColor ?? "#ffffff";
  const centerTextColor = sectionData?.centerTextColor ?? "#ba8426";
  const buttonBgColor = sectionData?.buttonBgColor ?? "#ba8426";
  const buttonTextColor = sectionData?.buttonTextColor ?? "#ffffff";
  const backgroundColor = sectionData?.backgroundColor ?? "#0f0b0a";

  // ── Font ──────────────────────────────────────────────
  const leftTitleFont = sectionData?.leftTitleFont ?? "font-serif";
  const centerTextFont = sectionData?.centerTextFont ?? "font-serif";

  // ── Background Image ──────────────────────────────────
  const bgImagePath = sectionData?.bgImagePath ?? "";
  const bgImageUrl = getPublicProxyUrl(bgImagePath);

  return (
    <section
      className="relative py-8 md:py-10 lg:py-6 overflow-hidden"
      style={{ backgroundColor: backgroundColor }}
    >
      {/* Background Image Overlay */}
      {bgImageUrl && (
        <div className="absolute inset-0 opacity-30">
          <OptimizedImage
            src={bgImageUrl}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            placeholderColor={backgroundColor}
          />
        </div>
      )}

      <div className="relative container mx-auto px-4 lg:px-12 flex flex-row justify-between items-center gap-1.5 md:gap-4 lg:gap-0">
        {/* Left — Title + Subtitle */}
        <div className="hidden lg:block lg:w-1/4">
          <h3
            className={`text-[1.9rem] ${leftTitleFont} leading-tight mb-1 whitespace-pre-line`}
            style={{ color: leftTitleColor }}
          >
            {leftTitle}
          </h3>
          <p
            className="text-[12px] font-sans lowercase tracking-wide whitespace-pre-line"
            style={{ color: leftSubtitleColor }}
          >
            {leftSubtitle}
          </p>
        </div>

        {/* Center text */}
        <div className="text-left lg:text-center lg:w-2/4 shrink-0">
          <h2
            className={`text-[0.85rem] md:text-[2rem] lg:text-[2.5rem] ${centerTextFont} tracking-wider uppercase whitespace-nowrap`}
            style={{ color: centerTextColor }}
          >
            {centerText}
          </h2>
        </div>

        {/* Right button */}
        <div className="flex justify-end lg:justify-end lg:w-1/4 shrink-0">
          <button
            onClick={openSocialMediaModal}
            className="text-[8px] md:text-[10px] font-bold uppercase tracking-[0.15em] py-2 md:py-4 px-4 md:px-9 transition-colors inline-block whitespace-nowrap cursor-pointer hover:opacity-90"
            style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
          >
            {buttonText}
          </button>
        </div>
      </div>
    </section>
  );
}
