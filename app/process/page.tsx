'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

// ────────────────────────────────────────────────────────────────
// Types
// ────────────────────────────────────────────────────────────────
interface ProcessStep {
  step: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  details: string;
}

interface WhyCard {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

// ────────────────────────────────────────────────────────────────
// Data
// ────────────────────────────────────────────────────────────────
const processSteps: ProcessStep[] = [
  {
    step: '01',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v5Z" />
        <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" />
      </svg>
    ),
    title: 'Consultation',
    description:
      'We listen, sketch, and understand your ideas.',
    details:
      'Your journey begins with a one-on-one consultation where we dive deep into your vision. We discuss placement, sizing, style references, and any concerns you may have. This is a collaborative conversation — no pressure, just genuine creative exploration. Bring references, mood boards, or simply describe your idea over a cup of artisan coffee.',
  },
  {
    step: '02',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.586 7.586" />
        <circle cx="11" cy="11" r="2" />
      </svg>
    ),
    title: 'Design',
    description:
      'We create a custom design, tailored exclusively for you.',
    details:
      'Your artist draws every piece from scratch — no templates, no stock imagery. Within 3–5 business days, you\'ll receive a detailed concept sketch for your review. We refine until every line, shade, and proportion aligns with your vision. This is bespoke artistry at its finest.',
  },
  {
    step: '03',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <path d="M8 14h.01" />
        <path d="M12 14h.01" />
        <path d="M16 14h.01" />
        <path d="M8 18h.01" />
        <path d="M12 18h.01" />
        <path d="M16 18h.01" />
      </svg>
    ),
    title: 'Appointment',
    description:
      'We prepare everything for your best experience.',
    details:
      'Once your design is approved, we schedule your session at a time that suits you. We send you a comprehensive preparation guide — what to wear, how to hydrate, what to eat beforehand — so you arrive relaxed and ready. Our private suite will be fully prepped and sterilized.',
  },
  {
    step: '04',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M8 11h8" />
        <path d="M12 8v6" />
      </svg>
    ),
    title: 'Tattoo Session',
    description:
      'Detailed craftsmanship, hygiene standard, and focus.',
    details:
      'The day has arrived. Settle into our ergonomic chair in your private, sound-proofed room. Your artist will walk you through each step, apply the stencil, and begin. We work at your pace with breaks whenever you need them. Premium vegan inks, hospital-grade sterilization, and meticulous technique — this is where artistry meets precision.',
  },
  {
    step: '05',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    title: 'Aftercare',
    description:
      'We guide you through the healing process and beyond.',
    details:
      'Proper aftercare is essential for preserving your tattoo\'s vibrancy and detail for decades. Before you leave, we provide you with a premium aftercare kit and detailed instructions. We also schedule a complimentary follow-up check two weeks later to ensure your piece is healing beautifully.',
  },
];

const whyCards: WhyCard[] = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
      </svg>
    ),
    title: 'Personalized Consultation',
    description:
      'Every client begins with a dedicated one-on-one session. We listen deeply to understand your story, aesthetic preferences, and any specific requirements.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
      </svg>
    ),
    title: 'Custom Artwork',
    description:
      'No catalog designs, no templates. Each tattoo is drawn from scratch by your artist, ensuring a piece that is entirely unique to you.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Certified Hygiene',
    description:
      'Hospital-grade autoclave sterilization, single-use sealed needle cartridges, HEPA air filtration — we exceed international safety standards.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    title: 'Professional Artists',
    description:
      'Our resident artists bring years of international experience across diverse styles — realism, traditional, neo-traditional, fine-line, Japanese, and more.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Premium Equipment',
    description:
      'Top-tier rotary and coil machines, organic vegan inks, ergonomic memory-foam chairs — we invest in the best tools so your artist can deliver their best work.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    title: 'Lifetime Craftsmanship',
    description:
      'A Golden Yellow tattoo is built to last. We use techniques that age beautifully — bold lines, balanced negative space, and proper depth for decades of vibrancy.',
  },
];

const faqItems: FAQItem[] = [
  {
    question: 'How do I book a consultation?',
    answer:
      'You can book a consultation through our website\'s booking page, WhatsApp, or by visiting the studio directly. We\'ll schedule a time that works for you — no deposit required for the initial consultation.',
  },
  {
    question: 'How long does the design process take?',
    answer:
      'Typically 3–5 business days after your consultation. Complex, large-scale pieces may take up to a week. We always keep you updated on progress and invite your feedback at every stage.',
  },
  {
    question: 'Is a deposit required to book a session?',
    answer:
      'Yes, a 30% deposit is required to secure your appointment. This covers the design work and is fully deducted from your final session cost. Deposits are non-refundable but can be rescheduled with 48 hours notice.',
  },
  {
    question: 'How should I prepare for my tattoo session?',
    answer:
      'Eat a good meal beforehand, stay well hydrated, avoid alcohol for 24 hours, and wear comfortable clothing that allows easy access to the tattoo area. We\'ll send you a comprehensive preparation guide with your appointment confirmation.',
  },
  {
    question: 'Does getting a tattoo hurt?',
    answer:
      'Pain tolerance varies from person to person and depends on placement. We use premium equipment designed to minimize discomfort, and our artists are trained to work at a pace that respects your comfort. Most clients describe the sensation as manageable.',
  },
  {
    question: 'What aftercare do you recommend?',
    answer:
      'We provide a premium aftercare kit with every session, including specialized tattoo balm and detailed written instructions. Key guidelines: keep it clean, moisturized, avoid direct sunlight and soaking for 2–4 weeks, and attend your complimentary follow-up.',
  },
];

// ────────────────────────────────────────────────────────────────
// Sub-components
// ────────────────────────────────────────────────────────────────
function GoldDivider() {
  return (
    <div className="flex items-center justify-center gap-3 py-4">
      <span className="block w-8 h-px bg-[#ba8426]/50" />
      <span className="block w-1.5 h-1.5 rotate-45 bg-[#ba8426]/60" />
      <span className="block w-8 h-px bg-[#ba8426]/50" />
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="block w-8 h-px bg-[#ba8426]/60" />
      <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#ba8426] font-sans">
        {children}
      </p>
    </div>
  );
}

function FAQItemCard({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-[#C4BCB3]/30 last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
        aria-expanded={isOpen}
      >
        <span className="text-[13px] md:text-sm font-bold font-sans text-[#1a1512] group-hover:text-[#ba8426] transition-colors pr-4">
          {item.question}
        </span>
        <span
          className={`flex-shrink-0 w-6 h-6 border border-[#ba8426]/40 flex items-center justify-center transition-all duration-300 ${
            isOpen ? 'bg-[#ba8426] border-[#ba8426]' : ''
          }`}
        >
          <svg
            className={`w-3 h-3 text-[#ba8426] transition-transform duration-300 ${
              isOpen ? 'rotate-45 text-white' : ''
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="text-[12px] md:text-[13px] font-sans text-[#1a1512]/55 leading-relaxed pb-5 pr-8">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────
// Animation Variants
// ────────────────────────────────────────────────────────────────
const fadeUpVariant = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
};

// ────────────────────────────────────────────────────────────────
// Main Page Component
// ────────────────────────────────────────────────────────────────
export default function ProcessPage() {
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQIndex((prev) => (prev === index ? null : index));
  };

  return (
    <main className="min-h-screen bg-[#f4efed] overflow-x-hidden">
      {/* ================================================================ */}
      {/* 1. HERO                                                          */}
      {/* ================================================================ */}
      <section className="relative h-screen min-h-[600px] max-h-[900px] flex items-center justify-center bg-[#0f0b0a] overflow-hidden">
        {/* Background Image */}
        <Image
          src="/hero-bg.webp"
          alt="Golden Yellow Tattoo — Our Process"
          fill
          className="object-cover opacity-50 scale-105"
          priority
          sizes="100vw"
        />

        {/* Warm overlay gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f0b0a]/70 via-[#0f0b0a]/40 to-[#0f0b0a]/80" />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#ba8426]/10 via-transparent to-transparent" />

        {/* Subtle gold radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#ba8426]/[0.06] rounded-full blur-3xl pointer-events-none" />

        {/* Content */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        >
          <motion.p
            variants={fadeUpVariant}
            className="text-[10px] md:text-[11px] font-extrabold tracking-[0.3em] uppercase text-[#ba8426]/80 mb-6 font-sans"
          >
            From Vision to Skin
          </motion.p>

          <motion.h1
            variants={fadeUpVariant}
            className="text-[3.2rem] sm:text-[4rem] md:text-[5.5rem] lg:text-[6.5rem] font-serif font-bold text-[#F5EFE6] leading-[0.9] tracking-tight"
          >
            Our{' '}
            <span className="italic font-normal text-[#ba8426]">
              Process
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUpVariant}
            className="text-sm md:text-base font-serif italic text-[#F5EFE6]/60 mt-8 max-w-xl mx-auto leading-relaxed"
          >
            Every great tattoo begins long before the needle touches skin.
            Discover our meticulous journey — from consultation to aftercare
            — designed to make your experience seamless, comfortable, and
            unforgettable.
          </motion.p>
        </motion.div>

        {/* Gradient transition */}
        <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#f4efed] to-transparent pointer-events-none" />
      </section>

      {/* ================================================================ */}
      {/* 2. PROCESS TIMELINE (LegacyTimeline style)                        */}
      {/* ================================================================ */}
      <section className="py-20 md:py-28 bg-[#f4efed] border-b border-[#C4BCB3]/20 relative overflow-hidden">
        {/* Paper texture */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
            backgroundRepeat: 'repeat',
            backgroundSize: '200px 200px',
          }}
        />

        <div className="container mx-auto px-4 lg:px-12 flex flex-col md:flex-row gap-12 lg:gap-20 relative z-10">
          {/* Left Column — Description */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="w-full md:w-[35%] lg:w-[32%] flex-shrink-0"
          >
            <SectionLabel>The Journey</SectionLabel>
            <h2 className="text-[1.6rem] md:text-[2rem] lg:text-[2.4rem] font-serif font-bold text-[#1a1512] mb-6">
              How We{' '}
              <span className="italic font-normal text-[#ba8426]">Create</span>{' '}
              Your Tattoo
            </h2>
            <p className="text-[11px] md:text-[12px] text-[#1a1512]/55 font-medium mb-5">
              A meticulous step-by-step journey.
            </p>
            <p className="text-[11px] md:text-[12px] text-[#1a1512]/45 leading-[1.8] max-w-[300px] mb-4">
              From the moment you step into our studio, every detail is
              thoughtfully crafted. Our process is designed to ensure
              clarity, comfort, and artistic excellence — transforming
              your vision into a timeless masterpiece.
            </p>
            <p className="text-[11px] md:text-[12px] text-[#1a1512]/45 leading-[1.8] max-w-[300px] mb-6">
              We believe the journey matters as much as the result. That's
              why we've refined each stage to be seamless, collaborative,
              and deeply personal.
            </p>
            <a
              href="/booking"
              className="inline-block text-[9px] md:text-[10px] font-extrabold tracking-[0.2em] uppercase text-[#1a1512] hover:text-[#ba8426] transition-colors"
            >
              Start Your Journey <span className="text-sm leading-none ml-1">→</span>
            </a>
          </motion.div>

          {/* Right Column — Timeline */}
          <div className="w-full md:w-[65%] lg:w-[68%] flex">
            {/* Vertical line container */}
            <div className="relative w-8 shrink-0 flex justify-center">
              <div className="absolute top-2 bottom-0 w-px bg-[#C4BCB3]/40" />
            </div>

            {/* Timeline content */}
            <div className="space-y-8 relative py-0 flex-1">
              {processSteps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeOut' }}
                  className="relative"
                >
                  {/* Dot on the line */}
                  <div className="absolute -left-[20px] top-[8px] w-[5px] h-[5px] bg-[#ba8426] rounded-full z-10 shadow-[0_0_6px_rgba(186,132,38,0.5)]" />

                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 items-start pl-4">
                    {/* Step number */}
                    <span className="text-[11px] md:text-[12px] font-extrabold text-[#ba8426] sm:w-10 shrink-0 mt-[2px] tracking-widest">
                      {step.step}
                    </span>

                    <div className="flex-1">
                      {/* Icon + Title row */}
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[#ba8426]/50">{step.icon}</span>
                        <h4 className="text-[12px] md:text-[13px] font-extrabold tracking-[0.12em] uppercase text-[#1a1512]">
                          {step.title}
                        </h4>
                      </div>

                      {/* Short description */}
                      <p className="text-[11px] md:text-[12px] text-[#1a1512]/55 leading-relaxed mb-2">
                        {step.description}
                      </p>

                      {/* Detailed description */}
                      <p className="text-[10px] md:text-[11px] text-[#1a1512]/40 leading-relaxed whitespace-pre-line">
                        {step.details}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 3. LEGACY TIMELINE (from LegacyTimelineSection)                   */}
      {/* ================================================================ */}
      <section className="py-20 md:py-28 bg-[#0f0b0a] border-y border-[#F5EFE6]/5">
        <div className="container mx-auto px-4 lg:px-12 flex flex-col md:flex-row gap-12 lg:gap-24">
          {/* Left Column — Legacy Intro */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="w-full md:w-[40%]"
          >
            <SectionLabel>Our Journey</SectionLabel>
            <h2 className="text-[1.6rem] md:text-[2rem] lg:text-[2.4rem] font-serif font-bold text-[#F5EFE6] mb-8">
              Legacy{' '}
              <span className="italic font-normal text-[#ba8426]">Timeline</span>
            </h2>

            <p className="text-[11px] text-[#F5EFE6] font-medium mb-6">
              Experience that shapes every masterpiece.
            </p>

            <p className="text-[11px] text-[#F5EFE6]/45 mb-6 leading-[1.8] max-w-[320px]">
              Golden Yellow Tattoo was founded in 2015,<br />
              but our journey started long before that.<br />
              Our founder has been dedicated to the art<br />
              of tattooing since 2008.
            </p>

            <p className="text-[11px] text-[#F5EFE6]/45 mb-8 leading-[1.8] max-w-[320px]">
              We have earned numerous Best Tattoo Awards<br />
              at local conventions and international events.<br /><br />
              Today, our artists continue to bring experience,<br />
              passion, and discipline to every piece we create.
            </p>

            <a
              href="/about"
              className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#ba8426] hover:text-[#d4a03c] flex items-center gap-2 transition-colors"
            >
              Read Our Full Story <span className="text-sm leading-none">→</span>
            </a>
          </motion.div>

          {/* Right Column — Legacy Timeline */}
          <div className="w-full md:w-[60%] flex">
            {/* Vertical Line Container */}
            <div className="relative w-8 shrink-0 flex justify-center">
              <div className="absolute top-2 bottom-0 w-px bg-[#ba8426]/30" />
            </div>

            {/* Timeline Content */}
            <div className="space-y-6 relative py-0 flex-1">
              {[
                { year: '2008', title: 'The Journey Begins', desc: 'The journey started with a passion for tattooing\nand a commitment to mastering the craft.' },
                { year: '2015', title: 'First Best Tattoo Award', desc: 'Recognized as The Best at local tattoo conventions.' },
                { year: '2016', title: 'International Recognition', desc: 'Our work gained attention at international events.' },
                { year: '2018', title: 'Golden Yellow Tattoo Founded', desc: 'Golden Yellow Tattoo was established with one vision\nto create timeless, original tattoos at the highest standard.' },
                { year: '2019', title: 'Australia Awards', desc: 'Winner of multiple awards in Australian tattoo events.' },
                { year: '2020', title: 'Malaysia Awards', desc: 'Recognized and awarded in Malaysian tattoo conventions.' },
                { year: '2022', title: 'Thailand Awards', desc: 'Awarded in Thailand for our outstanding works.' },
                {
                  year: 'Today',
                  title: 'Thousands of Stories. One Standard.',
                  desc: 'Continuing to create meaningful tattoos for clients\naround the world.',
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeOut' }}
                  className="relative"
                >
                  {/* Tiny dot positioned exactly on the line */}
                  <div className="absolute -left-[18px] top-[6px] w-[5px] h-[5px] bg-[#ba8426] rounded-full z-10 shadow-[0_0_6px_rgba(186,132,38,0.5)]" />

                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-8 items-start pl-4">
                    <span className="text-[11px] font-bold text-[#ba8426] sm:w-16 shrink-0 mt-[2px]">
                      {item.year}
                    </span>
                    <div>
                      <h4 className="text-[11px] font-bold text-[#F5EFE6] mb-1">{item.title}</h4>
                      <p className="text-[10px] text-[#F5EFE6]/40 leading-relaxed whitespace-pre-line">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 4. WHY OUR PROCESS                                                */}
      {/* ================================================================ */}
      <section className="py-20 md:py-28 bg-[#f4efed] relative overflow-hidden">
        {/* Subtle decorative background */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#ba8426]/[0.03] rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#1a1512]/[0.02] rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none" />

        <div className="container mx-auto px-4 lg:px-12 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer}
            className="text-center mb-16 md:mb-20"
          >
            <motion.div variants={fadeUpVariant}>
              <SectionLabel>Why Our Process</SectionLabel>
            </motion.div>
            <motion.h2
              variants={fadeUpVariant}
              className="text-[1.6rem] md:text-[2.2rem] lg:text-[2.6rem] font-serif font-bold text-[#1a1512]"
            >
              What Sets Us{' '}
              <span className="italic font-normal text-[#ba8426]">Apart</span>
            </motion.h2>
          </motion.div>

          {/* Feature Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#C4BCB3]/20"
          >
            {whyCards.map((card, i) => (
              <motion.div
                key={i}
                variants={cardVariant}
                className="group bg-[#f4efed] p-8 md:p-10 transition-colors duration-500 hover:bg-[#faf7f3]"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 border border-[#ba8426]/30 text-[#ba8426]/50 group-hover:text-[#ba8426] group-hover:border-[#ba8426]/60 group-hover:bg-[#ba8426]/5 transition-all duration-500 mb-5">
                  {card.icon}
                </div>
                <h3 className="text-[11px] md:text-[12px] font-extrabold tracking-[0.15em] uppercase text-[#1a1512] mb-3 font-sans">
                  {card.title}
                </h3>
                <p className="text-[12px] md:text-[13px] font-sans text-[#1a1512]/50 leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 5. FAQ                                                            */}
      {/* ================================================================ */}
      <section className="py-20 md:py-28 bg-[#f4efed] border-t border-[#C4BCB3]/20">
        <div className="container mx-auto px-4 lg:px-12 max-w-3xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer}
            className="text-center mb-14 md:mb-18"
          >
            <motion.div variants={fadeUpVariant}>
              <SectionLabel>FAQ</SectionLabel>
            </motion.div>
            <motion.h2
              variants={fadeUpVariant}
              className="text-[1.6rem] md:text-[2rem] lg:text-[2.4rem] font-serif font-bold text-[#1a1512]"
            >
              Questions About{' '}
              <span className="italic font-normal text-[#ba8426]">
                The Process
              </span>
            </motion.h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
          >
            {faqItems.map((item, i) => (
              <FAQItemCard
                key={i}
                item={item}
                isOpen={openFAQIndex === i}
                onToggle={() => toggleFAQ(i)}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 6. CTA                                                            */}
      {/* ================================================================ */}
      <section className="py-20 md:py-32 bg-[#0f0b0a] relative overflow-hidden">
        {/* Decorative corner accents */}
        <div className="absolute top-0 left-0 w-40 h-40 border-l border-t border-[#ba8426]/15 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-40 h-40 border-r border-b border-[#ba8426]/15 pointer-events-none" />

        {/* Gold glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#ba8426]/[0.04] rounded-full blur-3xl pointer-events-none" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerContainer}
          className="container mx-auto px-4 lg:px-12 text-center relative z-10"
        >
          <motion.h2
            variants={fadeUpVariant}
            className="text-[1.8rem] md:text-[2.6rem] lg:text-[3.2rem] font-serif font-bold text-[#F5EFE6] leading-tight max-w-3xl mx-auto"
          >
            Ready to Start{' '}
            <span className="italic font-normal text-[#ba8426]">
              Your Tattoo Journey
            </span>
            ?
          </motion.h2>

          <motion.p
            variants={fadeUpVariant}
            className="text-sm md:text-base font-serif italic text-[#F5EFE6]/40 mt-6 max-w-xl mx-auto leading-relaxed"
          >
            The first step is a conversation. Let's explore your ideas
            and create something extraordinary together.
          </motion.p>

          <motion.div variants={fadeUpVariant}>
            <GoldDivider />
          </motion.div>

          <motion.div variants={fadeUpVariant}>
            <Link
              href="/booking"
              className="inline-flex items-center gap-3 bg-[#ba8426] hover:bg-[#D4AF37] text-white text-[11px] md:text-[12px] font-extrabold uppercase tracking-[0.2em] py-4 px-10 transition-colors font-sans"
            >
              Book a Consultation
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}