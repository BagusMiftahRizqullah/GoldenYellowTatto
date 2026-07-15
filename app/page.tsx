import React from 'react';
import dynamic from 'next/dynamic';
import {
  HeroSectionSkeleton,
  AchievementsSectionSkeleton,
  StatsBannerSkeleton,
  ConsultationBannerSkeleton,
  PortfolioSectionSkeleton,
  AboutUsSectionSkeleton,
  FAQSectionSkeleton,
  CTABannerSkeleton,
} from '@/components/ui/SectionSkeleton';

const HeroSection = dynamic(() => import('../components/home/HeroSection'), {
  loading: () => <HeroSectionSkeleton />,
  ssr: true,
});
const AchievementsSection = dynamic(() => import('../components/home/AchievementsSection'), {
  loading: () => <AchievementsSectionSkeleton />,
  ssr: true,
});
const ConsultationBanner = dynamic(() => import('../components/home/ConsultationBanner'), {
  loading: () => <ConsultationBannerSkeleton />,
  ssr: true,
});
const PortfolioSection = dynamic(() => import('../components/home/PortfolioSection'), {
  loading: () => <PortfolioSectionSkeleton />,
  ssr: true,
});
const AboutUsSection = dynamic(() => import('../components/home/AboutUsSection'), {
  loading: () => <AboutUsSectionSkeleton />,
  ssr: true,
});
const FAQSection = dynamic(() => import('../components/home/FAQSection'), {
  loading: () => <FAQSectionSkeleton />,
  ssr: true,
});
const CTABanner = dynamic(() => import('../components/home/CTABanner'), {
  loading: () => <CTABannerSkeleton />,
  ssr: true,
});
const StatsBanner = dynamic(() => import('@/components/home/StatsBanner'), {
  loading: () => <StatsBannerSkeleton />,
  ssr: true,
});

export default function Home() {
  return (
    <div className="flex flex-col w-full bg-[#f4efed] text-[#1a1512]">
      {/* 1. Hero — dark bg */}
      <div className="bg-[#0f0b0a] text-[#F5EFE6]">
        <HeroSection />
      </div>

      {/* 2. AWARD-WINNING STUDIO */}
      <AchievementsSection />

      {/* 3. WHY GOLDEN YELLOW */}
      <StatsBanner />

      {/* 4. Consultation Banner */}
      <ConsultationBanner />

      {/* 5. OUR WORK — Portfolio */}
      <PortfolioSection />

      {/* 6. Consult Banner */}
      <ConsultationBanner />

      {/* 7. ABOUT US */}
      <AboutUsSection />

      {/* 8. GOOGLE REVIEWS */}
      {/* Placeholder — komponen review akan ditambahkan */}

      {/* 9. FAQ */}
      <FAQSection />

      {/* 10. CTA Banner — dark bg */}
      <div className="bg-[#0f0b0a] text-[#F5EFE6]">
        <CTABanner />
      </div>
    </div>
  );
}
