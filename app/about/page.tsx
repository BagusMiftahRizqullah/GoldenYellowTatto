"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

// ─── Data ───────────────────────────────────────────────────────────────────

const AWARDS = [
  {
    id: "2nd-winner-greaser-party-2015",
    title: "2nd Winner Greaser Party",
    year: "2015",
    location: "Jakarta, Indonesia",
    category: "Traditional",
  },
  {
    id: "1st-winner-anniversary-indonesian-subculture-2015",
    title: "1st Winner Anniversary Indonesian Subculture",
    year: "2015",
    location: "Malang, East Java",
    category: "Traditional",
  },
  {
    id: "best-traditional-australian-tattoo-expo-perth-2015",
    title: "Best Traditional Australian Tattoo Expo",
    year: "2015",
    location: "Perth, Australia",
    category: "Traditional",
  },
  {
    id: "2nd-best-realism-jogja-2016",
    title: "2nd Best Realism Jogja",
    year: "2016",
    location: "Yogyakarta, Indonesia",
    category: "Realism",
  },
  {
    id: "best-traditional-australian-tattoo-expo-perth-2016",
    title: "Best Traditional Australian Tattoo Expo",
    year: "2016",
    location: "Perth, Australia",
    category: "Traditional",
  },
  {
    id: "best-traditional-australian-tattoo-expo-melbourne-2016",
    title: "Best Traditional Australian Tattoo Expo",
    year: "2016",
    location: "Melbourne, Australia",
    category: "Traditional",
  },
  {
    id: "1st-traditional-tattoo-art-of-speed-2016",
    title: "1st Traditional Tattoo Art Of Speed",
    year: "2016",
    location: "Kuala Lumpur, Malaysia",
    category: "Traditional",
  },
  {
    id: "best-traditional-jakarta-tattoo-fest-2022",
    title: "Best Traditional Jakarta Tattoo Fest",
    year: "2022",
    location: "Jakarta, Indonesia",
    category: "Traditional",
  },
  {
    id: "best-realism-jakarta-tattoo-fest-2022",
    title: "Best Realism Jakarta Tattoo Fest",
    year: "2022",
    location: "Jakarta, Indonesia",
    category: "Realism",
  },
  {
    id: "2nd-traditional-tattoo-kota-tua-art-fest-2023",
    title: "2nd Traditional Tattoo Kota Tua Art Fest",
    year: "2023",
    location: "Jakarta, Indonesia",
    category: "Traditional",
  },
  {
    id: "best-biggest-black-and-grey-bekasi-ink-fest-2024",
    title: "Best Biggest Black and Grey Bekasi Ink Fest",
    year: "2024",
    location: "Bekasi, Indonesia",
    category: "Black & Grey",
  },
  {
    id: "winner-top-point-realism-black-grey-20th-anniversary-2025",
    title: "Winner Top Point Realism Black and Grey 20th Anniversary",
    year: "2025",
    location: "Indonesia",
    category: "Realism",
  },
] as const;

const STATS = [
  { value: 15, suffix: "+", label: "Awards & Recognitions" },
  { value: 10, suffix: "+", label: "Years of Experience" },
  { value: 1000, suffix: "+", label: "Custom Tattoos Created" },
  { value: 50, suffix: "+", label: "Countries Served" },
] as const;

// ─── Animation Variants ─────────────────────────────────────────────────────

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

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
          The Story Behind the Ink
        </motion.p>

        {/* Main Title */}
        <motion.h1
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="font-serif text-[3.5rem] sm:text-[5rem] md:text-[7rem] lg:text-[9rem] xl:text-[11rem] font-normal uppercase leading-none tracking-[0.02em] text-[#F5EFE6] drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
        >
          ABOUT US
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
          Where passion, precision, and artistry converge to create timeless
          tattoos that tell your unique story.
        </motion.p>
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
            Discover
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

// ─── Floating Frame Section ─────────────────────────────────────────────────

function FrameImageSection() {
  return (
    <section className="relative -mt-20 md:-mt-28 lg:-mt-36 z-20">
      <div className="container mx-auto px-4 lg:px-12 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative mx-auto max-w-4xl"
        >
          {/* Shadow layer behind the frame */}
          <div className="absolute -inset-4 md:-inset-8 bg-black/20 blur-3xl rounded-[4rem]" />

          {/* Outer decorative gold border */}
          <div className="relative">
            {/* Frame container */}
            <div className="relative aspect-[16/9] md:aspect-[2.2/1] w-full overflow-hidden border-[6px] md:border-[12px] border-[#f4efed] shadow-[0_20px_60px_rgba(0,0,0,0.3),0_0_0_1px_rgba(186,132,38,0.15)]">
              {/* Inner gold trim */}
              <div className="absolute inset-0 border-[2px] md:border-[3px] border-[#ba8426]/25 z-10 pointer-events-none" />

              <Image
                src="/about-us.webp"
                alt="Golden Yellow Tattoo Studio — Where Art Comes to Life"
                fill
                className="object-cover object-center"
                priority
              />

              {/* Subtle inner shadow overlay */}
              <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.15)] pointer-events-none" />
            </div>

            {/* Decorative corner accents */}
            <div className="absolute -top-3 -left-3 md:-top-5 md:-left-5 w-8 h-8 md:w-12 md:h-12 border-t-2 border-l-2 border-[#ba8426]/40 pointer-events-none" />
            <div className="absolute -top-3 -right-3 md:-top-5 md:-right-5 w-8 h-8 md:w-12 md:h-12 border-t-2 border-r-2 border-[#ba8426]/40 pointer-events-none" />
            <div className="absolute -bottom-3 -left-3 md:-bottom-5 md:-left-5 w-8 h-8 md:w-12 md:h-12 border-b-2 border-l-2 border-[#ba8426]/40 pointer-events-none" />
            <div className="absolute -bottom-3 -right-3 md:-bottom-5 md:-right-5 w-8 h-8 md:w-12 md:h-12 border-b-2 border-r-2 border-[#ba8426]/40 pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Story Section ──────────────────────────────────────────────────────────

function StorySection() {
  return (
    <section className="relative pt-20 md:pt-32 pb-20 md:pb-28 bg-[#f4efed] overflow-hidden">
      {/* Floral ornaments — top left */}
      <div className="absolute top-10 left-6 md:top-20 md:left-12 opacity-[0.035] pointer-events-none select-none">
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
          <path d="M100 50 L100 75" stroke="#1a1512" strokeWidth="0.5" />
          <path d="M75 65 L95 80" stroke="#1a1512" strokeWidth="0.5" />
          <path d="M125 65 L105 80" stroke="#1a1512" strokeWidth="0.5" />
          <path d="M60 90 L80 100" stroke="#1a1512" strokeWidth="0.5" />
          <path d="M140 90 L120 100" stroke="#1a1512" strokeWidth="0.5" />
        </svg>
      </div>

      {/* Floral ornaments — bottom right */}
      <div className="absolute bottom-10 right-6 md:bottom-20 md:right-12 opacity-[0.035] pointer-events-none select-none rotate-180">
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

      {/* Paper texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="container relative z-10 mx-auto max-w-3xl px-4 text-center">
        {/* Label */}
        <motion.p
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="font-sans text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase text-[#ba8426] mb-4"
        >
          Our Journey
        </motion.p>

        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="font-serif text-[2rem] md:text-[3rem] lg:text-[3.5rem] font-bold text-[#1a1512] leading-[1.15] tracking-tight mb-6"
        >
          More Than a Tattoo.
          <br />
          <span className="text-[#ba8426]">A Place Where Stories Become Art.</span>
        </motion.h2>

        <GoldDivider />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-col gap-6 font-sans text-sm md:text-base leading-[1.9] text-[#1a1512]/80"
        >
          <motion.p variants={fadeInUp}>
            Golden Yellow Tattoo began in the middle of 2018, born from the
            meeting of three tattoo artists who had already spent more than a
            decade perfecting their craft.
          </motion.p>

          <motion.p variants={fadeInUp}>
            What brought us together wasn't just a shared profession
            —it was a shared belief.
          </motion.p>

          <motion.div variants={fadeInUp} className="py-4 space-y-1">
            <p className="text-[#1a1512] font-medium">
              That a tattoo should be more than beautiful.
            </p>
            <p className="text-[#1a1512] font-medium">It should be personal.</p>
            <p className="text-[#1a1512] font-medium">Meaningful.</p>
            <p className="text-[#1a1512] font-medium">
              And created with genuine care.
            </p>
          </motion.div>

          <motion.p variants={fadeInUp}>
            From that belief, Golden Yellow was built as a creative studio where
            artistry, individuality, and human connection come before everything
            else. A place where every client is welcomed like a friend, every
            conversation matters, and every tattoo is treated as a one-of-a-kind
            piece of art.
          </motion.p>

          <motion.p variants={fadeInUp}>
            As time passed, our team naturally evolved into a more flexible
            collective of artists, each bringing their own unique style and
            perspective. While the faces may change, the values that define
            Golden Yellow have remained exactly the same.
          </motion.p>
        </motion.div>

        <GoldDivider />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-col gap-6 font-sans text-sm md:text-base leading-[1.9] text-[#1a1512]/80"
        >
          <motion.p
            variants={fadeInUp}
            className="font-bold text-[#1a1512]"
          >
            We believe every great tattoo begins with listening.
          </motion.p>

          <motion.p variants={fadeInUp}>
            Before the first sketch, before the first line of ink, we take the
            time to understand your story, your ideas, and the meaning behind
            what you want to wear for the rest of your life.
          </motion.p>

          <motion.div variants={fadeInUp} className="py-4 space-y-1">
            <p className="text-[#1a1512] font-medium">
              Every design is created exclusively for you.
            </p>
            <p className="text-[#1a1512] font-medium">Never rushed.</p>
            <p className="text-[#1a1512] font-medium">Never repeated.</p>
          </motion.div>

          <motion.p variants={fadeInUp}>
            Because originality is at the heart of everything we do.
          </motion.p>

          <motion.p
            variants={fadeInUp}
            className="font-bold text-[#1a1512]"
          >
            Just as important as the artwork is the experience itself.
          </motion.p>

          <motion.p variants={fadeInUp}>
            We want every visit to feel relaxed, welcoming, and comfortable.
            Whether it's your very first tattoo or another chapter in your
            collection, our goal is to make you feel confident, cared for, and
            completely at ease throughout the journey.
          </motion.p>

          <motion.p
            variants={fadeInUp}
            className="font-bold text-[#1a1512]"
          >
            Behind every tattoo is a commitment to professionalism.
          </motion.p>

          <motion.p variants={fadeInUp}>
            From strict hygiene standards and sterile equipment to thoughtful
            consultations and attentive aftercare, every detail is carefully
            considered to ensure your experience is as safe as it is memorable.
          </motion.p>

          <motion.p variants={fadeInUp}>
            Over the years, we've been fortunate to receive multiple
            industry awards and earn the trust of clients from around the world.
            But what we're most proud of isn't the recognition.
          </motion.p>

          <motion.p variants={fadeInUp}>
            It's the friendships we've built, the stories we've
            shared, and the moments our clients choose to return—not only for
            another tattoo, but for the people and the experience they found
            here.
          </motion.p>

          <motion.p
            variants={fadeInUp}
            className="font-bold text-[#1a1512]"
          >
            At Golden Yellow Tattoo, we don't simply create tattoos.
          </motion.p>

          <motion.p variants={fadeInUp}>
            We create meaningful artwork, unforgettable experiences, and
            connections that last long after the ink has healed.
          </motion.p>
        </motion.div>

        {/* Quote */}
        <motion.blockquote
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mx-auto mt-14 max-w-2xl border-y border-[#1a1512]/10 px-6 py-10"
        >
          <p className="font-serif text-lg md:text-2xl font-bold leading-relaxed text-[#1a1512] italic">
            &ldquo;Long after the tattoo has healed, we hope the experience is
            what you'll remember most.&rdquo;
          </p>
        </motion.blockquote>
      </div>
    </section>
  );
}

// ─── Awards & Recognition Section ───────────────────────────────────────────

function AwardsSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Dark marble / stone textured background */}
      <div className="absolute inset-0 bg-[#1a1512]">
        {/* Stone texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='200' height='200' viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            backgroundSize: "400px 400px",
          }}
        />
        {/* Subtle gold marbling veins */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            background:
              "radial-gradient(ellipse at 20% 50%, #ba8426 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, #ba8426 0%, transparent 40%), radial-gradient(ellipse at 50% 80%, #C9A74B 0%, transparent 50%)",
          }}
        />
      </div>

      {/* Gradient transition from ivory to dark */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#f4efed] to-transparent pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 lg:px-12 py-24 md:py-32 lg:py-40">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="font-sans text-[10px] md:text-xs font-bold tracking-[0.35em] uppercase text-[#ba8426] mb-6">
            Awards & Recognition
          </p>
          <h2 className="font-serif text-[2.5rem] md:text-[4rem] lg:text-[5rem] font-bold text-[#F5EFE6] leading-[1.1] tracking-tight">
            Honoring Years of
            <br />
            <span className="text-[#ba8426]">Craftsmanship</span>
          </h2>
          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="h-[1px] w-12 bg-[#C9A74B]/20" />
            <span className="text-[#C9A74B]/60 text-sm">✦</span>
            <div className="h-[1px] w-12 bg-[#C9A74B]/20" />
          </div>
          <p className="mt-6 mx-auto max-w-xl font-sans text-sm md:text-base leading-relaxed text-[#A89F91]">
            A collection of awards that reflects our passion for artistry,
            dedication to quality, and continuous pursuit of excellence.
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
          {STATS.map((stat) => (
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
          {AWARDS.map((award) => (
            <motion.div
              key={award.id}
              variants={fadeInUp}
              whileHover={{
                y: -4,
                transition: { duration: 0.3, ease: "easeOut" },
              }}
              className="group flex items-stretch h-full"
            >
              {/* Left Arch */}
              <div className="relative flex-shrink-0 w-[24px] sm:w-[32px] md:w-[38px] lg:w-[44px] flex items-center">
                <Image
                  src="/arch-left.png"
                  alt=""
                  width={44}
                  height={120}
                  className="w-full h-full object-contain opacity-70 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ objectFit: "contain", objectPosition: "center" }}
                />
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col items-center justify-center text-center px-0.5 py-2 sm:px-1 sm:py-3">
                {/* Category tag */}
                <span className="inline-block font-sans text-[6px] sm:text-[7px] md:text-[8px] font-bold tracking-[0.12em] sm:tracking-[0.15em] uppercase text-[#ba8426] mb-1 sm:mb-1.5 px-1 py-0.5 border border-[#ba8426]/20 rounded-sm">
                  {award.category}
                </span>

                {/* Title */}
                <h3 className="font-serif text-[9px] sm:text-[10px] md:text-[11px] lg:text-xs font-bold text-[#F5EFE6] leading-[1.25] sm:leading-snug mb-0.5 sm:mb-1 group-hover:text-[#ba8426] transition-colors duration-300 line-clamp-2">
                  {award.title}
                </h3>

                {/* Year */}
                <span className="font-serif text-sm sm:text-base md:text-lg lg:text-xl font-bold text-[#C9A74B] mb-0.5">
                  {award.year}
                </span>

                {/* Location */}
                <span className="font-sans text-[7px] sm:text-[8px] md:text-[9px] text-[#A89F91] leading-tight">
                  {award.location}
                </span>
              </div>

              {/* Right Arch */}
              <div className="relative flex-shrink-0 w-[24px] sm:w-[32px] md:w-[38px] lg:w-[44px] flex items-center">
                <Image
                  src="/arch-right.png"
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

        {/* Bottom decorative element */}
        <div className="flex items-center justify-center gap-2 mt-20">
          <div className="h-[1px] w-16 bg-[#C9A74B]/10" />
          <span className="text-[#C9A74B]/30 text-xs">✦ ✦ ✦</span>
          <div className="h-[1px] w-16 bg-[#C9A74B]/10" />
        </div>
      </div>

      {/* Gradient transition back to ivory at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#f4efed] to-transparent pointer-events-none" />
    </section>
  );
}

// ─── CTA Section ──────────────────────────────────────────────────────────

function CTASection() {
  return (
    <section className="py-20 md:py-32 bg-[#0f0b0a] relative overflow-hidden">
      {/* Top gradient transition from ivory */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-[#f4efed] to-transparent pointer-events-none" />

      {/* Decorative corner accents */}
      <div className="absolute top-0 left-0 w-40 h-40 border-l border-t border-[#ba8426]/15 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-40 h-40 border-r border-b border-[#ba8426]/15 pointer-events-none" />

      {/* Gold glow */}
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

          {/* Gold divider */}
          <div className="flex items-center justify-center gap-3 py-6">
            <span className="block w-8 h-px bg-[#ba8426]/50" />
            <span className="block w-1.5 h-1.5 rotate-45 bg-[#ba8426]/60" />
            <span className="block w-8 h-px bg-[#ba8426]/50" />
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/booking"
              className="inline-flex items-center gap-3 bg-[#ba8426] hover:bg-[#D4AF37] text-white text-[11px] md:text-[12px] font-extrabold uppercase tracking-[0.2em] py-4 px-10 transition-colors font-sans"
            >
              Book Your Session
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

            <Link
              href="/portfolio"
              className="inline-flex items-center gap-3 border border-[#ba8426]/40 hover:border-[#ba8426] text-[#ba8426] hover:text-[#D4AF37] text-[11px] md:text-[12px] font-extrabold uppercase tracking-[0.2em] py-4 px-10 transition-colors font-sans"
            >
              View Our Portfolio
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Page Entry ─────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <main className="relative min-h-screen bg-[#f4efed] text-[#1a1512]">
      <HeroSection />
      <FrameImageSection />
      <StorySection />
      <AwardsSection />
      <CTASection />
    </main>
  );
}
