"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { motion } from "framer-motion";
import { usePublicArtists, usePublicPortfolios } from "@/hooks/usePublicQueries";
import { resolveImageUrl } from "@/lib/media-utils";
import type { Artist as ApiArtist } from "@/lib/api-client";
import { useUIStore } from "@/stores/uiStore";
import SocialMediaModal from "@/components/ui/SocialMediaModal";
import { LoadingPage } from "@/components/Loading";
// ─── Types ───────────────────────────────────────────────────────────────────

interface Artist {
  name: string;
  role: string;
  photo: string;
  instagram: string;
  bio: string;
}

interface ArtistsPageData {
  title: string;
  titleColor: string;
  titleFont: string;
  description: string;
  descriptionColor: string;
  descriptionFont: string;
  artists: Artist[];
}

const defaults: ArtistsPageData = {
  title: "ARTISTS",
  titleColor: "#1a1a1a",
  titleFont: "font-serif",
  description: "",
  descriptionColor: "#666666",
  descriptionFont: "font-sans",
  artists: [],
};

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

function HeroSection({ data }: { data: ArtistsPageData }) {
  const artistCount = data.artists?.length || 0;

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
          sizes="100vw"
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
      <div className="absolute left-0 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-3 pl-10 xl:pr-16 pointer-events-none">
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
          {data.title || "OUR ARTISTS"}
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

        {/* Subtitle / Description */}
        {data.description && (
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="mt-6 max-w-xl font-sans text-sm md:text-base leading-relaxed text-[#A89F91]"
          >
            {data.description}
          </motion.p>
        )}

        {/* Quick nav dots */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          className="mt-10 flex items-center gap-6"
        >
          {artistCount > 0 ? (
            Array.from({ length: artistCount }).map((_, i) => (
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
                  {data.artists[i]?.name || `Artist ${i + 1}`}
                </span>
              </button>
            ))
          ) : (
            <span className="text-[#F5EFE6]/40 text-xs">No artists available</span>
          )}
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

function ArtistsGridSection({ data }: { data: ArtistsPageData }) {
  const [hoverIndex, setHoverIndex] = React.useState<number | null>(null);
  const artists = data.artists || [];

  if (artists.length === 0) {
    return (
      <section className="relative bg-[#f4efed] overflow-hidden py-20 md:py-28">
        <div className="container relative z-10 mx-auto px-4 lg:px-12 max-w-6xl text-center">
          <p className="font-serif text-xl text-[#1a1512]/40">
            No artists available at the moment.
          </p>
        </div>
      </section>
    );
  }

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
          {artists.map((artist, i) => {
            const instagramUrl = artist.instagram || "#";

            return (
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
                  {artist.photo ? (
                    <OptimizedImage
                      src={resolveImageUrl(artist.photo)}
                      alt={artist.name}
                      fill
                      sizes="(max-width: 640px) 80px, (max-width: 768px) 128px, 160px"
                      responsiveWidths={[160, 240, 320, 480]}
                      quality={74}
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#ba8426]/10 flex items-center justify-center">
                      <span className="text-[#ba8426]/50 text-2xl font-serif font-bold">
                        {artist.name?.charAt(0) || "?"}
                      </span>
                    </div>
                  )}
                  {/* Overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-[#1a1512]/80 via-transparent to-transparent flex items-end justify-center p-3 transition-opacity duration-500 ${
                      hoverIndex === i ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <a
                      href={instagramUrl}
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
                    {artist.role || "Tattoo Artist"}
                  </p>
                  <p className="hidden sm:block font-sans text-xs md:text-sm leading-[1.7] text-[#1a1512]/70 mb-3 md:mb-4 line-clamp-2 md:line-clamp-3">
                    {artist.bio || "A talented tattoo artist at Golden Yellow Tattoo."}
                  </p>

                  {/* Style tags from role */}
                  {artist.role && (
                    <div className="hidden sm:flex flex-wrap gap-1.5 mb-3 md:mb-4">
                      {artist.role.split(/[,/]/).map((tag: string) => (
                        <span
                          key={tag}
                          className="text-[8px] font-bold tracking-[0.12em] uppercase px-2.5 py-1 border border-[#1a1512]/15 text-[#1a1512]/50 font-sans rounded-sm"
                        >
                          {tag.trim()}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Meta row */}
                  <div className="flex items-center gap-2 sm:gap-4 text-[8px] sm:text-[9px] font-bold tracking-[0.15em] uppercase text-[#1a1512]/40 font-sans">
                    <span className="truncate">{artist.role?.split(",")[0]?.trim() || "Artist"}</span>
                    <span className="w-[3px] h-[3px] rounded-full bg-[#ba8426]/40 hidden sm:inline" />
                    <span className="truncate hidden sm:inline">Golden Yellow</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Gallery Section ─────────────────────────────────────────────────────────

function GallerySection({ artistNames }: { artistNames: string[] }) {
  const { data: portfolioData } = usePublicPortfolios({
    limit: 12,
  });
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const portfolios = portfolioData?.portfolios || [];

  // Filter portfolios that match the given artist names
  const filteredPortfolios = artistNames.length > 0
    ? portfolios.filter((p) => {
        const artistName = p.artist?.name || "";
        return artistNames.some(
          (an) => artistName.toLowerCase().includes(an.toLowerCase())
        );
      })
    : portfolios;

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

        {filteredPortfolios.length > 0 ? (
          <>
            {/* Masonry-style grid */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4"
            >
              {filteredPortfolios.slice(0, 12).map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  onClick={() => setSelectedIndex(selectedIndex === i ? null : i)}
                  className="group relative aspect-square overflow-hidden rounded-sm cursor-pointer border border-[#1a1512]/20 hover:border-[#ba8426]/30 transition-all duration-300"
                >
                  <OptimizedImage
                    src={resolveImageUrl(item.imageUrl)}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    responsiveWidths={[240, 360, 480, 640]}
                    quality={72}
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-[#1a1512]/90 via-[#1a1512]/20 to-transparent flex flex-col justify-end p-3 md:p-4 transition-opacity duration-300 ${
                      selectedIndex === i ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    <h4 className="font-serif text-sm md:text-base font-bold text-[#F5EFE6] leading-tight">
                      {item.title}
                    </h4>
                    {item.artist?.name && (
                      <p className="font-sans text-[10px] md:text-xs text-[#ba8426] mt-1 tracking-wider uppercase">
                        {item.artist.name}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA to full portfolio */}
            <div className="text-center mt-12">
              <a
                href="/portfolio"
                className="inline-flex items-center gap-2 px-8 py-3 border border-[#F5EFE6]/25 text-[#F5EFE6]/80 text-[10px] font-bold tracking-[0.2em] uppercase font-sans hover:bg-[#F5EFE6]/10 hover:border-[#F5EFE6]/40 transition-colors duration-300 rounded-sm"
              >
                View Full Portfolio
                <span className="text-sm">→</span>
              </a>
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <p className="font-sans text-sm md:text-base text-[#A89F91]">
              Explore our full portfolio at{" "}
              <a href="/portfolio" className="text-[#ba8426] underline hover:text-[#D4AF37] transition-colors">
                /portfolio
              </a>
            </p>
          </div>
        )}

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
  const openSocialMediaModal = useUIStore((s) => s.openSocialMediaModal);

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
            <button
              onClick={openSocialMediaModal}
              className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-[#ba8426] text-white text-[11px] font-bold tracking-[0.2em] uppercase font-sans hover:bg-[#D4AF37] transition-colors duration-300 rounded-sm cursor-pointer"
            >
              Book Consultation
              <span className="text-base">→</span>
            </button>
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
  const { data: apiArtists } = usePublicArtists();

  const data: ArtistsPageData = useMemo(() => {
    if (apiArtists && Array.isArray(apiArtists)) {
      const mappedArtists: Artist[] = apiArtists.map((a: ApiArtist) => ({
        name: a.name || "",
        role: a.specialty || "",
        photo: a.image || "",
        instagram: a.instagram || "",
        bio: a.bio || "",
      }));
      return {
        ...defaults,
        title: "OUR ARTISTS",
        artists: mappedArtists,
      };
    }
    return defaults;
  }, [apiArtists]);

  // Loading state didelegasikan ke loading.tsx
  // Jika data belum tersedia, return null untuk memicu loading.tsx
  if (!apiArtists) {
    return <LoadingPage />;
  }

  return (
    <main className="relative min-h-screen bg-[#f4efed] text-[#1a1512]">
      <HeroSection data={data} />
      <ArtistsGridSection data={data} />
      <GallerySection artistNames={data.artists.map((a) => a.name).filter(Boolean)} />
      <CTASection />
      <SocialMediaModal />
    </main>
  );
}
