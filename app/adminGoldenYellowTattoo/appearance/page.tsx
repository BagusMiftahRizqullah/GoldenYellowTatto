"use client";

import { useState } from "react";
import { Palette, Layout, ChevronRight, ArrowLeft, Globe, FileText } from "lucide-react";
import HeroSectionEditor from "@/components/admin/HeroSectionEditor";
import AboutUsSectionEditor from "@/components/admin/AboutUsSectionEditor";
import AboutPageEditor from "@/components/admin/AboutPageEditor";
import AchievementsSectionEditor from "@/components/admin/AchievementsSectionEditor";
import ProcessSectionEditor from "@/components/admin/ProcessSectionEditor";
import StudioSectionEditor from "@/components/admin/StudioSectionEditor";
import CTASectionEditor from "@/components/admin/CTASectionEditor";
import StudioPageEditor from "@/components/admin/StudioPageEditor";
import ArtistsSectionEditor from "@/components/admin/ArtistsSectionEditor";
import PortfolioPageEditor from "@/components/admin/PortfolioPageEditor";
import ContactSectionEditor from "@/components/admin/ContactSectionEditor";
import ContactPageEditor from "@/components/admin/ContactPageEditor";
import BlogSectionEditor from "@/components/admin/BlogSectionEditor";
import StatsBannerSectionEditor from "@/components/admin/StatsBannerSectionEditor";
import ConsultationSectionEditor from "@/components/admin/ConsultationSectionEditor";
import PortfolioSectionEditor from "@/components/admin/PortfolioSectionEditor";
import FAQSectionEditor from "@/components/admin/FAQSectionEditor";

// ── Types ──────────────────────────────────────────────
type PageKey = "landing" | "about" | "process" | "studio" | "artists" | "portfolio" | "contact" | "blog" | "booking";
type SectionKey = "hero" | "about" | "about_page" | "achievements" | "stats" | "process" | "studio" | "studio_page" | "cta" | "artists" | "portfolio" | "portfolio_page" | "contact" | "contact_page" | "blog" | "consultation" | "landing_portfolio" | "faq";

interface SectionDef {
  key: SectionKey;
  label: string;
  description: string;
}

interface PageDef {
  key: PageKey;
  label: string;
  path: string;
  description: string;
  sections: SectionKey[];
}

// ── Component Registry ─────────────────────────────────
const sectionEditors: Record<SectionKey, React.ComponentType> = {
  hero: HeroSectionEditor,
  about: AboutUsSectionEditor,
  about_page: AboutPageEditor,
  achievements: AchievementsSectionEditor,
  process: ProcessSectionEditor,
  studio: StudioSectionEditor,
  studio_page: StudioPageEditor,
  cta: CTASectionEditor,
  artists: ArtistsSectionEditor,
  portfolio: PortfolioPageEditor,
  portfolio_page: PortfolioPageEditor,
  contact: ContactSectionEditor,
  contact_page: ContactPageEditor,
  blog: BlogSectionEditor,
  stats: StatsBannerSectionEditor,
  consultation: ConsultationSectionEditor,
  landing_portfolio: PortfolioSectionEditor,
  faq: FAQSectionEditor,
};

const sectionLabels: Record<SectionKey, { label: string; description: string }> = {
  hero: { label: "Hero Section", description: "Manage the background, heading, description, and CTA button" },
  about: { label: "About Us Section", description: "Manage the About Us title, description, and content" },
  about_page: { label: "About Page Editor", description: "Edit page /about — Hero, Story, Awards & CTA" },
  achievements: { label: "Achievements Section", description: "Manage statistics and awards" },
  process: { label: "Process Section", description: "Manage the title and process steps" },
  studio: { label: "Studio Section", description: "Manage the studio title, description, image, and features" },
  studio_page: { label: "Studio Page Editor", description: "Edit page /studio — Hero, Story, Gallery, Features, Environment & Visit" },
  cta: { label: "CTA Banner", description: "Manage the headline, description, and CTA button" },
  artists: { label: "Artists Page", description: "Manage the Artists page content" },
  portfolio: { label: "Portfolio Page Editor", description: "Edit page /portfolio — Hero, Featured, Gallery, CTA" },
  portfolio_page: { label: "Portfolio Page Editor (Full)", description: "Edit page /portfolio — Hero, Featured, Category, Items, CTA" },
  contact: { label: "Contact Page", description: "Manage the Contact page content" },
  contact_page: { label: "Contact Page Editor", description: "Edit page /contact — Hero, Info Cards, Form, Location, FAQ & CTA" },
  blog: { label: "Blog Page", description: "Manage the Blog page content" },
  stats: { label: "Stats Banner", description: "Manage the title, description, and statistics" },
  consultation: { label: "Consultation Banner", description: "Manage the left text, center text, and consultation button" },
  landing_portfolio: { label: "Portfolio Section (Landing)", description: "Manage the portfolio items displayed on the landing page" },
  faq: { label: "FAQ Section", description: "Manage the FAQ title, description, and question-and-answer list" },
};

const pages: PageDef[] = [
  {
    key: "landing",
    label: "Landing Page",
    path: "/",
    description: "Website home page",
      sections: ["hero", "about", "achievements", "stats", "consultation", "studio", "cta", "landing_portfolio", "faq"],
  },
  {
    key: "about",
    label: "About Page",
    path: "/about",
    description: "About Us page",
    sections: ["about_page", "cta"],
  },
  {
    key: "process",
    label: "Process Page",
    path: "/process",
    description: "Tattoo process page",
      sections: ["process"],
  },
  {
    key: "studio",
    label: "Studio Page",
    path: "/studio",
    description: "Studio and workspace page",
    sections: ["studio_page", "cta"],
  },
  {
    key: "artists",
    label: "Artists Page",
    path: "/artists",
    description: "Artists and portfolio listing page",
    sections: ["artists", "cta"],
  },
  {
    key: "portfolio",
    label: "Portfolio Page",
    path: "/portfolio",
    description: "Tattoo portfolio page",
    sections: ["portfolio_page", "cta"],
  },
  {
    key: "contact",
    label: "Contact Page",
    path: "/contact",
    description: "Studio contact and location page",
    sections: ["contact_page"],
  },
  {
    key: "blog",
    label: "Blog Page",
    path: "/blogs",
    description: "Blog and articles page",
    sections: ["blog", "cta"],
  },
  {
    key: "booking",
    label: "Booking Page",
    path: "/booking",
    description: "Coming soon",
    sections: [],
  },
];

// ── Component ──────────────────────────────────────────
export default function AppearancePage() {
  const [activePage, setActivePage] = useState<PageKey | null>(null);
  const [activeSection, setActiveSection] = useState<SectionKey | null>(null);

  const handleBackToPages = () => {
    setActivePage(null);
    setActiveSection(null);
  };

  const handleBackToSections = () => {
    setActiveSection(null);
  };

  const currentPage = pages.find((p) => p.key === activePage);
  const EditorComponent = activeSection ? sectionEditors[activeSection] : null;

  // ── Level 3: Editor ──────────────────────────────────
  if (activeSection && EditorComponent) {
    return (
      <div>
        <button
          onClick={handleBackToSections}
          className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50 hover:text-[#ba8426] mb-6 transition-colors"
        >
          <ArrowLeft size={14} />
          Back to {currentPage?.label}
        </button>
        <EditorComponent />
      </div>
    );
  }

  // ── Level 2: Section List ────────────────────────────
  if (activePage && currentPage) {
    const isComingSoon = currentPage.sections.length === 0;

    return (
      <div className="max-w-4xl mx-auto">
        <button
          onClick={handleBackToPages}
          className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50 hover:text-[#ba8426] mb-6 transition-colors"
        >
          <ArrowLeft size={14} />
          Back to Page List
        </button>

        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-[#ba8426]/10 flex items-center justify-center">
            <FileText size={22} className="text-[#ba8426]" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#0f0b0a] tracking-tight">{currentPage.label}</h1>
            <p className="text-xs text-[#0f0b0a]/50 mt-0.5">
              {isComingSoon ? "Not available yet" : `Choose the section you want to edit on the ${currentPage.label}`}
            </p>
          </div>
        </div>

        {/* Path breadcrumb */}
        <div className="flex items-center gap-1.5 mb-8 text-[10px] text-[#0f0b0a]/35 font-medium tracking-wide">
          <Globe size={11} />
          <span>{currentPage.path}</span>
        </div>

        {isComingSoon ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#ba8426]/5 flex items-center justify-center mb-4">
              <Layout size={28} className="text-[#ba8426]/30" />
            </div>
            <h2 className="text-base font-bold text-[#0f0b0a]/30 tracking-tight">Coming Soon</h2>
            <p className="text-xs text-[#0f0b0a]/25 mt-1 max-w-sm">
              This page is under development. The section editor will be available soon.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {currentPage.sections.map((sectionKey) => {
              const info = sectionLabels[sectionKey];
              return (
                <button
                  key={sectionKey}
                  onClick={() => setActiveSection(sectionKey)}
                  className="group flex items-start gap-4 p-5 rounded-xl border bg-white border-[#ba8426]/10 hover:border-[#ba8426]/40 hover:shadow-md transition-all duration-300 text-left cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#ba8426]/10 group-hover:bg-[#ba8426]/20 transition-colors flex items-center justify-center shrink-0 mt-0.5">
                    <Layout size={20} className="text-[#ba8426]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-[#0f0b0a] group-hover:text-[#ba8426] transition-colors tracking-tight">
                      {info.label}
                    </h3>
                    <p className="text-[11px] text-[#0f0b0a]/40 mt-1 leading-relaxed">{info.description}</p>
                  </div>
                  <ChevronRight
                    size={16}
                    className="text-[#0f0b0a]/20 group-hover:text-[#ba8426] group-hover:translate-x-1 transition-all shrink-0 mt-1"
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // ── Level 1: Page List ───────────────────────────────
  return (
    <div className="max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-lg bg-[#ba8426]/10 flex items-center justify-center">
          <Palette size={22} className="text-[#ba8426]" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-[#0f0b0a] tracking-tight">Menu Appearance</h1>
          <p className="text-xs text-[#0f0b0a]/50 mt-0.5">Choose the page whose appearance you want to manage</p>
        </div>
      </div>

      {/* Page Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {pages.map((page) => {
          const isEnabled = page.sections.length > 0;
          return (
            <button
              key={page.key}
              onClick={() => isEnabled && setActivePage(page.key)}
              disabled={!isEnabled}
              className={`group flex items-start gap-4 p-5 rounded-xl border transition-all duration-300 text-left ${
                isEnabled
                  ? "bg-white border-[#ba8426]/10 hover:border-[#ba8426]/40 hover:shadow-md cursor-pointer"
                  : "bg-[#f4efed]/30 border-[#0f0b0a]/5 cursor-not-allowed opacity-50"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                  isEnabled
                    ? "bg-[#ba8426]/10 group-hover:bg-[#ba8426]/20 transition-colors"
                    : "bg-[#0f0b0a]/5"
                }`}
              >
                <FileText
                  size={20}
                  className={isEnabled ? "text-[#ba8426]" : "text-[#0f0b0a]/30"}
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3
                    className={`text-sm font-bold tracking-tight ${
                      isEnabled ? "text-[#0f0b0a] group-hover:text-[#ba8426]" : "text-[#0f0b0a]/40"
                    } transition-colors`}
                  >
                    {page.label}
                  </h3>
                  {!isEnabled && (
                    <span className="text-[9px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/25 bg-[#0f0b0a]/5 px-2 py-0.5 rounded-full">
                      Soon
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-[#0f0b0a]/40 mt-1 leading-relaxed">{page.description}</p>
                {/* Section chips */}
                {isEnabled && (
                  <div className="flex flex-wrap gap-1 mt-2.5">
                    {page.sections.map((sk) => (
                      <span
                        key={sk}
                        className="text-[9px] font-medium tracking-wide text-[#ba8426]/60 bg-[#ba8426]/5 px-2 py-0.5 rounded-md"
                      >
                        {sectionLabels[sk].label}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              {isEnabled && (
                <ChevronRight
                  size={16}
                  className="text-[#0f0b0a]/20 group-hover:text-[#ba8426] group-hover:translate-x-1 transition-all shrink-0 mt-1"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
