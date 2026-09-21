"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Shield, Users, Heart } from "lucide-react";
import { usePublicLandingPageSectionWithInitialData } from "@/hooks/usePublicQueries";
import { useUIStore } from "@/stores/uiStore";
import SocialMediaModal from "@/components/ui/SocialMediaModal";

// ── Types ───────────────────────────────────────────────────
interface ProcessData {
  // Landing page process
  titleLine1: string; titleLine2: string; titleColor: string; titleFont: string;
  steps: { num: string; title: string; desc: string }[];
  // Hero
  heroLabel: string; heroLabelColor: string; heroLabelFont: string;
  heroHeadingLine1: string; heroHeadingLine2: string; heroHeadingColor: string; heroHeadingFont: string;
  heroDescription: string; heroDescriptionColor: string; heroDescriptionFont: string;
  // Legacy
  legacyLabel: string;
  legacyTitleLine1: string; legacyTitleLine2: string; legacyTitleColor: string; legacyTitleFont: string;
  legacySteps: { title: string; desc: string }[];
  // Why
  whyLabel: string;
  whyTitleLine1: string; whyTitleLine2: string; whyTitleColor: string; whyTitleFont: string;
  whyDescription: string; whyDescriptionColor: string; whyDescriptionFont: string;
  whyCards: { icon: string; title: string; desc: string }[];
  // FAQ
  faqTitle: string; faqTitleColor: string; faqTitleFont: string;
  faqDescription: string; faqDescriptionColor: string; faqDescriptionFont: string;
  faqs: { question: string; answer: string }[];
  // CTA
  ctaTitle: string; ctaTitleColor: string; ctaTitleFont: string;
  ctaDescription: string; ctaDescriptionColor: string; ctaDescriptionFont: string;
  ctaButtonText: string; ctaButtonLink: string;
  ctaBackgroundImage: string; ctaBackgroundColor: string;
}

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  sparkles: Sparkles,
  shield: Shield,
  users: Users,
  heart: Heart,
};

// ── Resolve font class ─────────────────────────────────────
function resolveFont(font: string): string {
  return font === "font-serif" ? "serif" : "sans-serif";
}

// ── Defaults ────────────────────────────────────────────────
const defaults: ProcessData = {
  titleLine1: "The", titleLine2: "PROCESS", titleColor: "#1A1A1A", titleFont: "font-serif",
  steps: [
    { num: "01", title: "Consultation", desc: "We listen, sketch,\nand understand\nyour ideas." },
    { num: "02", title: "Design", desc: "We create a custom\ndesign, tailored\nexclusively for you." },
    { num: "03", title: "Appointment", desc: "We prepare everything\nfor your best\nexperience." },
    { num: "04", title: "Tattoo Session", desc: "Detailed craftsmanship,\nhygiene standard,\nand focus." },
    { num: "05", title: "Aftercare", desc: "We guide you through\nthe healing process\nand beyond." },
  ],
  heroLabel: "THE JOURNEY", heroLabelColor: "#ba8426", heroLabelFont: "font-serif",
  heroHeadingLine1: "From Idea", heroHeadingLine2: "to Timeless Art.", heroHeadingColor: "#F5EFE6", heroHeadingFont: "font-serif",
  heroDescription: "Every tattoo begins long before the needle meets the skin. Here's our carefully crafted process designed to make your experience smooth, safe, and unforgettable.",
  heroDescriptionColor: "#A89F91", heroDescriptionFont: "font-sans",
  legacyLabel: "How We Work",
  legacyTitleLine1: "A Proven Approach to", legacyTitleLine2: "Tattoo Artistry", legacyTitleColor: "#1a1512", legacyTitleFont: "font-serif",
  legacySteps: [
    { title: "Your Idea & Consultation", desc: "We start by understanding your vision, style preferences, and the story behind your tattoo." },
    { title: "Design & Concept", desc: "Your artist creates a custom design, refining every detail until it's perfect." },
    { title: "Preparation & Comfort", desc: "We prepare the workspace with hospital-grade sterilization and ensure your comfort." },
    { title: "Tattoo Session", desc: "Detailed craftsmanship with premium equipment, hygiene standards, and focused artistry." },
    { title: "Aftercare & Healing", desc: "We guide you through every step of the healing process to protect your new artwork." },
  ],
  whyLabel: "Why Choose Us",
  whyTitleLine1: "Experience That", whyTitleLine2: "Sets Us Apart", whyTitleColor: "#1a1512", whyTitleFont: "font-serif",
  whyDescription: "Our commitment to excellence goes beyond the finished tattoo. It's about the entire journey.",
  whyDescriptionColor: "#666666", whyDescriptionFont: "font-sans",
  whyCards: [
    { icon: "sparkles", title: "Custom Design", desc: "Every piece is drawn from scratch. No templates, no repeats — only original artwork." },
    { icon: "shield", title: "Certified Hygiene", desc: "Hospital-grade sterilization, single-use needles, and strict sanitization protocols." },
    { icon: "users", title: "Experienced Artists", desc: "Over 10 years of collective experience across diverse tattoo styles and techniques." },
    { icon: "heart", title: "Aftercare Support", desc: "Comprehensive guidance and follow-up to ensure your tattoo heals beautifully." },
  ],
  faqTitle: "Frequently Asked Questions", faqTitleColor: "#1a1a1a", faqTitleFont: "font-serif",
  faqDescription: "Everything you need to know about our process.", faqDescriptionColor: "#666666", faqDescriptionFont: "font-sans",
  faqs: [
    { question: "How long does the design process take?", answer: "Design time varies based on complexity. Simple designs may take 1-2 days, while larger custom pieces can take a week or more. Your artist will give you a timeline during consultation." },
    { question: "Can I see the design before the appointment?", answer: "We typically share the design 1-2 days before your session for review and feedback, ensuring you're completely happy with the artwork." },
    { question: "Do I need to prepare anything before my session?", answer: "Get a good night's sleep, eat a full meal, stay hydrated, and avoid alcohol for 24 hours. Wear comfortable clothing that allows easy access to the tattoo area." },
    { question: "What if I want changes to the design?", answer: "Minor adjustments can be made on the day of your appointment. Significant changes may require rescheduling to allow adequate design time." },
  ],
  ctaTitle: "Ready to Start Your Journey?", ctaTitleColor: "#ede8e1", ctaTitleFont: "font-serif",
  ctaDescription: "Let's create something timeless together.", ctaDescriptionColor: "#9ca3af", ctaDescriptionFont: "font-sans",
  ctaButtonText: "BOOK CONSULTATION", ctaButtonLink: "/booking",
  ctaBackgroundImage: "/about-us.webp", ctaBackgroundColor: "#2a2a2a",
};

// ── Sub-components ──────────────────────────────────────────
function GoldDivider() {
  return (
    <div className="flex items-center justify-center gap-3 py-4">
      <span className="block w-8 h-px bg-[#ba8426]/50" />
      <span className="block w-1.5 h-1.5 rotate-45 bg-[#ba8426]/60" />
      <span className="block w-8 h-px bg-[#ba8426]/50" />
    </div>
  );
}

function SectionLabel({ children, color }: { children: React.ReactNode; color?: string }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="block w-8 h-px bg-[#ba8426]/60" />
      <p className="text-[10px] font-bold tracking-[0.25em] uppercase font-sans" style={{ color: color || "#ba8426" }}>
        {children}
      </p>
    </div>
  );
}

function FAQItemCard({ item, isOpen, onToggle }: { item: { question: string; answer: string }; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-[#C4BCB3]/30 last:border-b-0">
      <button onClick={onToggle} className="w-full flex items-center justify-between gap-4 py-5 text-left group" aria-expanded={isOpen}>
        <span className="text-[13px] md:text-sm font-bold font-sans text-[#1a1512] group-hover:text-[#ba8426] transition-colors pr-4">{item.question}</span>
        <span className={`flex-shrink-0 w-6 h-6 border border-[#ba8426]/40 flex items-center justify-center transition-all duration-300 ${isOpen ? "bg-[#ba8426] border-[#ba8426]" : ""}`}>
          <svg className={`w-3 h-3 text-[#ba8426] transition-transform duration-300 ${isOpen ? "rotate-45 text-white" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: "easeInOut" }} className="overflow-hidden">
            <p className="text-[12px] md:text-[13px] font-sans text-[#1a1512]/55 leading-relaxed pb-5 pr-8">{item.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Animation variants ──────────────────────────────────────
const fadeUpVariant = { hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const } } };
const staggerContainer = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };
const cardVariant = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } } };

// ── Main Page ───────────────────────────────────────────────
export default function ProcessPageClient({
  initialData,
}: {
  initialData: Record<string, unknown>;
}) {
  // initialData diambil di server (app/process/page.tsx) agar konten ada di HTML pertama.
  const { data: apiData } = usePublicLandingPageSectionWithInitialData("process", initialData);
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);
  const { openSocialMediaModal } = useUIStore();

  const data: ProcessData = useMemo(() => {
    return { ...defaults, ...(apiData as Partial<ProcessData> | undefined) };
  }, [apiData]);

  return (
    <main className="min-h-screen bg-[#f4efed] overflow-x-hidden">
      {/* ════════════════════════════════════════════════════
          1. HERO
         ════════════════════════════════════════════════════ */}
      <section className="relative h-screen min-h-[600px] max-h-[900px] flex items-center justify-center bg-[#0f0b0a] overflow-hidden">
        <Image src="/hero-bg.webp" alt="Process Hero" fill className="object-cover opacity-50 scale-105" priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f0b0a]/70 via-[#0f0b0a]/40 to-[#0f0b0a]/80" />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#ba8426]/10 via-transparent to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#ba8426]/[0.06] rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <p style={{ color: data.heroLabelColor, fontFamily: resolveFont(data.heroLabelFont) }} className="text-[10px] md:text-[11px] font-extrabold tracking-[0.3em] uppercase mb-6 animate-hero-fade-up">
            {data.heroLabel}
          </p>
          <h1 style={{ color: data.heroHeadingColor, fontFamily: resolveFont(data.heroHeadingFont) }} className="text-[3.2rem] sm:text-[4rem] md:text-[5.5rem] lg:text-[6.5rem] font-bold leading-[0.9] tracking-tight animate-hero-fade-up [animation-delay:120ms]">
            {data.heroHeadingLine1}{" "}
            <span className="italic font-normal" style={{ color: data.heroLabelColor }}>{data.heroHeadingLine2}</span>
          </h1>
          <p style={{ color: data.heroDescriptionColor, fontFamily: resolveFont(data.heroDescriptionFont) }} className="text-sm md:text-base italic mt-8 max-w-xl mx-auto leading-relaxed animate-hero-fade-up [animation-delay:240ms]">
            {data.heroDescription}
          </p>
        </div>
        <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#f4efed] to-transparent pointer-events-none" />
      </section>

      {/* ════════════════════════════════════════════════════
          2. PROCESS TIMELINE (How We Work / Legacy)
         ════════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-[#f4efed] border-b border-[#C4BCB3]/20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")', backgroundRepeat: "repeat", backgroundSize: "200px 200px" }} />
        <div className="container mx-auto px-4 lg:px-12 flex flex-col md:flex-row gap-12 lg:gap-20 relative z-10">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.7, ease: "easeOut" }} className="w-full md:w-[35%] lg:w-[32%] flex-shrink-0">
            <SectionLabel>{data.legacyLabel}</SectionLabel>
            <h2 style={{ color: data.legacyTitleColor, fontFamily: resolveFont(data.legacyTitleFont) }} className="text-[1.6rem] md:text-[2rem] lg:text-[2.4rem] font-bold mb-6">
              {data.legacyTitleLine1}{" "}<span className="italic font-normal text-[#ba8426]">{data.legacyTitleLine2}</span>
            </h2>
            <p className="text-[11px] md:text-[12px] text-[#1a1512]/55 font-medium mb-5">A meticulous step-by-step journey.</p>
            <p className="text-[11px] md:text-[12px] text-[#1a1512]/45 leading-[1.8] max-w-[300px] mb-4">
              From the moment you step into our studio, every detail is thoughtfully crafted. Our process is designed to ensure clarity, comfort, and artistic excellence — transforming your vision into a timeless masterpiece.
            </p>
            <p className="text-[11px] md:text-[12px] text-[#1a1512]/45 leading-[1.8] max-w-[300px] mb-6">
              We believe the journey matters as much as the result. That is why we have refined each stage to be seamless, collaborative, and deeply personal.
            </p>
            <Link href={data.ctaButtonLink} className="inline-block text-[9px] md:text-[10px] font-extrabold tracking-[0.2em] uppercase text-[#1a1512] hover:text-[#ba8426] transition-colors">
              Start Your Journey <span className="text-sm leading-none ml-1">→</span>
            </Link>
          </motion.div>

          <div className="w-full md:w-[65%] lg:w-[68%] flex">
            <div className="relative w-8 shrink-0 flex justify-center">
              <div className="absolute top-2 bottom-0 w-px bg-[#C4BCB3]/40" />
            </div>
            <div className="space-y-8 relative py-0 flex-1">
              {(data.legacySteps?.length ? data.legacySteps : data.steps.map((s) => ({ title: s.title, desc: s.desc }))).map((step, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }} className="relative">
                  <div className="absolute -left-[20px] top-[8px] w-[5px] h-[5px] bg-[#ba8426] rounded-full z-10 shadow-[0_0_6px_rgba(186,132,38,0.5)]" />
                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 items-start pl-4">
                    <span className="text-[11px] md:text-[12px] font-extrabold text-[#ba8426] sm:w-10 shrink-0 mt-[2px] tracking-widest">{(i + 1).toString().padStart(2, "0")}</span>
                    <div className="flex-1">
                      <h4 className="text-[12px] md:text-[13px] font-extrabold tracking-[0.12em] uppercase text-[#1a1512] mb-2">{step.title}</h4>
                      <p className="text-[11px] md:text-[12px] text-[#1a1512]/45 leading-relaxed whitespace-pre-line">{step.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          3. WHY CHOOSE US
         ════════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-[#f4efed] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#ba8426]/[0.03] rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#1a1512]/[0.02] rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none" />
        <div className="container mx-auto px-4 lg:px-12 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={staggerContainer} className="text-center mb-16 md:mb-20">
            <motion.div variants={fadeUpVariant}><SectionLabel>{data.whyLabel}</SectionLabel></motion.div>
            <motion.h2 variants={fadeUpVariant} style={{ color: data.whyTitleColor, fontFamily: resolveFont(data.whyTitleFont) }} className="text-[1.6rem] md:text-[2.2rem] lg:text-[2.6rem] font-bold">
              {data.whyTitleLine1}{" "}<span className="italic font-normal text-[#ba8426]">{data.whyTitleLine2}</span>
            </motion.h2>
            {data.whyDescription && (
              <motion.p variants={fadeUpVariant} style={{ color: data.whyDescriptionColor, fontFamily: resolveFont(data.whyDescriptionFont) }} className="text-[12px] md:text-[13px] max-w-lg mx-auto mt-4 leading-relaxed">
                {data.whyDescription}
              </motion.p>
            )}
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} variants={staggerContainer} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#C4BCB3]/20">
            {data.whyCards.map((card, i) => {
              const Ic = iconMap[card.icon];
              return (
                <motion.div key={i} variants={cardVariant} className="group bg-[#f4efed] p-8 md:p-10 transition-colors duration-500 hover:bg-[#faf7f3]">
                  <div className="inline-flex items-center justify-center w-10 h-10 border border-[#ba8426]/30 text-[#ba8426]/50 group-hover:text-[#ba8426] group-hover:border-[#ba8426]/60 group-hover:bg-[#ba8426]/5 transition-all duration-500 mb-5">
                    {Ic && <Ic size={20} />}
                  </div>
                  <h3 className="text-[11px] md:text-[12px] font-extrabold tracking-[0.15em] uppercase text-[#1a1512] mb-3 font-sans">{card.title}</h3>
                  <p className="text-[12px] md:text-[13px] font-sans text-[#1a1512]/50 leading-relaxed">{card.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          4. FAQ
         ════════════════════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-[#f4efed] border-t border-[#C4BCB3]/20">
        <div className="container mx-auto px-4 lg:px-12 max-w-3xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={staggerContainer} className="text-center mb-14 md:mb-18">
            <motion.div variants={fadeUpVariant}><SectionLabel>FAQ</SectionLabel></motion.div>
            <motion.h2 variants={fadeUpVariant} style={{ color: data.faqTitleColor, fontFamily: resolveFont(data.faqTitleFont) }} className="text-[1.6rem] md:text-[2rem] lg:text-[2.4rem] font-bold">
              {data.faqTitle}
            </motion.h2>
            {data.faqDescription && (
              <motion.p variants={fadeUpVariant} style={{ color: data.faqDescriptionColor, fontFamily: resolveFont(data.faqDescriptionFont) }} className="text-[11px] md:text-[12px] mt-3 max-w-md mx-auto leading-relaxed">
                {data.faqDescription}
              </motion.p>
            )}
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6 }}>
            {data.faqs.map((item, i) => (
              <FAQItemCard key={i} item={item} isOpen={openFAQIndex === i} onToggle={() => setOpenFAQIndex(openFAQIndex === i ? null : i)} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          5. CTA
         ════════════════════════════════════════════════════ */}
      <section className="py-20 md:py-32 relative overflow-hidden" style={{ backgroundColor: data.ctaBackgroundColor }}>
        {data.ctaBackgroundImage && (
          <Image src={data.ctaBackgroundImage} alt="CTA Background" fill className="object-cover opacity-30" sizes="100vw" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0f0b0a]/60" />
        <div className="absolute top-0 left-0 w-40 h-40 border-l border-t border-[#ba8426]/15 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-40 h-40 border-r border-b border-[#ba8426]/15 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#ba8426]/[0.04] rounded-full blur-3xl pointer-events-none" />
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={staggerContainer} className="container mx-auto px-4 lg:px-12 text-center relative z-10">
          <motion.h2 variants={fadeUpVariant} style={{ color: data.ctaTitleColor, fontFamily: resolveFont(data.ctaTitleFont) }} className="text-[1.8rem] md:text-[2.6rem] lg:text-[3.2rem] font-bold leading-tight max-w-3xl mx-auto">
            {data.ctaTitle}
          </motion.h2>
          <motion.p variants={fadeUpVariant} style={{ color: data.ctaDescriptionColor, fontFamily: resolveFont(data.ctaDescriptionFont) }} className="text-sm md:text-base italic mt-6 max-w-xl mx-auto leading-relaxed">
            {data.ctaDescription}
          </motion.p>
          <motion.div variants={fadeUpVariant}><GoldDivider /></motion.div>
          <motion.div variants={fadeUpVariant}>
            <button onClick={openSocialMediaModal} className="inline-flex items-center gap-3 bg-[#ba8426] hover:bg-[#D4AF37] text-white text-[11px] md:text-[12px] font-extrabold uppercase tracking-[0.2em] py-4 px-10 transition-colors font-sans cursor-pointer">
              {data.ctaButtonText}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </motion.div>
        </motion.div>
      </section>
      <SocialMediaModal />
    </main>
  );
}