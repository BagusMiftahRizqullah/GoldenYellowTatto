"use client";

import React from "react";
import { useQueries } from "@tanstack/react-query";
import {
  fetchPublicSettings,
  fetchPublicArtists,
  fetchLandingPageSection,
  fetchPortfolios,
} from "@/lib/api-client";
import HeroSection from "@/components/home/HeroSection";
import AchievementsSection from "@/components/home/AchievementsSection";
import StatsBanner from "@/components/home/StatsBanner";
import ConsultationBanner from "@/components/home/ConsultationBanner";
import PortfolioSection from "@/components/home/PortfolioSection";
import AboutUsSection from "@/components/home/AboutUsSection";
import FAQSection from "@/components/home/FAQSection";
import CTABanner from "@/components/home/CTABanner";
import FadeInSection from "@/components/ui/FadeInSection";
export default function Home() {
  // Fetch semua data yang dibutuhkan section di level page.
  // Query key SAMA PERSIS dengan yang dipakai di hooks/usePublicQueries
  // agar komponen section membaca dari cache React Query.
  const results = useQueries({
    queries: [
      {
        queryKey: ["public", "settings"],
        queryFn: fetchPublicSettings,
        staleTime: 5 * 60 * 1000,
      },
      {
        queryKey: ["public", "artists"],
        queryFn: fetchPublicArtists,
        staleTime: 5 * 60 * 1000,
      },
      {
        queryKey: ["public", "landingPage", "hero"],
        queryFn: () => fetchLandingPageSection("hero"),
        staleTime: 2 * 60 * 1000,
      },
      {
        queryKey: ["public", "portfolios", { limit: 8 }],
        queryFn: () => fetchPortfolios({ limit: 8 }),
        staleTime: 2 * 60 * 1000,
      },
    ],
  });

  const allPending = results.some((r) => r.isPending);

  // Jangan render apa pun selama data belum siap
  if (allPending) {
    return null;
  }

  // Semua data sudah siap — render semua section dengan animasi fade-in
  return (
    <div className="flex flex-col w-full bg-[#f4efed] text-[#1a1512]">
      {/* 1. Hero — dark bg */}
      <FadeInSection delay={0} yOffset={30}>
        <div className="bg-[#0f0b0a] text-[#F5EFE6]">
          <HeroSection />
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
        <PortfolioSection />
      </FadeInSection>

      {/* 6. Consult Banner */}
      <FadeInSection delay={0.15} yOffset={40}>
        <ConsultationBanner />
      </FadeInSection>

      {/* 7. ABOUT US */}
      <FadeInSection delay={0.15} yOffset={40}>
        <AboutUsSection />
      </FadeInSection>

      {/* 8. GOOGLE REVIEWS */}
      {/* Placeholder — komponen review akan ditambahkan */}

      {/* 9. FAQ */}
      <FadeInSection delay={0.15} yOffset={40}>
        <FAQSection />
      </FadeInSection>

      {/* 10. CTA Banner — dark bg */}
      <FadeInSection delay={0.2} yOffset={40}>
        <div className="bg-[#0f0b0a] text-[#F5EFE6]">
          <CTABanner />
        </div>
      </FadeInSection>
    </div>
  );
}