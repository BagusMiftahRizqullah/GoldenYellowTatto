import React from "react";
import HeroSection from "@/components/home/HeroSection";
import AchievementsSection from "@/components/home/AchievementsSection";
import StatsBanner from "@/components/home/StatsBanner";
import ConsultationBanner from "@/components/home/ConsultationBanner";
import PortfolioSection from "@/components/home/PortfolioSection";
import AboutUsSection from "@/components/home/AboutUsSection";
import FAQSection from "@/components/home/FAQSection";
import CTABanner from "@/components/home/CTABanner";
import FadeInSection from "@/components/ui/FadeInSection";
import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import type { PortfolioItem } from "@/lib/api-client";
import { createShuffleSeed, seededShuffle } from "@/lib/seeded-shuffle";

export const revalidate = 60;

const getLandingPortfolio = unstable_cache(
  async (): Promise<{
    items: PortfolioItem[];
    categories: { id: string; name: string }[];
    shuffleSeed: string;
  }> => {
    const [items, categories] = await Promise.all([
      prisma.portfolioItem.findMany({
        select: {
          id: true,
          title: true,
          imageUrl: true,
          category: true,
          categoryId: true,
          createdAt: true,
          updatedAt: true,
          portfolioCategory: {
            select: { id: true, name: true, slug: true },
          },
        },
        orderBy: { updatedAt: "desc" },
      }),
      prisma.portfolioCategory.findMany({
        select: { id: true, name: true },
        orderBy: { name: "asc" },
      }),
    ]);

    const shuffleSeed = createShuffleSeed();
    const serializedItems = items.map((item) => ({
      ...item,
      published: true,
      createdAt: item.createdAt.toISOString(),
      updatedAt: item.updatedAt.toISOString(),
    }));

    return {
      items: seededShuffle(serializedItems, shuffleSeed).slice(0, 12),
      categories,
      shuffleSeed,
    };
  },
  ["landing-portfolio-v2-random-all"],
  { revalidate: 60 },
);

const getLandingHero = unstable_cache(
  async (): Promise<Record<string, unknown>> => {
    const setting = await prisma.siteSetting.findUnique({
      where: { key: "landing_hero" },
      select: { value: true },
    });

    if (!setting?.value) return {};

    try {
      return JSON.parse(setting.value) as Record<string, unknown>;
    } catch {
      return {};
    }
  },
  ["landing-hero-v1"],
  { revalidate: 60 },
);

export default async function Home() {
  let landingPortfolio: Awaited<ReturnType<typeof getLandingPortfolio>> = {
    items: [],
    categories: [],
    shuffleSeed: "landing-portfolio-fallback",
  };
  let landingHero: Record<string, unknown> = {};

  const [portfolioResult, heroResult] = await Promise.allSettled([
    getLandingPortfolio(),
    getLandingHero(),
  ]);

  if (portfolioResult.status === "fulfilled") {
    landingPortfolio = portfolioResult.value;
  } else {
    console.error(
      "Failed to prepare landing portfolio:",
      portfolioResult.reason,
    );
  }

  if (heroResult.status === "fulfilled") {
    landingHero = heroResult.value;
  } else {
    console.error("Failed to prepare landing hero:", heroResult.reason);
  }

  return (
    <div className="flex flex-col w-full bg-[#f4efed] text-[#1a1512]">
      {/* 1. Hero */}
      <FadeInSection delay={0} yOffset={30}>
        <div className="bg-[#0f0b0a] text-[#F5EFE6]">
          <HeroSection initialData={landingHero} />
        </div>
      </FadeInSection>

      {/* 2. AWARD-WINNING STUDIO */}
      <FadeInSection delay={0.1} yOffset={40}>
        <AchievementsSection />
      </FadeInSection>

      {/* 3. WHY GOLDEN YELLOW */}
      <FadeInSection delay={0.15} yOffset={40}>
        <StatsBanner />
      </FadeInSection>

      {/* 4. Consultation Banner */}
      <FadeInSection delay={0.2} yOffset={40}>
        <ConsultationBanner />
      </FadeInSection>

      {/* 5. OUR WORK — Portfolio */}
      <FadeInSection delay={0.1} yOffset={50}>
        <PortfolioSection
          initialItems={landingPortfolio.items}
          initialCategories={landingPortfolio.categories}
          shuffleSeed={landingPortfolio.shuffleSeed}
        />
      </FadeInSection>

      {/* 6. Consultation Banner */}
      <FadeInSection delay={0.2} yOffset={40}>
        <ConsultationBanner />
      </FadeInSection>

      {/* 7. ABOUT US */}
      <FadeInSection delay={0.15} yOffset={40}>
        <AboutUsSection />
      </FadeInSection>

      {/* 8. FAQ */}
      <FadeInSection delay={0.15} yOffset={40}>
        <FAQSection />
      </FadeInSection>

      {/* 9. CTA Banner — dark bg */}
      <FadeInSection delay={0.2} yOffset={40}>
        <div className="bg-[#0f0b0a] text-[#F5EFE6]">
          <CTABanner />
        </div>
      </FadeInSection>
    </div>
  );
}
