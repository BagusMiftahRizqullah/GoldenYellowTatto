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
import { createShuffleSeed, portfolioCategoryKey, seededShuffleByCategory } from "@/lib/seeded-shuffle";
import JsonLd from "@/components/JsonLd";
import { heroVideoSchema } from "@/lib/seo";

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
      items: seededShuffleByCategory(
        serializedItems,
        (item) => portfolioCategoryKey(item),
        shuffleSeed,
      ).slice(0, 12),
      categories,
      shuffleSeed,
    };
  },
  ["landing-portfolio-v2-random-all"],
  { revalidate: 60 },
);

const LANDING_SECTION_KEYS = [
  "hero",
  "achievements",
  "stats",
  "consultation",
  "landing_portfolio",
  "about",
  "faq",
  "cta",
] as const;

const getLandingSections = unstable_cache(
  async (): Promise<Record<string, Record<string, unknown>>> => {
    const result: Record<string, Record<string, unknown>> = {};
    const settings = await prisma.siteSetting.findMany({
      where: { key: { in: LANDING_SECTION_KEYS.map((section) => `landing_${section}`) } },
      select: { key: true, value: true },
    });
    for (const setting of settings) {
      try {
        result[setting.key.replace(/^landing_/, "")] = JSON.parse(setting.value) as Record<string, unknown>;
      } catch {
        // Invalid CMS JSON falls back inside the relevant section component.
      }
    }
    return result;
  },
  ["landing-sections-v1"],
  { revalidate: 60 },
);

export default async function Home() {
  let landingPortfolio: Awaited<ReturnType<typeof getLandingPortfolio>> = {
    items: [],
    categories: [],
    shuffleSeed: "landing-portfolio-fallback",
  };
  let landingSections: Record<string, Record<string, unknown>> = {};

  const [portfolioResult, sectionsResult] = await Promise.allSettled([
    getLandingPortfolio(),
    getLandingSections(),
  ]);

  if (portfolioResult.status === "fulfilled") {
    landingPortfolio = portfolioResult.value;
  } else {
    console.error(
      "Failed to prepare landing portfolio:",
      portfolioResult.reason,
    );
  }

  if (sectionsResult.status === "fulfilled") {
    landingSections = sectionsResult.value;
  } else {
    console.error("Failed to prepare landing sections:", sectionsResult.reason);
  }

  return (
    <div className="flex flex-col w-full bg-[#f4efed] text-[#1a1512]">
      <JsonLd data={heroVideoSchema()} />

      {/* 1. Hero — entrance lewat CSS, bukan FadeInSection: hero adalah konten
          pertama yang dilihat dan tidak boleh menunggu hydrate untuk terlihat. */}
      <div className="bg-[#0f0b0a] text-[#F5EFE6] animate-hero-fade">
        <HeroSection initialData={landingSections.hero} />
      </div>

      {/* 2. Achievements */}
      <FadeInSection delay={0.1} yOffset={40}>
        <AchievementsSection initialData={landingSections.achievements} />
      </FadeInSection>

      {/* 3. WHY GOLDEN YELLOW */}
      <FadeInSection delay={0.15} yOffset={40}>
        <StatsBanner initialData={landingSections.stats} />
      </FadeInSection>

      {/* 4. Consultation Banner */}
      <FadeInSection delay={0.2} yOffset={40}>
        <ConsultationBanner initialData={landingSections.consultation} />
      </FadeInSection>

      {/* 5. OUR WORK — Portfolio */}
      <FadeInSection delay={0.1} yOffset={50}>
        <PortfolioSection
          initialItems={landingPortfolio.items}
          initialCategories={landingPortfolio.categories}
          initialSectionData={landingSections.landing_portfolio}
          shuffleSeed={landingPortfolio.shuffleSeed}
        />
      </FadeInSection>

      {/* 6. Consultation Banner */}
      <FadeInSection delay={0.2} yOffset={40}>
        <ConsultationBanner initialData={landingSections.consultation} />
      </FadeInSection>

      {/* 7. ABOUT US */}
      <FadeInSection delay={0.15} yOffset={40}>
        <AboutUsSection initialData={landingSections.about} />
      </FadeInSection>

      {/* 8. FAQ */}
      <FadeInSection delay={0.15} yOffset={40}>
        <FAQSection initialData={landingSections.faq} />
      </FadeInSection>

      {/* 9. CTA Banner — dark bg */}
      <FadeInSection delay={0.2} yOffset={40}>
        <div className="bg-[#0f0b0a] text-[#F5EFE6]">
          <CTABanner initialData={landingSections.cta} />
        </div>
      </FadeInSection>
    </div>
  );
}
