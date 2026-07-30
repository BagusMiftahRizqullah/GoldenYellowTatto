'use client';

import React, { useState } from 'react';
import Image from "next/image";
import { usePublicLandingPageSectionWithInitialData } from "@/hooks/usePublicQueries";

interface AwardItem {
  year: string;
  title: string;
  subtitle: string;
}

interface AchievementsSectionData {
  title?: string;
  titleColor?: string;
  titleFont?: string;
  items?: AwardItem[];
}

const defaultAchievements: AwardItem[] = [
  { year: "2018", title: "THE BEST STUDIO", subtitle: "Local Tattoo Expo" },
  { year: "2019", title: "BEST OF SHOW", subtitle: "International Convention" },
  { year: "2020", title: "FIRST BEST TATTOO", subtitle: "Asian Ink Festival" },
  { year: "2021", title: "BEST OF DAY", subtitle: "Thailand Tattoo Expo" },
  { year: "2022", title: "AND MORE", subtitle: "Multiple Awards" },
  { year: "2023", title: "MASTER CRAFT", subtitle: "European Tattoo Show" },
  { year: "2024", title: "BEST REALISM", subtitle: "Global Ink Masters" }
];

// Filter emas untuk image arch dekoratif (bingkai pilar kiri/kanan)
const archFilter = 'invert(67%) sepia(44%) saturate(878%) hue-rotate(2deg) brightness(92%) contrast(89%)';

const ArchFrame = ({ src, alt, side }: { src: string; alt: string; side: 'left' | 'right' }) => (
  <Image
    src={src}
    alt={alt}
    width={28}
    height={64}
    className={`absolute ${side}-0 top-1/2 -translate-y-1/2 opacity-80 w-[18%] h-auto`}
    style={{ filter: archFilter }}
  />
);

const AwardItemComponent = ({ award }: { award: AwardItem }) => (
  <div className="flex items-center justify-center relative w-[28%] max-w-[200px] aspect-[4/3] shrink-0">
    <ArchFrame src="/arch-left.webp" alt="Left Frame" side="left" />
    <div className="flex flex-col items-center justify-center text-center px-3 w-full">
      <span className="text-[clamp(6px,1.4vw,10px)] font-bold tracking-[0.1em] uppercase text-[#1A1A1A] whitespace-normal w-full leading-tight">{award.title}</span>
      <span className="text-[clamp(10px,2.2vw,18px)] font-bold my-1 text-[#1A1A1A] leading-tight">{award.year}</span>
      <span className="text-[clamp(5px,1.1vw,9px)] font-bold tracking-[0.1em] uppercase text-gray-500 whitespace-normal w-full leading-tight">{award.subtitle}</span>
    </div>
    <ArchFrame src="/arch-right.webp" alt="Right Frame" side="right" />
  </div>
);

export default function AchievementsSection({ initialData = {} }: { initialData?: Record<string, unknown> }) {
  const [expanded, setExpanded] = useState(false);
  const { data } = usePublicLandingPageSectionWithInitialData("achievements", initialData);
  const section = (data || {}) as AchievementsSectionData;
  const title = section.title || "AWARD-WINNING STUDIO";
  const titleColor = section.titleColor || "#1a1a1a";
  const titleFont = section.titleFont || "font-serif";

  const achievements = section.items && section.items.length > 0 ? section.items : defaultAchievements;

  // Group items into rows of 3
  const groupIntoRows = (items: AwardItem[]) => {
    const result: AwardItem[][] = [];
    for (let i = 0; i < items.length; i += 3) {
      result.push(items.slice(i, i + 3));
    }
    return result;
  };

  // Collapsed: 5 items → [[1,2,3], [4,5]]
  // Expanded: all items
  const collapsedRows = groupIntoRows(achievements.slice(0, 5));
  const expandedRows = groupIntoRows(achievements);

  return (
    <section className="pt-16 pb-8 bg-[#f4efed] border-t border-[#C4BCB3]/30 overflow-hidden relative">
      <div className="container mx-auto px-4 lg:px-12 text-center relative z-10">
        <h2 className={`text-xl md:text-2xl font-bold uppercase mb-3 ${titleFont}`} style={{ color: titleColor }}>
          {title}
        </h2>
      </div>

      {/* Mobile/Tablet Layout: collapsible rows */}
      <div className="flex flex-col items-center gap-3 sm:gap-4 px-2 sm:px-4 max-w-5xl mx-auto lg:hidden">
        {/* Row 1: always 3 items (unchanged) */}
        {(() => {
          const row = expanded ? expandedRows[0] : collapsedRows[0];
          return (
            <div className="flex justify-center gap-3 sm:gap-4 w-full">
              {row.map((award, i) => (
                <AwardItemComponent key={`row1-${i}`} award={award} />
              ))}
            </div>
          );
        })()}

        {/* Row 2: 2 items collapsed (centered) → 3 items expanded */}
        {(() => {
          const row = expanded ? expandedRows[1] : collapsedRows[1];
          const needsCentering = row.length < 3;
          return (
            <div className="flex justify-center gap-3 sm:gap-4 w-full">
              {needsCentering && <div className="w-[14%] max-w-[100px] shrink-0" />}
              {row.map((award, i) => (
                <AwardItemComponent key={`row2-${i}`} award={award} />
              ))}
              {needsCentering && <div className="w-[14%] max-w-[100px] shrink-0" />}
            </div>
          );
        })()}

        {/* Row 3: 1 item centered, only when expanded — with animation */}
        <div
          className="flex justify-center gap-3 sm:gap-4 w-full overflow-hidden transition-all duration-500 ease-in-out"
          style={{
            maxHeight: expanded ? "300px" : "0px",
            opacity: expanded ? 1 : 0,
            marginTop: expanded ? undefined : "0px",
          }}
        >
          {expandedRows.length > 2 && (
            <>
              <div className="w-[14%] max-w-[100px] shrink-0" />
              {expandedRows[2].map((award, i) => (
                <AwardItemComponent key={`row3-${i}`} award={award} />
              ))}
              <div className="w-[14%] max-w-[100px] shrink-0" />
            </>
          )}
        </div>
      </div>

      {/* Desktop Layout: 1 line, 5 items */}
      <div className="hidden lg:flex justify-center items-center gap-2 xl:gap-4 px-2 xl:px-4 max-w-7xl mx-auto lg:scale-90 xl:scale-100">
        {achievements.slice(0, 5).map((award, i) => (
          <AwardItemComponent key={`desktop-${i}`} award={award} />
        ))}
      </div>

      {/* AND MORE AWARDS Button */}
      {achievements.length > 5 && (
        <>
          <style
            dangerouslySetInnerHTML={{
              __html: `
                @keyframes bounce-up-down{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
                @keyframes fade-slide-in{from{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:translateY(0)}}
              `
            }}
          />
          <div className="flex justify-center mt-2 lg:hidden">
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex flex-col items-center gap-0.5 text-[#ba8426] hover:text-[#d4a03c] transition-colors text-xs sm:text-sm font-bold uppercase tracking-[0.15em]"
              style={{ animation: !expanded ? "bounce-up-down 2s ease-in-out infinite" : undefined }}
            >
              {expanded ? "SHOW LESS" : "AND MORE AWARDS"}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 sm:w-8 sm:h-8 transition-transform duration-300"
                style={{ transform: expanded ? "rotate(180deg)" : "rotate(0deg)" }}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 9l6 6 6-6"/>
              </svg>
            </button>
          </div>
        </>
      )}
    </section>
  );
}
