"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

// ─── Types ───────────────────────────────────────────────────────────────────

interface AwardItem {
  id: string;
  title: string;
  year: string;
  location: string;
  category: string;
}

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

interface AboutPageData {
  heroBackgroundImage: string;
  heroLabel: string;
  heroLabelColor: string;
  heroLabelFont: string;
  heroHeading: string;
  heroHeadingColor: string;
  heroHeadingFont: string;
  heroSubtitle: string;
  heroSubtitleColor: string;
  heroSubtitleFont: string;
  frameImageUrl: string;
  storyLabel: string;
  storyLabelColor: string;
  storyLabelFont: string;
  storyHeading1: string;
  storyHeading2: string;
  storyHeadingColor: string;
  storyHeadingFont: string;
  storyParagraphs: string[];
  storyQuote: string;
  storyQuoteColor: string;
  storyQuoteFont: string;
  awardsLabel: string;
  awardsLabelColor: string;
  awardsLabelFont: string;
  awardsHeading1: string;
  awardsHeading2: string;
  awardsHeadingColor: string;
  awardsHeadingFont: string;
  awardsDescription: string;
  awardsDescriptionColor: string;
  awardsDescriptionFont: string;
  stats: StatItem[];
  awards: AwardItem[];
}

// ─── Default fallback data ────────────────────────────────────────────────────

const defaultData: AboutPageData = {
  heroBackgroundImage: "/hero-bg.webp",
  heroLabel: "The Story Behind the Ink",
  heroLabelColor: "#ba8426",
  heroLabelFont: "font-sans",
  heroHeading: "ABOUT US",
  heroHeadingColor: "#F5EFE6",
  heroHeadingFont: "font-serif",
  heroSubtitle: "Where passion, precision, and artistry converge to create timeless tattoos that tell your unique story.",
  heroSubtitleColor: "#A89F91",
  heroSubtitleFont: "font-sans",
  frameImageUrl: "/about-us.webp",
  storyLabel: "Our Journey",
  storyLabelColor: "#ba8426",
  storyLabelFont: "font-sans",
  storyHeading1: "More Than a Tattoo.",
  storyHeading2: "A Place Where Stories Become Art.",
  storyHeadingColor: "#1a1512",
  storyHeadingFont: "font-serif",
  storyParagraphs: [
    "Golden Yellow Tattoo began in the middle of 2018, born from the meeting of three tattoo artists who had already spent more than a decade perfecting their craft.",
    "What brought us together wasn't just a shared profession —it was a shared belief.",
    "From that belief, Golden Yellow was built as a creative studio where artistry, individuality, and human connection come before everything else. A place where every client is welcomed like a friend, every conversation matters, and every tattoo is treated as a one-of-a-kind piece of art.",
    "As time passed, our team naturally evolved into a more flexible collective of artists, each bringing their own unique style and perspective. While the faces may change, the values that define Golden Yellow have remained exactly the same.",
    "We believe every great tattoo begins with listening.",
    "Before the first sketch, before the first line of ink, we take the time to understand your story, your ideas, and the meaning behind what you want to wear for the rest of your life.",
    "Because originality is at the heart of everything we do.",
    "Just as important as the artwork is the experience itself.",
    "We want every visit to feel relaxed, welcoming, and comfortable. Whether it's your very first tattoo or another chapter in your collection, our goal is to make you feel confident, cared for, and completely at ease throughout the journey.",
    "Behind every tattoo is a commitment to professionalism.",
    "From strict hygiene standards and sterile equipment to thoughtful consultations and attentive aftercare, every detail is carefully considered to ensure your experience is as safe as it is memorable.",
    "Over the years, we've been fortunate to receive multiple industry awards and earn the trust of clients from around the world. But what we're most proud of isn't the recognition.",
    "It's the friendships we've built, the stories we've shared, and the moments our clients choose to return—not only for another tattoo, but for the people and the experience they found here.",
    "At Golden Yellow Tattoo, we don't simply create tattoos.",
    "We create meaningful artwork, unforgettable experiences, and connections that last long after the ink has healed.",
  ],
  storyQuote: "Long after the tattoo has healed, we hope the experience is what you'll remember most.",
  storyQuoteColor: "#1a1512",
  storyQuoteFont: "font-serif",
  awardsLabel: "Awards & Recognition",
  awardsLabelColor: "#ba8426",
  awardsLabelFont: "font-sans",
  awardsHeading1: "Honoring Years of",
  awardsHeading2: "Craftsmanship",
  awardsHeadingColor: "#F5EFE6",
  awardsHeadingFont: "font-serif",
  awardsDescription: "A collection of awards that reflects our passion for artistry, dedication to quality, and continuous pursuit of excellence.",
  awardsDescriptionColor: "#A89F91",
  awardsDescriptionFont: "font-sans",
  stats: [
    { value: 15, suffix: "+", label: "Awards & Recognitions" },
    { value: 10, suffix: "+", label: "Years of Experience" },
    { value: 1000, suffix: "+", label: "Custom Tattoos Created" },
    { value: 50, suffix: "+", label: "Countries Served" },
  ],
  awards: [
    { id: "1", title: "2nd Winner Greaser Party", year: "2015", location: "Jakarta, Indonesia", category: "Traditional" },
    { id: "2", title: "1st Winner Anniversary Indonesian Subculture", year: "2015", location: "Malang, East Java", category: "Traditional" },
    { id: "3", title: "Best Traditional Australian Tattoo Expo", year: "2015", location: "Perth, Australia", category: "Traditional" },
    { id: "4", title: "2nd Best Realism Jogja", year: "2016", location: "Yogyakarta, Indonesia", category: "Realism" },
    { id: "5", title: "Best Traditional Australian Tattoo Expo", year: "2016", location: "Perth, Australia", category: "Traditional" },
    { id: "6", title: "Best Traditional Australian Tattoo Expo", year: "2016", location: "Melbourne, Australia", category: "Traditional" },
    { id: "7", title: "1st Traditional Tattoo Art Of Speed", year: "2016", location: "Kuala Lumpur, Malaysia", category: "Traditional" },
    { id: "8", title: "Best Traditional Jakarta Tattoo Fest", year: "2022", location: "Jakarta, Indonesia", category: "Traditional" },
    { id: "9", title: "Best Realism Jakarta Tattoo Fest", year: "2022", location: "Jakarta, Indonesia", category: "Realism" },
    { id: "10", title: "2nd Traditional Tattoo Kota Tua Art Fest", year: "2023", location: "Jakarta, Indonesia", category: "Traditional" },
    { id: "11", title: "Best Biggest Black and Grey Bekasi Ink Fest", year: "2024", location: "Bekasi, Indonesia", category: "Black & Grey" },
    { id: "12", title: "Winner Top Point Realism Black and Grey 20th Anniversary", year: "2025", location: "Indonesia", category: "Realism" },
  ],
};

// ─── Animation Variants ─────────────────────────────────────────────────────

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
} as const;

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1, ease: "easeOut" } },
} as const;

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
} as const;

// ─── Sub-components ─────────────────────────────────────────────────────────

function AnimatedCounter({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const duration = 2000;
          const steps = 60;
          const increment = value / steps;
          const stepTime = duration / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, stepTime);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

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

function HeroSection({ data }: { data: AboutPageData }) {
  return (
    <section className="relative w-full h-screen min-h-[700px] max-h-[1080px] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={data.heroBackgroundImage}
          alt="Golden Yellow Tattoo Studio"
          fill
          className="object-cover scale-110 blur-[2px]"
          priority
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-[#0f0b0a]/90 via-[#0f0b0a]/75 to-[#1a1512]/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f0b0a]/60 via-transparent to-[#0f0b0a]/40" />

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
      </div>

      {/* Gold accent decorative lines — right */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-3 pr-10 xl:pr-16 pointer-events-none">
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          className="w-[1px] h-20 bg-[#C9A74B]/20 origin-top self-end"
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="w-[1px] h-32 bg-[#C9A74B]/40 origin-top self-end"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-12 h-full flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <p
            className={`${data.heroLabelFont} text-[10px] md:text-xs font-bold tracking-[0.35em] uppercase mb-6`}
            style={{ color: data.heroLabelColor }}
          >
            {data.heroLabel}
          </p>
          <h1
            className={`${data.heroHeadingFont} text-[3.5rem] md:text-[5.5rem] lg:text-[7rem] font-bold leading-[0.95] tracking-tight text-white mb-8`}
            style={{ color: data.heroHeadingColor }}
          >
            {data.heroHeading}
          </h1>
          <p
            className={`${data.heroSubtitleFont} text-sm md:text-base lg:text-lg leading-relaxed max-w-xl`}
            style={{ color: data.heroSubtitleColor }}
          >
            {data.heroSubtitle}
          </p>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "80px" }}
            transition={{ duration: 0.8, delay: 1 }}
            className="h-[1px] bg-[#C9A74B]/60 mt-8"
          />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#C9A74B]/60">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-gradient-to-b from-[#C9A74B]/60 to-transparent"
        />
      </div>
    </section>
  );
}

// ─── Frame Image Section ─────────────────────────────────────────────────────

function FrameImageSection({ frameImageUrl }: { frameImageUrl: string }) {
  return (
    <section className="relative -mt-20 z-10 pb-16 md:pb-24 bg-[#f4efed]">
      <div className="container mx-auto px-4 lg:px-12 flex justify-center">
        <div className="relative w-full max-w-4xl aspect-[16/7] md:aspect-[16/6] lg:aspect-[16/5] overflow-hidden rounded-sm shadow-2xl">
          <div className="absolute inset-[10px] border border-[#ba8426]/20 z-10 pointer-events-none" />
          <div className="absolute inset-[12px] border border-[#ba8426]/10 z-10 pointer-events-none" />
          <Image
            src={frameImageUrl}
            alt="Golden Yellow Tattoo Studio"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}

// ─── Story Section ───────────────────────────────────────────────────────────

function StorySection({ data }: { data: AboutPageData }) {
  return (
    <section className="py-20 md:py-28 bg-[#f4efed] relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />
      </div>

      <div className="container mx-auto px-4 lg:px-12 max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-16"
        >
          <p
            className={`${data.storyLabelFont} text-[10px] md:text-xs font-bold tracking-[0.35em] uppercase mb-6`}
            style={{ color: data.storyLabelColor }}
          >
            {data.storyLabel}
          </p>
          <h2
            className={`${data.storyHeadingFont} text-[2.2rem] md:text-[3.2rem] lg:text-[4rem] font-bold leading-[1.1] tracking-tight`}
            style={{ color: data.storyHeadingColor }}
          >
            {data.storyHeading1}
            <br />
            <span className="text-[#ba8426]">{data.storyHeading2}</span>
          </h2>
          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="h-[1px] w-12 bg-[#ba8426]/20" />
            <span className="text-[#ba8426]/60 text-sm">✦</span>
            <div className="h-[1px] w-12 bg-[#ba8426]/20" />
          </div>
        </motion.div>

        {/* Story content — two columns on desktop */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-16">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="space-y-5"
          >
            {data.storyParagraphs.slice(0, Math.ceil(data.storyParagraphs.length / 2)).map((paragraph, idx) => (
              <motion.p
                key={idx}
                variants={fadeInUp}
                className="text-sm md:text-base leading-relaxed text-[#1a1512]/70"
              >
                {paragraph}
              </motion.p>
            ))}
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="space-y-5"
          >
            {data.storyParagraphs.slice(Math.ceil(data.storyParagraphs.length / 2)).map((paragraph, idx) => (
              <motion.p
                key={idx}
                variants={fadeInUp}
                className="text-sm md:text-base leading-relaxed text-[#1a1512]/70"
              >
                {paragraph}
              </motion.p>
            ))}
          </motion.div>
        </div>

        {/* Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 pt-12 border-t border-[#ba8426]/15 text-center max-w-2xl mx-auto"
        >
          <span className="text-4xl leading-none text-[#ba8426]/30 font-serif">"</span>
          <p
            className={`${data.storyQuoteFont} text-lg md:text-xl lg:text-2xl italic leading-relaxed mt-2`}
            style={{ color: data.storyQuoteColor }}
          >
            {data.storyQuote}
          </p>
          <span className="text-4xl leading-none text-[#ba8426]/30 font-serif">"</span>
        </motion.blockquote>
      </div>
    </section>
  );
}

// ─── Awards Section ──────────────────────────────────────────────────────────

function AwardsSection({ data }: { data: AboutPageData }) {
  return (
    <section className="relative bg-[#0f0b0a] overflow-hidden py-24 md:py-32 lg:py-40">
      {/* Background texture */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.08]"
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
              "radial-gradient(ellipse at 20% 50%, #ba8426 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, #ba8426 0%, transparent 40%), radial-gradient(ellipse at 50% 80%, #C9A74B 0%, transparent 50%)",
          }}
        />
      </div>

      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#f4efed] to-transparent pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 lg:px-12 py-24 md:py-32 lg:py-40">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-20"
        >
          <p
            className={`${data.awardsLabelFont} text-[10px] md:text-xs font-bold tracking-[0.35em] uppercase mb-6`}
            style={{ color: data.awardsLabelColor }}
          >
            {data.awardsLabel}
          </p>
          <h2
            className={`${data.awardsHeadingFont} text-[2.5rem] md:text-[4rem] lg:text-[5rem] font-bold leading-[1.1] tracking-tight`}
            style={{ color: data.awardsHeadingColor }}
          >
            {data.awardsHeading1}
            <br />
            <span className="text-[#ba8426]">{data.awardsHeading2}</span>
          </h2>
          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="h-[1px] w-12 bg-[#C9A74B]/20" />
            <span className="text-[#C9A74B]/60 text-sm">✦</span>
            <div className="h-[1px] w-12 bg-[#C9A74B]/20" />
          </div>
          <p
            className={`${data.awardsDescriptionFont} mt-6 mx-auto max-w-xl text-sm md:text-base leading-relaxed`}
            style={{ color: data.awardsDescriptionColor }}
          >
            {data.awardsDescription}
          </p>
        </motion.div>

        {/* Statistics */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 max-w-4xl mx-auto mb-20 pb-16 border-b border-[#F5EFE6]/10"
        >
          {data.stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeInUp}
              className="flex flex-col items-center text-center"
            >
              <span className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[#F5EFE6] mb-3">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="font-sans text-[9px] md:text-[10px] font-bold tracking-[0.2em] uppercase text-[#A89F91] max-w-[120px] leading-relaxed">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Award Cards Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-30px" }}
          className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 sm:gap-4 md:gap-6 lg:gap-8 max-w-7xl mx-auto"
        >
          {data.awards.map((award) => (
            <motion.div
              key={award.id}
              variants={fadeInUp}
              whileHover={{
                y: -4,
                transition: { duration: 0.3, ease: "easeOut" },
              }}
              className="group flex items-stretch h-full"
            >
              <div className="relative flex-shrink-0 w-[24px] sm:w-[32px] md:w-[38px] lg:w-[44px] flex items-center">
                <Image
                  src="/arch-left.webp"
                  alt=""
                  width={44}
                  height={120}
                  className="w-full h-full object-contain opacity-70 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ objectFit: "contain", objectPosition: "center" }}
                />
              </div>

              <div className="flex-1 flex flex-col items-center justify-center text-center px-0.5 py-2 sm:px-1 sm:py-3">
                <span className="inline-block font-sans text-[6px] sm:text-[7px] md:text-[8px] font-bold tracking-[0.12em] sm:tracking-[0.15em] uppercase text-[#ba8426] mb-1 sm:mb-1.5 px-1 py-0.5 border border-[#ba8426]/20 rounded-sm">
                  {award.category}
                </span>
                <h3 className="font-serif text-[9px] sm:text-[10px] md:text-[11px] lg:text-xs font-bold text-[#F5EFE6] leading-[1.25] sm:leading-snug mb-0.5 sm:mb-1 group-hover:text-[#ba8426] transition-colors duration-300 line-clamp-2">
                  {award.title}
                </h3>
                <span className="font-serif text-sm sm:text-base md:text-lg lg:text-xl font-bold text-[#C9A74B] mb-0.5">
                  {award.year}
                </span>
                <span className="font-sans text-[7px] sm:text-[8px] md:text-[9px] text-[#A89F91] leading-tight">
                  {award.location}
                </span>
              </div>

              <div className="relative flex-shrink-0 w-[24px] sm:w-[32px] md:w-[38px] lg:w-[44px] flex items-center">
                <Image
                  src="/arch-right.webp"
                  alt=""
                  width={44}
                  height={120}
                  className="w-full h-full object-contain opacity-70 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ objectFit: "contain", objectPosition: "center" }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="flex items-center justify-center gap-2 mt-20">
          <div className="h-[1px] w-16 bg-[#C9A74B]/10" />
          <span className="text-[#C9A74B]/30 text-xs">✦ ✦ ✦</span>
          <div className="h-[1px] w-16 bg-[#C9A74B]/10" />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#f4efed] to-transparent pointer-events-none" />
    </section>
  );
}

// ─── CTA Section ──────────────────────────────────────────────────────────

function CTASection() {
  return (
    <section className="py-20 md:py-32 bg-[#0f0b0a] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-[#f4efed] to-transparent pointer-events-none" />

      <div className="absolute top-0 left-0 w-40 h-40 border-l border-t border-[#ba8426]/15 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-40 h-40 border-r border-b border-[#ba8426]/15 pointer-events-none" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#ba8426]/[0.04] rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-12 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <h2 className="text-[1.8rem] md:text-[2.6rem] lg:text-[3.2rem] font-serif font-bold text-[#F5EFE6] leading-tight max-w-3xl mx-auto">
            Ready to Bring Your Vision to Life?
          </h2>

          <p className="text-sm md:text-base font-sans text-[#A89F91] mt-6 max-w-xl mx-auto leading-relaxed">
            Whether you already have a design or are starting with just an idea,
            our artists are here to create a tattoo that's uniquely yours. Book
            a consultation and let's create something unforgettable.
          </p>

          <div className="flex items-center justify-center gap-3 py-6">
            <span className="block w-8 h-px bg-[#ba8426]/50" />
            <span className="block w-1.5 h-1.5 rotate-45 bg-[#ba8426]/60" />
            <span className="block w-8 h-px bg-[#ba8426]/50" />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/booking"
              className="inline-flex items-center gap-3 bg-[#ba8426] hover:bg-[#D4AF37] text-white text-[11px] md:text-[12px] font-extrabold uppercase tracking-[0.2em] py-4 px-10 transition-colors font-sans"
            >
              Book Your Session
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>

            <Link
              href="/portfolio"
              className="inline-flex items-center gap-3 border border-[#ba8426]/40 hover:border-[#ba8426] text-[#ba8426] hover:text-[#D4AF37] text-[11px] md:text-[12px] font-extrabold uppercase tracking-[0.2em] py-4 px-10 transition-colors font-sans"
            >
              View Our Portfolio
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Page Entry ─────────────────────────────────────────────────────────────

export default function AboutPage() {
  const [data, setData] = useState<AboutPageData>(defaultData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/landing-page/page_about")
      .then((r) => r.json())
      .then((json) => {
        // Merge: API data overrides defaultData
        setData({ ...defaultData, ...json });
      })
      .catch(() => {
        // Fallback: gunakan defaultData
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <main className="relative min-h-screen bg-[#f4efed] text-[#1a1512] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-2 border-[#ba8426] border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-[#1a1512]/50 font-sans">Loading...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen bg-[#f4efed] text-[#1a1512]">
      <HeroSection data={data} />
      <FrameImageSection frameImageUrl={data.frameImageUrl} />
      <StorySection data={data} />
      <AwardsSection data={data} />
      <CTASection />
    </main>
  );
}