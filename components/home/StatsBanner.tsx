"use client";

import React from "react";
import {
  ShieldCheck,
  Trophy,
  Gem,
  PlusCircle,
  Users,
  Star,
  Award,
  Heart,
} from "lucide-react";
import { usePublicLandingPageSection } from "@/hooks/usePublicQueries";

// Mapping name ikon ke komponen Lucide
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ShieldCheck,
  Trophy,
  Gem,
  PlusCircle,
  Users,
  Star,
  Award,
  Heart,
};

interface FeatureItem {
  iconName: string;
  title: string;
  description: string;
}

const defaults: FeatureItem[] = [
  {
    iconName: "ShieldCheck",
    title: "ORIGINAL ART",
    description: "100% custom design for one-of-a-kind results.",
  },
  {
    iconName: "Trophy",
    title: "AWARD-WINNING",
    description: "Recognized for quality, creativity, and consistency.",
  },
  {
    iconName: "Gem",
    title: "PREMIUM\nEXPERIENCE",
    description: "Comfortable studio, friendly team, and personalized service.",
  },
  {
    iconName: "PlusCircle",
    title: "HIGHEST HYGIENE\nSTANDARDS",
    description: "Sterile equipment, disposable needles, and strict hygiene protocols.",
  },
  {
    iconName: "Users",
    title: "BUILT ON TRUST",
    description: "Honest communication and long-term relationships with every client.",
  },
];

export default function StatsBanner() {
  const { data: fetchedData, isLoading } = usePublicLandingPageSection("stats");

  const items: FeatureItem[] =
    fetchedData && Array.isArray((fetchedData as Record<string, unknown>)?.items)
      ? ((fetchedData as Record<string, unknown>).items as FeatureItem[])
      : defaults;

  // Skeleton loading
  if (isLoading && !fetchedData) {
    return (
      <section className="py-16 bg-[#f4efed] border-y border-black/5">
        <div className="container mx-auto px-4 lg:px-8 animate-pulse">
          <div className="h-7 w-64 bg-[#d5cfc9] rounded mx-auto mb-12" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-[42px] h-[42px] bg-[#d5cfc9] rounded-full mb-5" />
                <div className="h-4 w-24 bg-[#d5cfc9] rounded mb-4" />
                <div className="h-3 w-36 bg-[#d5cfc9] rounded" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-[#f4efed] text-foreground border-y border-black/5">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Title */}
        <h3 className="text-xl md:text-2xl font-serif font-bold text-[#ba8426] text-center mb-12 tracking-wide">
          WHY GOLDEN YELLOW
        </h3>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-6">
          {items.map((feature, i) => {
            const IconComponent = iconMap[feature.iconName] || ShieldCheck;
            return (
              <div key={i} className="flex flex-col items-center text-center px-2">
                <div className="mb-5 text-[#ba8426]">
                  <IconComponent className="w-[42px] h-[42px] stroke-[1.5]" />
                </div>
                <h4 className="text-[13px] md:text-sm font-bold tracking-[0.1em] uppercase mb-4 whitespace-pre-line h-auto lg:h-[40px] flex items-center justify-center">
                  {feature.title}
                </h4>
                <p className="text-[14px] leading-[1.6] text-foreground/80 max-w-[240px]">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
