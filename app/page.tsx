import React from 'react';
import HeroSection from '../components/home/HeroSection';
import AchievementsSection from '../components/home/AchievementsSection';
import StudioSection from '../components/home/StudioSection';
import ConsultationBanner from '../components/home/ConsultationBanner';
import PortfolioSection from '../components/home/PortfolioSection';
import AboutUsSection from '../components/home/AboutUsSection';
import FAQSection from '../components/home/FAQSection';
import CTABanner from '../components/home/CTABanner';
import StatsBanner from '@/components/home/StatsBanner';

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