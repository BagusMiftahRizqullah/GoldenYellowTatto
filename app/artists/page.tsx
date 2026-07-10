"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

// ─── Data ───────────────────────────────────────────────────────────────────

interface Artist {
  name: string;
  role: string;
  photo: string;
  instagram: string;
  bio: string;
  specialty: string;
  experience: string;
  style: string[];
}

const ARTISTS: Artist[] = [
  {
    name: "YUDA",
    role: "Founder / Realism",
    photo: "/1persone.png",
    instagram: "https://instagram.com/goldenyellow_bali",
    bio: "With over 10 years of experience, Yuda founded Golden Yellow Tattoo with a vision to create a space where art meets intention. His work is defined by meticulous attention to detail and a deep understanding of human anatomy.",
    specialty: "Hyper-realism, Portraits",
    experience: "10+ years",
    style: ["Realism", "Portrait", "Large Scale"],
  },
  {
    name: "DUKE",
    role: "Japanese / Black & Grey",
    photo: "/2persone.png",
    instagram: "https://instagram.com/goldenyellow_bali",
    bio: "Duke blends traditional Japanese motifs with modern black & grey techniques, crafting tattoos that honor heritage while pushing creative boundaries. His work is recognized for its bold lines and intricate shading.",
    specialty: "Japanese Traditional, Dragons",
    experience: "8+ years",
    style: ["Japanese", "Black & Grey", "Traditional"],
  },
  {
    name: "DEVA",
    role: "Realism / Blackwork",
    photo: "/3persone.png",
    instagram: "https://instagram.com/goldenyellow_bali",
    bio: "Deva specializes in hyper-realistic portraits and bold blackwork, turning skin into a canvas for lifelike masterpieces. His passion for contrast and texture gives every piece a distinct, powerful presence.",
    specialty: "Blackwork, Geometric",
    experience: "7+ years",
    style: ["Blackwork", "Realism", "Geometric"],
  },
  {
    name: "ADIT",
    role: "Fine Line / Minimalist",
    photo: "/4persone.png",
    instagram: "https://instagram.com/goldenyellow_bali",
    bio: "Adit brings a delicate touch to fine line and minimalist designs, creating elegant, understated tattoos with lasting impact. His precision and eye for negative space result in clean, timeless work.",
    specialty: "Fine Line, Micro-realism",
    experience: "6+ years",
    style: ["Fine Line", "Minimalist", "Micro"],
  },
] as const;

const GALLERY = [
  { src: "/1tatoexample.png", artist: "YUDA", style: "Realism" },
  { src: "/2tatoexample.png", artist: "DUKE", style: "Japanese" },
  { src: "/3tatoexample.png", artist: "DEVA", style: "Blackwork" },
  { src: "/4tatoexample.png", artist: "ADIT", style: "Fine Line" },
  { src: "/5tatoexample.png", artist: "YUDA", style: "Portrait" },
  { src: "/6tatoexample.png", artist: "DUKE", style: "Black & Grey" },
] as const;

// ─── Animation Variants ─────────────────────────────────────────────────────

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1, ease: "easeOut" as const } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

// ─── Sub-components ─────────────────────────────────────────────────────────

function GoldDivider() {
  return (
    <div className="flex items-center justify-center gap-2 my-10">
      <div className="h-[1px] w-12 bg-[#ba8426]/20" />
      <div className="h-[1px] w-8 bg-[#ba8426]/40" />
      <span className="text-[#ba8426]/50 text-[10px]">✦</span>
      <div className="h-[1px] w-8 bg-[#ba8426]/40" />
      <div className="h-[1px] w-12 bg-[#ba8426]/20" />
    </div>
  );
}

// ─── Hero Section ───────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section className="relative w-full h-screen min-h-[700px] max-h-[1080px] overflow-hidden">
      {/* Background Image — blurred tattoo studio */}
      <div className="absolute inset-0">
        <Image
          src="/hero-bg.webp"
          alt="Golden Yellow Tattoo Studio"
          fill
          className="object-cover scale-110 blur-[2px]"
          priority
        />
      </div>

      {/* Dark layered overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f0b0a]/90 via-[#0f0b0a]/75 to-[#1a1512]/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f0b0a]/60 via-transparent to-[#0f0b0a]/40" />

      {/* Subtle grain / vignette */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at center, transparent 40%, #000 100%)",
        }}
      />

      {/* Gold accent decorative lines — left */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-3 pl-10 xl:pl-16 pointer-events-none">
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          className="w-[1px] h-20 bg-[#C9A74B]/20 origin-top"
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="w-[1px] h-32 bg-[#C9A74B]/40 origin-top"
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
          className="w-[1px] h-20 bg-[#C9A74B]/20 origin-top"
        />
      </div>

      {/* Gold accent decorative lines — right */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-3 pr-10 xl:pr-16 pointer-events-none">
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          className="w-[1px] h-20 bg-[#C9A74B]/20 origin-top ml-auto"
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="w-[1px] h-32 bg-[#C9A74B]/40 origin-top ml-auto"
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
          className="w-[1px] h-20 bg-[#C9A74B]/20 origin-top ml-auto"
        />
      </div>

      {/* Central Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-14 h-full flex flex-col items-center justify-center text-center">
        {/* Label */}
        <motion.p
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="font-sans text-[10px] md:text-xs font-bold tracking-[0.35em] uppercase text-[#ba8426] mb-6"
        >
          Meet the Masters
        </motion.p>

        {/* Main Title */}
        <motion.h1
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="font-serif text-[3.5rem] sm:text-[5rem] md:text-[7rem] lg:text-[9rem] xl:text-[11rem] font-normal uppercase leading-none tracking-[0.02em] text-[#F5EFE6] drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
        >
          OUR ARTISTS
        </motion.h1>

        {/* Decorative gold line under title */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          className="mt-8 flex items-center gap-4"
        >
          <div className="h-[1px] w-16 bg-[#C9A74B]/30" />
          <span className="text-[#C9A74B] text-lg">✦</span>
          <div className="h-[1px] w-16 bg-[#C9A74B]/30" />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="mt-6 max-w-xl font-sans text-sm md:text-base leading-relaxed text-[#A89F91]"
        >
          Four artists. Four distinct styles. One shared obsession with creating
          tattoos that last a lifetime.
        </motion.p>

        {/* Quick nav dots */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          className="mt-10 flex items-center gap-6"
        >
          {ARTISTS.map((artist, i) => (
            <button
              key={i}
              onClick={() =>
                document
                  .getElementById(`artist-${i}`)
                  ?.scrollIntoView({ behavior: "smooth", block: "center" })
              }
              className="flex flex-col items-center gap-2 group"
            >
              <span className="w-2 h-2 rounded-full bg-[#F5EFE6]/30 group-hover:bg-[#ba8426] transition-colors duration-300" />
              <span className="text-[8px] font-bold tracking-[0.2em] uppercase text-[#F5EFE6]/40 group-hover:text-[#F5EFE6]/70 transition-colors duration-300 font-sans">
                {artist.name}
              </span>
            </button>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[8px] font-bold tracking-[0.3em] uppercase text-[#A89F91]">
            Explore
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-[1px] h-10 bg-gradient-to-b from-[#C9A74B]/60 to-transparent"
          />
        </div>
      </motion.div>

      {/* Gradient transition to content */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent via-[#f4efed]/60 to-[#f4efed] pointer-events-none" />
    </section>
  );
}

// ─── Artist Cards Grid Section ──────────────────────────────────────────────

function ArtistsGridSection() {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  return (
    <section className="relative bg-[#f4efed] overflow-hidden py-20 md:py-28">
      {/* Floral ornament bottom right */}
      <div className="absolute bottom-10 right-6 md:bottom-20 md:right-12 opacity-[0.03] pointer-events-none select-none rotate-180">
        <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
          <path
            d="M100 10 C130 30 170 50 180 90 C190 130 160 160 130 175 C100 190 70 190 50 170 C30 150 10 120 20 80 C30 40 70 20 100 10Z"
            stroke="#1a1512"
            strokeWidth="1"
            fill="none"
          />
          <path
            d="M100 30 C120 40 150 55 155 85 C160 115 140 135 120 145 C100 155 80 155 65 140 C50 125 40 100 45 75 C50 50 80 35 100 30Z"
            stroke="#1a1512"
            strokeWidth="0.5"
            fill="none"
          />
          <circle cx="100" cy="85" r="6" stroke="#1a1512" strokeWidth="0.5" fill="none" />
        </svg>
      </div>

      <div className="container relative z-10 mx-auto px-4 lg:px-12 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <p className="font-sans text-[10px] md:text-xs font-bold tracking-[0.35em] uppercase text-[#ba8426] mb-4">
            The Collective
          </p>
          <h2 className="font-serif text-[2rem] md:text-[3rem] lg:text-[3.5rem] font-bold text-[#1a1512] leading-[1.1] tracking-tight">
            All <span className="text-[#ba8426]">Artists</span>
          </h2>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-30px" }}
          className="grid grid-cols-2 gap-3 sm:gap-6 md:gap-8 lg:gap-10"
        >
          {ARTISTS.map((artist, i) => (
            <motion.div
              key={i}
              id={`artist-${i}`}
              variants={fadeInUp}
              onMouseEnter={() => setHoverIndex(i)}
              onMouseLeave={() => setHoverIndex(null)}
              className="group flex flex-row gap-3 sm:gap-5 md:gap-6 p-3 sm:p-5 md:p-6 bg-white/60 backdrop-blur-sm border border-[#1a1512]/6 rounded-sm shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.08)] hover:border-[#ba8426]/20 transition-all duration-500"
            >
              {/* Portrait */}
              <div className="relative flex-shrink-0 w-20 h-24 sm:w-32 sm:h-40 md:w-36 md:h-44 lg:w-40 lg:h-48 overflow-hidden rounded-sm">
                <Image
                  src={artist.photo}
                  alt={artist.name}
                  fill
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-[#1a1512]/80 via-transparent to-transparent flex items-end justify-center p-3 transition-opacity duration-500 ${
                    hoverIndex === i ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <a
                    href={artist.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F5EFE6] text-[9px] font-bold tracking-[0.15em] uppercase font-sans hover:text-[#ba8426] transition-colors"
                  >
                    Instagram ↗
                  </a>
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 flex flex-col justify-center min-w-0">
                <h3 className="font-serif text-sm sm:text-xl md:text-2xl font-bold text-[#1a1512] mb-0.5 sm:mb-1 group-hover:text-[#ba8426] transition-colors duration-300 truncate">
                  {artist.name}
                </h3>
                <p className="font-serif text-[10px] sm:text-sm italic text-[#1a1512]/55 mb-1 sm:mb-3 truncate">
                  {artist.role}
                </p>
                <p className="hidden sm:block font-sans text-xs md:text-sm leading-[1.7] text-[#1a1512]/70 mb-3 md:mb-4 line-clamp-2 md:line-clamp-3">
                  {artist.bio}
                </p>

                {/* Style tags */}
                <div className="hidden sm:flex flex-wrap gap-1.5 mb-3 md:mb-4">
                  {artist.style.map((tag) => (
                    <span
                      key={tag}
                      className="text-[8px] font-bold tracking-[0.12em] uppercase px-2.5 py-1 border border-[#1a1512]/15 text-[#1a1512]/50 font-sans rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Meta row */}
                <div className="flex items-center gap-2 sm:gap-4 text-[8px] sm:text-[9px] font-bold tracking-[0.15em] uppercase text-[#1a1512]/40 font-sans">
                  <span className="truncate">{artist.experience}</span>
                  <span className="w-[3px] h-[3px] rounded-full bg-[#ba8426]/40 hidden sm:inline" />
                  <span className="truncate hidden sm:inline">{artist.specialty.split(",")[0]}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Masonry Gallery Section ────────────────────────────────────────────────

function GallerySection() {
  return (
    <section className="relative overflow-hidden">
      {/* Dark marble / stone textured background */}
      <div className="absolute inset-0 bg-[#1a1512]">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='200' height='200' viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            backgroundSize: "400px 400px",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            background:
              "radial-gradient(ellipse at 20% 50%, #ba8426 0%, transparent 50%), radial-gradient(ellipse at 80% 50%, #ba8426 0%, transparent 50%)",
          }}
        />
      </div>

      {/* Top gradient transition */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#f4efed] to-transparent pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 lg:px-12 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14 md:mb-18"
        >
          <p className="font-sans text-[10px] md:text-xs font-bold tracking-[0.35em] uppercase text-[#ba8426] mb-6">
            Portfolio
          </p>
          <h2 className="font-serif text-[2rem] md:text-[3rem] lg:text-[4rem] font-bold text-[#F5EFE6] leading-[1.1] tracking-tight">
            Selected <span className="text-[#ba8426]">Works</span>
          </h2>
          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="h-[1px] w-12 bg-[#C9A74B]/20" />
            <span className="text-[#C9A74B]/60 text-sm">✦</span>
            <div className="h-[1px] w-12 bg-[#C9A74B]/20" />
          </div>
        </motion.div>

        {/* Masonry Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-30px" }}
          className="columns-3 sm:columns-2 lg:columns-3 gap-2 md:gap-4 lg:gap-6 max-w-6xl mx-auto"
        >
          {GALLERY.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="break-inside-avoid mb-2 md:mb-4 lg:mb-6 group"
            >
              <div className="relative overflow-hidden rounded-sm border-[3px] border-[#F5EFE6]/5 shadow-[0_8px_30px_rgba(0,0,0,0.3)] hover:border-[#ba8426]/30 transition-all duration-500">
                <div className="relative w-full">
                  <Image
                    src={item.src}
                    alt={`${item.style} tattoo by ${item.artist}`}
                    width={600}
                    height={800}
                    className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1512]/90 via-[#1a1512]/20 to-transparent flex flex-col justify-end p-4 md:p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="font-sans text-[9px] font-bold tracking-[0.2em] uppercase text-[#ba8426] mb-1">
                    {item.style}
                  </span>
                  <span className="font-serif text-lg font-bold text-[#F5EFE6]">
                    by {item.artist}
                  </span>
                </div>

                {/* Gold line on hover */}
                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#ba8426] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom decor */}
        <div className="flex items-center justify-center gap-2 mt-16">
          <div className="h-[1px] w-16 bg-[#C9A74B]/10" />
          <span className="text-[#C9A74B]/30 text-xs">✦ ✦ ✦</span>
          <div className="h-[1px] w-16 bg-[#C9A74B]/10" />
        </div>
      </div>

      {/* Bottom gradient transition */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#f4efed] to-transparent pointer-events-none" />
    </section>
  );
}

// ─── CTA Section ─────────────────────────────────────────────────────────────

function CTASection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[#1a1512]">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='200' height='200' viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            backgroundSize: "400px 400px",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 30%, #ba8426 0%, transparent 60%)",
          }}
        />
      </div>

      {/* Top gradient transition */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#f4efed] to-transparent pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 py-24 md:py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-sans text-[10px] md:text-xs font-bold tracking-[0.35em] uppercase text-[#ba8426] mb-6">
            Begin Your Journey
          </p>
          <h2 className="font-serif text-[2rem] md:text-[3rem] lg:text-[4rem] font-bold text-[#F5EFE6] leading-[1.1] tracking-tight mb-6">
            Ready to work with
            <br />
            <span className="text-[#ba8426]">our artists</span>?
          </h2>
          <p className="font-sans text-sm md:text-base leading-relaxed text-[#A89F91] max-w-lg mx-auto mb-10">
            Each of our artists brings a unique vision. Book a consultation and
            we&rsquo;ll match you with the perfect artist for your idea.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/booking"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-[#ba8426] text-white text-[11px] font-bold tracking-[0.2em] uppercase font-sans hover:bg-[#D4AF37] transition-colors duration-300 rounded-sm"
            >
              Book Consultation
              <span className="text-base">→</span>
            </a>
            <a
              href="/portfolio"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 border border-[#F5EFE6]/30 text-[#F5EFE6] text-[11px] font-bold tracking-[0.2em] uppercase font-sans hover:bg-[#F5EFE6]/10 hover:border-[#F5EFE6]/50 transition-colors duration-300 rounded-sm"
            >
              View Portfolio
              <span className="text-base">→</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#f4efed] to-transparent pointer-events-none" />
    </section>
  );
}

// ─── Page Entry ─────────────────────────────────────────────────────────────

export default function ArtistsPage() {
  return (
    <main className="relative min-h-screen bg-[#f4efed] text-[#1a1512]">
      <HeroSection />
      <ArtistsGridSection />
      <GallerySection />
      <CTASection />
    </main>
  );
}