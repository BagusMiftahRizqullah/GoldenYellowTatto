'use client';

import React, { useState, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

// ────────────────────────────────────────────────────────────────
// Types
// ────────────────────────────────────────────────────────────────
interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspectClass: string;
}

interface FeatureCard {
  icon: React.ReactNode;
  title: string;
  description: string;
}

// ────────────────────────────────────────────────────────────────
// Data
// ────────────────────────────────────────────────────────────────
const galleryImages: GalleryImage[] = [
  {
    src: '/about-us.webp',
    alt: 'Reception area — warm welcome at Golden Yellow Tattoo',
    width: 800,
    height: 600,
    aspectClass: 'aspect-[4/3]',
  },
  {
    src: '/about-us.webp',
    alt: 'Private tattoo room with premium equipment',
    width: 600,
    height: 800,
    aspectClass: 'aspect-[3/4]',
  },
  {
    src: '/about-us.webp',
    alt: 'Comfortable waiting lounge with curated art books',
    width: 800,
    height: 500,
    aspectClass: 'aspect-[8/5]',
  },
  {
    src: '/about-us.webp',
    alt: 'Artwork wall showcasing custom designs',
    width: 600,
    height: 600,
    aspectClass: 'aspect-square',
  },
  {
    src: '/about-us.webp',
    alt: 'Clean, organized tattoo workspace',
    width: 800,
    height: 600,
    aspectClass: 'aspect-[4/3]',
  },
  {
    src: '/about-us.webp',
    alt: 'Sterilization station with Class S autoclave',
    width: 600,
    height: 800,
    aspectClass: 'aspect-[3/4]',
  },
  {
    src: '/about-us.webp',
    alt: 'Professional consultation area',
    width: 800,
    height: 500,
    aspectClass: 'aspect-[8/5]',
  },
  {
    src: '/about-us.webp',
    alt: 'Ambient studio lighting and atmosphere',
    width: 600,
    height: 600,
    aspectClass: 'aspect-square',
  },
];

const featureCards: FeatureCard[] = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1"
        />
      </svg>
    ),
    title: 'Private Tattoo Rooms',
    description:
      'Individual, sound-insulated suites designed for absolute privacy so you can relax completely during your session.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
    title: 'Certified Hygiene Standards',
    description:
      'Hospital-grade autoclave sterilization, single-use sealed needle cartridges, and strict sanitization between every client.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
    title: 'Premium Equipment',
    description:
      'Top-tier rotary and coil machines, organic vegan ink selections, and ergonomic chairs engineered for long sessions.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
        />
      </svg>
    ),
    title: 'Comfortable Lounge',
    description:
      'A curated lounge with art books, premium refreshments, and a calming ambiance so your guests feel right at home.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      </svg>
    ),
    title: 'Professional Consultation',
    description:
      'In-depth design consultation where we discuss your vision, placement, sizing, and reference imagery in detail.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
        />
      </svg>
    ),
    title: 'Custom Tattoo Design',
    description:
      'Every piece is drawn from scratch by your artist. No templates, no repeats — only original artwork made for you.',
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

function Lightbox({
  image,
  onClose,
}: {
  image: GalleryImage;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <button
        className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
        aria-label="Close lightbox"
        onClick={onClose}
      >
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="relative max-w-4xl w-full max-h-[85vh] rounded-sm overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={1200}
          height={900}
          className="w-full h-auto object-contain"
          priority
        />
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-6">
          <p className="text-sm font-sans text-white/90">{image.alt}</p>
        </div>
      </motion.div>
    </motion.div>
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
    visible: {
      transition: { staggerChildren: 0.12 },
    },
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
export default function StudioPage() {
  const [lightboxImage, setLightboxImage] = useState<GalleryImage | null>(null);

  const openLightbox = useCallback((image: GalleryImage) => {
    setLightboxImage(image);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxImage(null);
    document.body.style.overflow = '';
  }, []);

  return (
    <main className="min-h-screen bg-[#f4efed] overflow-x-hidden">
      {/* ================================================================ */}
      {/* 1. HERO                                                          */}
      {/* ================================================================ */}
      <section className="relative h-screen min-h-[600px] max-h-[900px] flex items-center justify-center bg-[#0f0b0a] overflow-hidden">
        {/* Background Image */}
        <Image
          src="/hero-bg.webp"
          alt="Golden Yellow Tattoo Studio interior"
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
            Welcome to Our Sanctuary
          </motion.p>

          <motion.h1
            variants={fadeUpVariant}
            className="text-[3.2rem] sm:text-[4rem] md:text-[5.5rem] lg:text-[6.5rem] font-serif font-bold text-[#F5EFE6] leading-[0.9] tracking-tight"
          >
            Our{' '}
            <span className="italic font-normal text-[#ba8426]">
              Studio
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUpVariant}
            className="text-sm md:text-base font-serif italic text-[#F5EFE6]/60 mt-8 max-w-xl mx-auto leading-relaxed"
          >
            A private atelier where craftsmanship meets comfort — designed for
            those who seek more than just a tattoo, but an experience worthy of
            the art they carry.
          </motion.p>
        </motion.div>

        {/* Gradient transition to next section */}
        <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#f4efed] to-transparent pointer-events-none" />
      </section>

      {/* ================================================================ */}
      {/* 2. STUDIO STORY                                                   */}
      {/* ================================================================ */}
      <section className="relative py-20 md:py-32 bg-[#f4efed] overflow-hidden">
        {/* Paper texture simulation (CSS grain) */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
            backgroundRepeat: 'repeat',
            backgroundSize: '200px 200px',
          }}
        />

        <div className="container mx-auto px-4 lg:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            {/* Left — Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="w-full lg:w-1/2"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-[#C4BCB3]/20 shadow-2xl shadow-[#1a1512]/10">
                <Image
                  src="/about-us.webp"
                  alt="Golden Yellow Tattoo studio interior — warm, premium atmosphere"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Warm overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#1a1512]/30 to-transparent" />
              </div>
            </motion.div>

            {/* Right — Story */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
              className="w-full lg:w-1/2"
            >
              <SectionLabel>The Story</SectionLabel>

              <h2 className="text-[1.8rem] md:text-[2.4rem] lg:text-[2.8rem] font-serif font-bold text-[#1a1512] leading-tight mb-6">
                Crafted for{' '}
                <span className="italic font-normal text-[#ba8426]">
                  Artistry
                </span>
                , Built for{' '}
                <span className="italic font-normal">Comfort</span>
              </h2>

              <GoldDivider />

              <p className="text-sm md:text-base font-sans text-[#1a1512]/60 leading-relaxed mb-6">
                Golden Yellow was born from a simple conviction: that getting a
                tattoo should be as refined as the art itself. Founded in the
                heart of Canggu, Bali, our studio was meticulously designed to
                elevate every aspect of the tattoo experience — from the moment
                you first reach out to the final look in the mirror.
              </p>

              <p className="text-sm md:text-base font-sans text-[#1a1512]/60 leading-relaxed mb-6">
                Every surface, every light fixture, every piece of furniture was
                chosen with intention. Our private rooms are bathed in natural
                daylight, equipped with premium ergonomic chairs, and
                soundproofed so you can disappear into your own world — or chat
                freely with your artist.
              </p>

              <p className="text-sm md:text-base font-sans text-[#1a1512]/60 leading-relaxed">
                Hygiene is not an afterthought; it's the foundation.
                Hospital-grade sterilization, single-use consumables, HEPA air
                filtration — we meet standards that exceed international
                regulations. Because your safety is the baseline, not a luxury.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 3. STUDIO GALLERY                                                 */}
      {/* ================================================================ */}
      <section className="py-20 md:py-28 bg-[#0f0b0a] border-y border-[#F5EFE6]/5">
        <div className="container mx-auto px-4 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer}
            className="text-center mb-16 md:mb-20"
          >
            <motion.div variants={fadeUpVariant}>
              <SectionLabel>Gallery</SectionLabel>
            </motion.div>
            <motion.h2
              variants={fadeUpVariant}
              className="text-[1.6rem] md:text-[2.2rem] lg:text-[2.6rem] font-serif font-bold text-[#F5EFE6]"
            >
              Inside the{' '}
              <span className="italic font-normal text-[#ba8426]">Space</span>
            </motion.h2>
            <motion.p
              variants={fadeUpVariant}
              className="text-sm font-sans text-[#F5EFE6]/40 mt-4 max-w-lg mx-auto"
            >
              Take a virtual walk through our studio — every corner was designed
              with intention.
            </motion.p>
          </motion.div>

          {/* Masonry-style grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer}
            className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4"
          >
            {galleryImages.map((image, i) => (
              <motion.div
                key={i}
                variants={cardVariant}
                className={`${image.aspectClass} relative overflow-hidden rounded-sm cursor-pointer group break-inside-avoid`}
                onClick={() => openLightbox(image)}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#0f0b0a]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                  <p className="text-white/90 text-[11px] font-sans font-medium leading-snug">
                    {image.alt}
                  </p>
                </div>

                {/* Gold border on hover */}
                <div className="absolute inset-2 border border-[#ba8426]/0 group-hover:border-[#ba8426]/40 transition-colors duration-500 pointer-events-none" />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Lightbox */}
        {lightboxImage && (
          <Lightbox image={lightboxImage} onClose={closeLightbox} />
        )}
      </section>

      {/* ================================================================ */}
      {/* 4. EXPERIENCE — Feature Cards                                     */}
      {/* ================================================================ */}
      <section className="py-20 md:py-28 bg-[#f4efed] relative overflow-hidden">
        {/* Subtle decorative background */}
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#ba8426]/[0.03] rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#1a1512]/[0.02] rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

        <div className="container mx-auto px-4 lg:px-12 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer}
            className="text-center mb-16 md:mb-20"
          >
            <motion.div variants={fadeUpVariant}>
              <SectionLabel>Experience</SectionLabel>
            </motion.div>
            <motion.h2
              variants={fadeUpVariant}
              className="text-[1.6rem] md:text-[2.2rem] lg:text-[2.6rem] font-serif font-bold text-[#1a1512]"
            >
              What Makes Us{' '}
              <span className="italic font-normal text-[#ba8426]">Different</span>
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
            {featureCards.map((card, i) => (
              <motion.div
                key={i}
                variants={cardVariant}
                className="group bg-[#f4efed] p-8 md:p-10 transition-colors duration-500 hover:bg-[#faf7f3]"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 border border-[#ba8426]/30 text-[#ba8426]/50 group-hover:text-[#ba8426] group-hover:border-[#ba8426]/60 group-hover:bg-[#ba8426]/5 transition-all duration-500 mb-5">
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
      {/* 5. OUR ENVIRONMENT                                                */}
      {/* ================================================================ */}
      <section className="py-20 md:py-28 bg-[#0f0b0a] overflow-hidden">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            {/* Left — Text */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="w-full lg:w-1/2"
            >
              <SectionLabel>Environment</SectionLabel>

              <h2 className="text-[1.6rem] md:text-[2rem] lg:text-[2.4rem] font-serif font-bold text-[#F5EFE6] leading-tight mb-8">
                An atmosphere{' '}
                <span className="italic font-normal text-[#ba8426]">
                  designed
                </span>{' '}
                to calm the senses
              </h2>

              <div className="space-y-6">
                {[
                  {
                    label: 'Atmosphere',
                    description:
                      'Warm, dimmable lighting paired with curated ambient playlists creates a gallery-like serenity. The scent of sandalwood and bergamot drifts through each room.',
                  },
                  {
                    label: 'Music',
                    description:
                      'Each private suite has its own speaker system. Choose your own playlist or let our curated selection set the mood — from lo-fi beats to classical.',
                  },
                  {
                    label: 'Cleanliness',
                    description:
                      'We maintain a surgical-level clean environment. Every station is fully sanitized between sessions, with HEPA air purifiers running continuously.',
                  },
                  {
                    label: 'Lighting',
                    description:
                        'Floor-to-ceiling windows bring in Bali\u2019s natural daylight. Adjustable task lighting ensures your artist has perfect visibility for every detail.',
                  },
                  {
                    label: 'Comfort',
                    description:
                      'Ergonomic memory-foam beds, temperature-controlled rooms, and complimentary refreshments ensure you stay comfortable even during long sessions.',
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <span className="mt-0.5 flex-shrink-0 w-6 h-px bg-[#ba8426]/60 translate-y-2" />
                    <div>
                      <h4 className="text-[10px] font-extrabold tracking-[0.2em] uppercase text-[#F5EFE6]/80 mb-1 font-sans">
                        {item.label}
                      </h4>
                      <p className="text-[12px] md:text-[13px] font-sans text-[#F5EFE6]/45 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right — Large Image */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="w-full lg:w-1/2"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-[#F5EFE6]/10 shadow-2xl">
                <Image
                  src="/about-us.webp"
                  alt="Soothing studio environment with warm ambient lighting"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0f0b0a]/40 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 6. VISIT OUR STUDIO                                               */}
      {/* ================================================================ */}
      <section className="py-20 md:py-28 bg-[#f4efed] relative overflow-hidden">
        {/* Decorative corner ornament */}
        <div className="absolute top-0 left-0 w-64 h-64 border-l border-t border-[#ba8426]/10 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-64 h-64 border-r border-b border-[#ba8426]/10 pointer-events-none" />

        <div className="container mx-auto px-4 lg:px-12 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer}
            className="text-center mb-16 md:mb-20"
          >
            <motion.div variants={fadeUpVariant}>
              <SectionLabel>Visit Us</SectionLabel>
            </motion.div>
            <motion.h2
              variants={fadeUpVariant}
              className="text-[1.6rem] md:text-[2.2rem] lg:text-[2.6rem] font-serif font-bold text-[#1a1512]"
            >
              Come{' '}
              <span className="italic font-normal text-[#ba8426]">See</span> The
              Difference
            </motion.h2>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-16 lg:gap-20">
            {/* Left — Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="w-full lg:w-5/12 space-y-8"
            >
              {/* Address */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 border border-[#ba8426]/30 flex items-center justify-center text-[#ba8426]">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="text-[11px] font-extrabold tracking-[0.15em] uppercase text-[#1a1512] mb-1 font-sans">
                    Address
                  </h4>
                  <p className="text-[13px] font-sans text-[#1a1512]/60 leading-relaxed">
                    Jl. Pantai Batu Bolong No. 88
                    <br />
                    Canggu, Kuta Utara
                    <br />
                    Badung, Bali 80361
                    <br />
                    Indonesia
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 border border-[#ba8426]/30 flex items-center justify-center text-[#ba8426]">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="text-[11px] font-extrabold tracking-[0.15em] uppercase text-[#1a1512] mb-1 font-sans">
                    Opening Hours
                  </h4>
                  <p className="text-[13px] font-sans text-[#1a1512]/60 leading-relaxed">
                    Monday — Sunday
                    <br />
                    <span className="text-[#ba8426] font-semibold">
                      10:00 AM — 08:00 PM
                    </span>
                  </p>
                </div>
              </div>

              {/* Contact */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 border border-[#ba8426]/30 flex items-center justify-center text-[#ba8426]">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="text-[11px] font-extrabold tracking-[0.15em] uppercase text-[#1a1512] mb-1 font-sans">
                    Contact
                  </h4>
                  <p className="text-[13px] font-sans text-[#1a1512]/60 leading-relaxed">
                    <a
                      href="tel:+6282111445704"
                      className="hover:text-[#ba8426] transition-colors"
                    >
                      +62 821-1144-5704
                    </a>
                    <br />
                    <a
                      href="mailto:hello@goldenyellowtattoo.com"
                      className="hover:text-[#ba8426] transition-colors"
                    >
                      hello@goldenyellowtattoo.com
                    </a>
                  </p>
                </div>
              </div>

              <GoldDivider />

              {/* CTA Button */}
              <Link
                href="/booking"
                className="inline-flex items-center gap-3 bg-[#ba8426] hover:bg-[#D4AF37] text-white text-[11px] md:text-[12px] font-extrabold uppercase tracking-[0.2em] py-4 px-10 transition-colors font-sans"
              >
                Book an Appointment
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

            {/* Right — Google Maps Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
              className="w-full lg:w-7/12"
            >
              <div className="relative aspect-[16/10] lg:aspect-[16/9] rounded-sm overflow-hidden border border-[#C4BCB3]/30 shadow-xl">
                <iframe
                  src="https://www.google.com/maps?q=Golden+Yellow+Tattoo+Seminyak+Bali&output=embed"
                  width="100%"
                  height="100%"
                  className="w-full aspect-[16/10] lg:aspect-[4/3] min-h-[320px] border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Golden Yellow Tattoo Studio Location"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}