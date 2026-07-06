import React from 'react';
import HeroSection from '../components/home/HeroSection';
import AchievementsSection from '../components/home/AchievementsSection';
import AboutUsSection from '../components/home/AboutUsSection';
import StatsBanner from '../components/home/StatsBanner';
import PortfolioSection from '../components/home/PortfolioSection';
import ConsultationBanner from '../components/home/ConsultationBanner';
import StudioSection from '../components/home/StudioSection';
import ProcessSection from '../components/home/ProcessSection';
import LegacyTimelineSection from '../components/home/LegacyTimelineSection';
import CTABanner from '../components/home/CTABanner';
import ArtistsSection from '../components/home/ArtistsSection';
import FAQSection from '../components/home/FAQSection';
import FeaturedMasterpiecesSection from '../components/home/FeaturedMasterpiecesSection';

export default function Home() {
  return (
    <div className="flex flex-col w-full text-[#1A1A1A]">
      <HeroSection />
      <AchievementsSection />
      <AboutUsSection />
      <StatsBanner />
      <FeaturedMasterpiecesSection />
      <PortfolioSection />
      <ConsultationBanner />
      <StudioSection />
      <ProcessSection />
      <LegacyTimelineSection />
      <CTABanner />
      <ArtistsSection />
      <FAQSection />
    </div>
  );
}
