"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { usePublicLandingPageSectionWithInitialData } from "@/hooks/usePublicQueries";
import { resolveImageUrl } from "@/lib/media-utils";

interface HeroData {
  backgroundType: string;
  backgroundVideo: string;
  backgroundImage: string;
  label: string;
  labelColor: string;
  labelFont: string;
  headingLine1: string;
  headingLine2: string;
  headingColor: string;
  headingFont: string;
  descriptionLine1: string;
  descriptionLine2: string;
  descriptionColor: string;
  descriptionFont: string;
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText: string;
  secondaryButtonLink: string;
}

const defaults: HeroData = {
  backgroundType: "video",
  backgroundVideo: "/hero-video.mp4",
  backgroundImage: "/hero-bg.webp",
  label: "MORE THAN INK",
  labelColor: "#ba8426",
  labelFont: "font-serif",
  headingLine1: "TIMELESS ART,",
  headingLine2: "MADE FOR YOU.",
  headingColor: "#F5EFE6",
  headingFont: "font-serif",
  descriptionLine1: "Custom tattoos with meaning, precision, and care.",
  descriptionLine2: "Every piece is unique—just like you.",
  descriptionColor: "#A89F91",
  descriptionFont: "font-sans",
  primaryButtonText: "Book Consultation",
  primaryButtonLink: "/booking",
  secondaryButtonText: "View Portfolio",
  secondaryButtonLink: "/portfolio",
};

export default function HeroSection({
  initialData = {},
}: {
  initialData?: Record<string, unknown>;
}) {
  const { data: heroData } = usePublicLandingPageSectionWithInitialData(
    "hero",
    initialData,
  );

  const hero: HeroData = {
    ...defaults,
    ...(heroData ? (heroData as unknown as HeroData) : {}),
  };

  // Poster wajib lewat resolveImageUrl: nilai backgroundImage dari DB bisa
  // berupa presigned URL MinIO yang sudah kedaluwarsa, sehingga poster gagal
  // dimuat dan hero terlihat kosong selama video masih diunduh.
  const posterSrc =
    hero.backgroundVideo === "/hero-video.mp4"
      ? "/hero-video-thumbnail.webp"
      : resolveImageUrl(hero.backgroundImage, "/hero-video-thumbnail.webp");

  // State untuk melacak status video
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setVideoReady(false);
    setVideoError(false);
  }, [hero.backgroundType, hero.backgroundVideo]);

  // Tentukan apakah kita menampilkan mode video (bukan image only)
  const isVideoMode = hero.backgroundType === "video" && !videoError;

  // Hentikan decoding saat hero tidak terlihat agar baterai dan GPU HP lebih ringan.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isVideoMode) return;

    const updatePlayback = () => {
      if (document.hidden) {
        video.pause();
      } else {
        void video.play().catch(() => {
          // Poster tetap terlihat jika kebijakan browser menolak autoplay.
        });
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !document.hidden) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(video);
    document.addEventListener("visibilitychange", updatePlayback);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updatePlayback);
    };
  }, [isVideoMode, hero.backgroundVideo]);

  return (
    <section className="relative w-full h-screen min-h-[650px] max-h-[900px] overflow-hidden">
      {/* Background: Fallback Image — selalu tampil sebagai layer dasar */}
      <div
        className="absolute inset-0 h-full w-full transition-opacity duration-300"
        style={{ opacity: isVideoMode && videoReady ? 0 : 1 }}
      >
        <OptimizedImage
          src={hero.backgroundImage}
          alt="Golden Yellow Tattoo — Premium tattoo studio background"
          fill
          priority
          sizes="100vw"
          quality={72}
          objectFit="cover"
          placeholderColor="#0f0b0a"
        />
      </div>

      {/* Background video shown above the image once ready */}
      {isVideoMode && (
        <video
          key={hero.backgroundVideo}
          ref={videoRef}
          poster={posterSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
          // Tampilkan video begitu frame pertama siap, jangan tunggu event playing.
          onLoadedData={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
          onPlaying={() => setVideoReady(true)}
          onError={() => setVideoError(true)}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300 will-change-[opacity]"
          style={{ opacity: videoReady ? 1 : 0 }}
        >
          <source src={hero.backgroundVideo} type="video/mp4" />
        </video>
      )}

      {/* Dark Overlay with gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f0b0a]/95 via-[#0f0b0a]/80 to-[#0f0b0a]/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f0b0a] via-transparent to-[#0f0b0a]/30" />

      {/* Gold accent lines - left */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-2 pl-8 lg:pl-14 pointer-events-none">
        <div className="w-[1px] h-16 bg-[#C9A74B]/30" />
        <div className="w-[1px] h-24 bg-[#C9A74B]/50" />
        <div className="w-[1px] h-16 bg-[#C9A74B]/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-14 h-full flex items-center">
        <div className="max-w-2xl lg:max-w-3xl">
          {/* Label */}
          <div className="flex items-center gap-3">
            <p
              className={`text-[28px] font-bold uppercase ${hero.labelFont}`}
              style={{ color: hero.labelColor }}
            >
              {hero.label}
            </p>
          </div>

          {/* Main Heading */}
          <h1
            className={`text-[2rem] md:text-[3.5rem] lg:text-[4.5rem] font-bold leading-[1.1] mb-6 tracking-tight ${hero.headingFont}`}
            style={{ color: hero.headingColor }}
          >
            {hero.headingLine1}
            <br />
            {hero.headingLine2}
          </h1>

          {/* Description */}
          <p
            className={`text-sm md:text-base max-w-lg leading-relaxed mb-10 ${hero.descriptionFont}`}
            style={{ color: hero.descriptionColor }}
          >
            {hero.descriptionLine1}
            <br />
            {hero.descriptionLine2}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <Link
              href={hero.primaryButtonLink}
              className="group inline-flex items-center gap-3 bg-[#ba8426] hover:bg-[#d4a03c] text-[#F5EFE6] text-[11px] font-bold tracking-[0.2em] uppercase py-4 px-10 rounded-md transition-all duration-300 cursor-pointer"
            >
              {hero.primaryButtonText}
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </Link>

            <Link
              href={hero.secondaryButtonLink}
              className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#F5EFE6] hover:text-[#C9A74B] py-4 px-10 transition-colors border border-[#F5EFE6]/20 hover:border-[#C9A74B]/40"
            >
              {hero.secondaryButtonText}
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2 animate-pulse">
          <span className="text-[8px] font-bold tracking-[0.3em] uppercase text-[#A89F91]">
            Scroll
          </span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-[#C9A74B]/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}
