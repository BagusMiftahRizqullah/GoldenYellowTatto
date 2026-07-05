import React from 'react';
import HeroSection from '../components/home/HeroSection';
import AchievementsSection from '../components/home/AchievementsSection';
import AboutUsSection from '../components/home/AboutUsSection';
import StatsBanner from '../components/home/StatsBanner';
import PortfolioSection from '../components/home/PortfolioSection';
import ConsultationBanner from '../components/home/ConsultationBanner';
import StudioSection from '../components/home/StudioSection';
import ProcessSection from '../components/home/ProcessSection';
import FAQLegacySection from '../components/home/FAQLegacySection';
import CTABanner from '../components/home/CTABanner';
import TestimonialsSection from '../components/home/TestimonialsSection';

export default function Home() {
  return (
    <div className="flex flex-col w-full text-[#1A1A1A]">
      <HeroSection />
      <AchievementsSection />
      <AboutUsSection />
      <StatsBanner />
      <PortfolioSection />
      <ConsultationBanner />
      <StudioSection />
      <ProcessSection />
      <FAQLegacySection />
      <CTABanner />
      <TestimonialsSection />
    </div>
  );
}
