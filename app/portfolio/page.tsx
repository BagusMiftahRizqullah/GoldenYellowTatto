'use client';

import React, { useState, useMemo, useRef, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import OptimizedImage from '@/components/ui/OptimizedImage';
import { motion } from 'framer-motion';
import { usePublicPortfolios, usePublicLandingPageSection, usePublicPortfolioCategories } from '@/hooks/usePublicQueries';
import { resolveImageUrl } from '@/lib/media-utils';
import { useUIStore } from '@/stores/uiStore';
import { PortfolioPageSkeleton } from '@/components/ui/SectionSkeleton';
// ────────────────────────────────────────────────────────
// Types
// ────────────────────────────────────────────────────────

interface PortfolioItem {
  id: string;
  image: string;
  title: string;
  category: string;
  artist: string;
  featured?: boolean;
}

interface PortfolioPageData {
  heroLabel: string;
  heroLabelColor: string;
  heroLabelFont: string;
  heroTitle: string;
  heroTitleColor: string;
  heroTitleFont: string;
  heroDescription: string;
  heroDescriptionColor: string;
  heroDescriptionFont: string;
  heroBackgroundImage: string;
  featuredLabel: string;
  featuredTitle: string;
  featuredTitleColor: string;
  featuredTitleFont: string;
  featuredDescription: string;
  featuredDescriptionColor: string;
  featuredDescriptionFont: string;
  ctaLabel: string;
  ctaTitle: string;
  ctaTitleColor: string;
  ctaTitleFont: string;
  ctaItalicText: string;
  ctaItalicTextColor: string;
  ctaDescription: string;
  ctaDescriptionColor: string;
  ctaDescriptionFont: string;
  ctaPrimaryButtonText: string;
  ctaPrimaryButtonLink: string;
  ctaSecondaryButtonText: string;
  ctaSecondaryButtonLink: string;
}

const defaultPageData: PortfolioPageData = {
  heroLabel: "Curated Collection",
  heroLabelColor: "#ba8426",
  heroLabelFont: "font-sans",
  heroTitle: "PORTFOLIO",
  heroTitleColor: "#F5EFE6",
  heroTitleFont: "font-serif",
  heroDescription: "Where ink transcends art — explore our finest masterpieces, each a testament to precision, passion, and timeless elegance.",
  heroDescriptionColor: "#A89F91",
  heroDescriptionFont: "font-sans",
  heroBackgroundImage: "/hero-bg.webp",
  featuredLabel: "Curated Excellence",
  featuredTitle: "The Masterpieces",
  featuredTitleColor: "#1a1512",
  featuredTitleFont: "font-serif",
  featuredDescription: "A handpicked selection of our most exceptional works.",
  featuredDescriptionColor: "#1a1512",
  featuredDescriptionFont: "font-serif",
  ctaLabel: "Begin Your Journey",
  ctaTitle: "Ready to Create",
  ctaTitleColor: "#1a1512",
  ctaTitleFont: "font-serif",
  ctaItalicText: "Your Next Masterpiece?",
  ctaItalicTextColor: "#c9a84c",
  ctaDescription: "Every great tattoo begins with a conversation. Share your vision with our artists, and together we will craft something truly extraordinary.",
  ctaDescriptionColor: "#1a1512",
  ctaDescriptionFont: "font-serif",
  ctaPrimaryButtonText: "Book Your Session",
  ctaPrimaryButtonLink: "/booking",
  ctaSecondaryButtonText: "Contact Us",
  ctaSecondaryButtonLink: "/contact",
};

// ────────────────────────────────────────────────────────
// Gold Divider Component
// ────────────────────────────────────────────────────────

function GoldDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#c9a84c]/60 to-transparent" />
      <span className="w-1 h-1 rounded-full bg-[#c9a84c]/60" />
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#c9a84c]/60 to-transparent" />
    </div>
  );
}

// ────────────────────────────────────────────────────────
// Lightbox Component
// ────────────────────────────────────────────────────────

function Lightbox({
  items,
  index,
  onClose,
  onPrev,
  onNext,
  ctaButtonText,
}: {
  items: PortfolioItem[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  ctaButtonText: string;
}) {
  const item = items[index];
  const { openSocialMediaModal } = useUIStore();

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [index, onClose, onPrev, onNext]);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0a0a0a]/98 flex items-center justify-center animate-fadeIn backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Top bar */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-20 text-[#c9a84c]/60 hover:text-[#c9a84c] transition-colors group"
        aria-label="Close"
      >
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <span className="absolute top-6 left-6 text-[#f5efe6]/40 text-[10px] font-bold tracking-[0.25em] uppercase font-sans z-20">
        {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
      </span>

      {/* Prev */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        disabled={index === 0}
        className="absolute left-4 md:left-8 text-[#f5efe6]/30 hover:text-[#c9a84c] disabled:opacity-10 disabled:cursor-not-allowed transition-all z-20 group"
        aria-label="Previous"
      >
        <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Image area */}
      <div className="max-w-[85vw] max-h-[80vh] relative" onClick={(e) => e.stopPropagation()}>
        <div className="relative">
          {/* Glow behind image */}
          <div className="absolute inset-0 blur-[80px] opacity-20 bg-[#c9a84c] rounded-full scale-75" />

          <img
            src={resolveImageUrl(item.image)}
            alt={item.title}
            className="relative max-w-full max-h-[80vh] object-contain shadow-2xl"
          />

          {/* Bottom info overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent pt-20 pb-8 px-8 text-center">
            <p className="text-[#f5efe6] text-sm font-bold tracking-[0.2em] uppercase font-sans">
              {item.title}
            </p>
            <p className="text-[#c9a84c]/60 text-[10px] font-medium tracking-[0.12em] uppercase mt-2 font-sans">
              {item.category} — by {item.artist}
            </p>
            <button
              onClick={(e) => { e.stopPropagation(); openSocialMediaModal(); }}
              className="inline-block mt-6 border border-[#c9a84c]/40 text-[#c9a84c] hover:bg-[#c9a84c] hover:text-[#0a0a0a] text-[10px] font-bold uppercase tracking-[0.2em] py-3 px-10 transition-all duration-500 font-sans"
            >
              {ctaButtonText}
            </button>
          </div>
        </div>
      </div>

      {/* Next */}
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        disabled={index === items.length - 1}
        className="absolute right-4 md:right-8 text-[#f5efe6]/30 hover:text-[#c9a84c] disabled:opacity-10 disabled:cursor-not-allowed transition-all z-20 group"
        aria-label="Next"
      >
        <svg className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}

// ────────────────────────────────────────────────────────
// Animation Variants
// ────────────────────────────────────────────────────────

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' as const } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1, ease: 'easeOut' as const } },
};

// ────────────────────────────────────────────────────────
// Hero Section — Full-screen cinematic (About Us style)
// ────────────────────────────────────────────────────────

function HeroSection({ data }: { data: PortfolioPageData }) {
  return (
    <section className="relative w-full h-screen min-h-[700px] max-h-[1080px] overflow-hidden">
      {/* Background Image — blurred tattoo studio */}
      <div className="absolute inset-0">
        <OptimizedImage
          src={data.heroBackgroundImage || "/hero-bg.webp"}
          alt="Golden Yellow Tattoo Portfolio"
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
            'radial-gradient(ellipse at center, transparent 40%, #000 100%)',
        }}
      />

      {/* Gold accent decorative lines — left */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-3 pl-10 xl:pl-16 pointer-events-none">
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }}
          className="w-[1px] h-20 bg-[#C9A74B]/20 origin-top"
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1, delay: 0.6, ease: 'easeOut' }}
          className="w-[1px] h-32 bg-[#C9A74B]/40 origin-top"
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.2, delay: 0.8, ease: 'easeOut' }}
          className="w-[1px] h-20 bg-[#C9A74B]/20 origin-top"
        />
      </div>

      {/* Gold accent decorative lines — right */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-3 pr-10 xl:pr-16 pointer-events-none">
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }}
          className="w-[1px] h-20 bg-[#C9A74B]/20 origin-top ml-auto"
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1, delay: 0.6, ease: 'easeOut' }}
          className="w-[1px] h-32 bg-[#C9A74B]/40 origin-top ml-auto"
        />
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.2, delay: 0.8, ease: 'easeOut' }}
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
          className={`text-[10px] md:text-xs font-bold tracking-[0.35em] uppercase mb-6 ${data.heroLabelFont}`}
          style={{ color: data.heroLabelColor || "#ba8426" }}
        >
          {data.heroLabel}
        </motion.p>

        {/* Main Title */}
        <motion.h1
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className={`text-[3.5rem] sm:text-[5rem] md:text-[7rem] lg:text-[9rem] xl:text-[11rem] font-normal uppercase leading-none tracking-[0.02em] ${data.heroTitleFont} drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]`}
          style={{ color: data.heroTitleColor || "#F5EFE6" }}
        >
          {data.heroTitle}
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
          className={`mt-6 max-w-xl text-sm md:text-base leading-relaxed ${data.heroDescriptionFont}`}
          style={{ color: data.heroDescriptionColor || "#A89F91" }}
        >
          {data.heroDescription}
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
            Explore
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-[1px] h-10 bg-gradient-to-b from-[#C9A74B]/60 to-transparent"
          />
        </div>
      </motion.div>

      {/* Gradient transition to content */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent via-[#f4efed]/60 to-[#f4efed] pointer-events-none" />
    </section>
  );
}

// ────────────────────────────────────────────────────────
// API Response Type
// ────────────────────────────────────────────────────────

interface ApiPortfolioItem {
  id: string;
  title: string;
  imageUrl: string;
  category: string;
  artistId: string;
  artist: { id: string; name: string };
  categoryId?: string | null;
  portfolioCategory?: { id: string; name: string } | null;
  createdAt: string;
  updatedAt: string;
}

// ────────────────────────────────────────────────────────
// Helper to map API data to UI model
// ────────────────────────────────────────────────────────

function mapToPortfolioItem(api: ApiPortfolioItem): PortfolioItem {
  return {
    id: api.id,
    title: api.title,
    image: api.imageUrl,
    category: api.category,
    artist: api.artist?.name ?? 'Unknown Artist',
  };
}

// ────────────────────────────────────────────────────────
// Main Page Component
// ────────────────────────────────────────────────────────

const ITEMS_PER_PAGE = 9;

// ────────────────────────────────────────────────────────
// Fisher-Yates Shuffle
// ────────────────────────────────────────────────────────
function shuffle<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function PortfolioPageContent() {
  const { openSocialMediaModal } = useUIStore();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [featuredIndex, setFeaturedIndex] = useState(0);

  const featuredRef = useRef<HTMLDivElement>(null);
  const hasOpenedLightboxRef = useRef(false);

  // ── Fetch page data & portfolios via React Query ─────
  const { data: landingData, isLoading: isLandingLoading } = usePublicLandingPageSection("page_portfolio");
  const pageData: PortfolioPageData = (landingData as Record<string, unknown> | undefined)
    ? { ...defaultPageData, ...(landingData as Partial<PortfolioPageData>) }
    : defaultPageData;

  const { data: portfoliosData, isLoading: isPortfoliosLoading } = usePublicPortfolios({ limit: 500 });

  const allItems: PortfolioItem[] = useMemo(() => {
    if (!portfoliosData?.portfolios) return [];
    return (portfoliosData.portfolios as unknown as ApiPortfolioItem[]).map(mapToPortfolioItem);
  }, [portfoliosData]);

  // ── Deteksi query param "selected" dari landing page untuk membuka lightbox ──
  const searchParams = useSearchParams();
  const selectedId = searchParams.get('selected');

  // Reset filter ke "All" saat ada selectedId dari landing page
  useEffect(() => {
    if (!selectedId || allItems.length === 0) return;
    setActiveCategory('All');
    setSearchQuery('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId, allItems]);

  const categories: string[] = useMemo(() => {
    if (!portfoliosData?.portfolios) return [];
    return Array.from(
      new Set(
        (portfoliosData.portfolios as unknown as ApiPortfolioItem[])
          .map((p) => p.category)
          .filter(Boolean)
      )
    );
  }, [portfoliosData]);

  // ── Shuffle: gunakan useMemo agar hasil acak tersedia langsung saat render ──
  const shuffledAll = useMemo(() => shuffle(allItems), [allItems]);

  // Featured items — first 5 items dari data original
  const featuredItems = useMemo(() => {
    return allItems.slice(0, 5);
  }, [allItems]);

  // Filter by category + search
  // Saat kategori "All" dan tidak ada search, gunakan data yang di-shuffle
  // agar item dari berbagai kategori tercampur secara acak.
  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    // Jika "All" tanpa search → gunakan shuffled
    const source =
      activeCategory === 'All' && !q
        ? shuffledAll
        : allItems;

    return source.filter((item) => {
      const matchCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.artist.toLowerCase().includes(q);
      return matchCategory && matchSearch;
    });
  }, [allItems, activeCategory, searchQuery]);

  // Buka lightbox setelah filtered ter-update dengan filter yang sudah di-reset
  useEffect(() => {
    if (!selectedId || filtered.length === 0 || hasOpenedLightboxRef.current) return;
    const idx = filtered.findIndex((item) => item.id === selectedId);
    if (idx !== -1) {
      hasOpenedLightboxRef.current = true;
      // Hapus query param "selected" dari URL agar tidak di-trigger ulang
      const url = new URL(window.location.href);
      url.searchParams.delete('selected');
      window.history.replaceState({}, '', url.toString());
      setLightboxIndex(idx);
    }
  }, [selectedId, filtered]);

  // Pagination
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setSearchQuery('');
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setCurrentPage(1);
  };

  const handleImageLoad = (id: string) => {
    setLoadedImages((prev) => new Set(prev).add(id));
  };

  // Lightbox
  const openLightbox = (globalIndex: number) => setLightboxIndex(globalIndex);
  const closeLightbox = () => setLightboxIndex(null);

  const prevImage = useCallback(() => {
    if (lightboxIndex !== null && lightboxIndex > 0) setLightboxIndex(lightboxIndex - 1);
  }, [lightboxIndex]);

  const nextImage = useCallback(() => {
    if (lightboxIndex !== null && lightboxIndex < filtered.length - 1)
      setLightboxIndex(lightboxIndex + 1);
  }, [lightboxIndex, filtered.length]);

  // Carousel auto-play
  useEffect(() => {
    if (featuredItems.length <= 1) return;
    const timer = setInterval(() => {
      setFeaturedIndex((prev) => (prev + 1) % featuredItems.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [featuredItems.length]);

  const goToFeatured = (idx: number) => setFeaturedIndex(idx);
  const prevFeatured = () =>
    setFeaturedIndex((prev) => (prev === 0 ? featuredItems.length - 1 : prev - 1));
  const nextFeatured = () =>
    setFeaturedIndex((prev) => (prev + 1) % featuredItems.length);

  // Keyboard nav for lightbox
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, prevImage, nextImage]);

  // ── Loading State ──────────────────────────────────────
  if (isLandingLoading || isPortfoliosLoading) {
    return <PortfolioPageSkeleton />;
  }

  // ── Empty State ────────────────────────────────────────
  if (allItems.length === 0) {
    return (
      <main className="relative min-h-screen bg-[#f4efed] text-[#1a1512]">
        <HeroSection data={pageData} />
        <div className="flex items-center justify-center py-40">
          <div className="text-center">
            <p className="text-6xl font-serif font-bold text-[#1a1512]/10 mb-6">!</p>
            <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#1a1512]/30 font-sans">
              Belum ada karya portfolio. Silakan periksa kembali nanti.
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen bg-[#f4efed] text-[#1a1512]">
      <HeroSection data={pageData} />

      {/* ────────────────────────────────────────
          FEATURED MASTERPIECE SECTION
          ──────────────────────────────────────── */}
      {featuredItems.length > 0 && (
        <section className="py-6 md:py-8 relative bg-white">
          <div className="container mx-auto px-5 lg:px-12 relative z-10 max-w-7xl">
            {/* Section header — ultra compact */}
            <div className="text-center mb-6 md:mb-8">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-[8px] md:text-[9px] font-bold tracking-[0.25em] uppercase text-[#c9a84c] font-sans mb-2"
              >
                {pageData.featuredLabel}
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className={`text-[1.4rem] md:text-[1.8rem] lg:text-[2.2rem] font-bold ${pageData.featuredTitleFont} leading-[0.95] tracking-tight`}
                style={{ color: pageData.featuredTitleColor || "#1a1512" }}
              >
                {pageData.featuredTitle}
              </motion.h2>
              <GoldDivider className="mt-3 max-w-[100px] mx-auto" />
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className={`text-[10px] md:text-[11px] italic mt-3 max-w-md mx-auto leading-relaxed ${pageData.featuredDescriptionFont}`}
                style={{ color: `${pageData.featuredDescriptionColor || "#1a1512"}25` }}
              >
                {pageData.featuredDescription}
              </motion.p>
            </div>

            {/* Featured pieces carousel — ultra compact */}
            <div className="relative max-w-3xl mx-auto" ref={featuredRef}>
              <div className="overflow-hidden">
                <motion.div
                  className="flex"
                  animate={{ x: `-${featuredIndex * 100}%` }}
                  transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  {featuredItems.map((item) => (
                    <div key={item.id} className="w-full flex-shrink-0 px-2 md:px-4">
                      <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 items-center">
                        {/* Image card */}
                        <div
                          className="relative w-full lg:w-[45%] aspect-[4/5] max-h-[340px] overflow-hidden bg-[#1a1512] shadow-lg shadow-[#0a0a0a]/15 cursor-pointer group"
                          onClick={() => {
                            const idx = filtered.findIndex((f) => f.id === item.id);
                            openLightbox(idx);
                          }}
                        >
                            <OptimizedImage
                            src={resolveImageUrl(item.image)}
                            alt={item.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 45vw"
                            className="object-cover transition-all duration-600 ease-out group-hover:scale-105"
                            placeholderColor="#1a1512"
                            priority={featuredIndex < 2}
                          />

                          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400 flex items-end p-4">
                            <span className="text-[#f5efe6] text-[8px] font-bold tracking-[0.2em] uppercase font-sans translate-y-3 group-hover:translate-y-0 transition-transform duration-400">
                              View Full Size
                            </span>
                          </div>

                          <span className="absolute top-3 left-3 text-[6px] font-bold tracking-[0.15em] uppercase bg-[#c9a84c]/90 text-[#0a0a0a] px-2 py-0.5 font-sans">
                            {item.category}
                          </span>
                        </div>

                        {/* Info panel — ultra compact */}
                        <div className="w-full lg:w-[55%] text-center lg:text-left">
                          <span className="text-[7px] font-bold tracking-[0.2em] uppercase text-[#c9a84c]/50 font-sans">
                            Featured Masterpiece
                          </span>
                          <h3 className="text-[1.2rem] md:text-[1.5rem] lg:text-[1.8rem] font-serif font-bold text-[#1a1512] leading-[1.08] mt-1.5 mb-2">
                            {item.title}
                          </h3>
                          <p className="text-[10px] md:text-[11px] font-serif italic text-[#1a1512]/35 mb-4">
                            by <span className="font-bold not-italic text-[#1a1512]/60">{item.artist}</span>
                            <span className="mx-1 text-[#1a1512]/10">•</span>
                            <span>{item.category}</span>
                          </p>
                          <div className="flex items-center gap-2.5 justify-center lg:justify-start">
                            <button
                              onClick={() => {
                                const idx = filtered.findIndex((f) => f.id === item.id);
                                openLightbox(idx);
                              }}
                              className="text-[8px] font-bold tracking-[0.15em] uppercase text-[#1a1512]/45 hover:text-[#c9a84c] transition-colors duration-300 font-sans inline-flex items-center gap-1"
                            >
                              View Details
                              <svg className="w-2 h-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                              </svg>
                            </button>
                            <span className="text-[#1a1512]/8">|</span>
                            <a
                              href="/booking"
                              className="text-[8px] font-bold tracking-[0.15em] uppercase text-[#c9a84c] hover:text-[#d4af37] transition-colors duration-300 font-sans"
                            >
                              Book Artist
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Navigation arrows */}
              <button
                onClick={prevFeatured}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-4 w-6 h-6 md:w-7 md:h-7 flex items-center justify-center bg-white/85 backdrop-blur-sm border border-[#c9a84c]/15 text-[#1a1512]/40 hover:text-[#c9a84c] hover:border-[#c9a84c]/50 transition-all duration-300 shadow-md z-10"
                aria-label="Previous masterpiece"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={nextFeatured}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-4 w-6 h-6 md:w-7 md:h-7 flex items-center justify-center bg-white/85 backdrop-blur-sm border border-[#c9a84c]/15 text-[#1a1512]/40 hover:text-[#c9a84c] hover:border-[#c9a84c]/50 transition-all duration-300 shadow-md z-10"
                aria-label="Next masterpiece"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* Dot indicators */}
              <div className="flex items-center justify-center gap-2 mt-4">
                {featuredItems.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goToFeatured(i)}
                    className={`transition-all duration-400 ${
                      i === featuredIndex
                        ? 'w-4 h-[1.5px] bg-[#c9a84c]'
                        : 'w-2 h-[1.5px] bg-[#1a1512]/12 hover:bg-[#1a1512]/25'
                    }`}
                    aria-label={`Go to masterpiece ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Gold ornate divider — ultra compact */}
      <div className="container mx-auto px-5 lg:px-12">
        <GoldDivider className="my-4 md:my-6" />
      </div>

      {/* ────────────────────────────────────────
          SEARCH + FILTER TABS
          ──────────────────────────────────────── */}
      <section className="relative z-10 bg-[#faf8f5]/95 border-b border-[#c9a84c]/10">
        <div className="container mx-auto px-5 lg:px-12 py-5">
          {/* Top row: search bar + results count */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-4">
            {/* Search input */}
            <div className="relative flex-1 max-w-md">
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#c9a84c]/50"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search by title, category, or artist..."
                className="w-full pl-11 pr-10 py-3 bg-[#1a1512]/4 border border-[#c9a84c]/15 rounded-none text-xs font-sans text-[#1a1512] placeholder-[#1a1512]/30 outline-none transition-all duration-300 focus:border-[#c9a84c]/50 focus:bg-white/80"
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1a1512]/30 hover:text-[#1a1512]/70 transition-colors"
                  aria-label="Clear search"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>

            {/* Results count */}
            <p className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#1a1512]/30 font-sans whitespace-nowrap">
              {filtered.length} work{filtered.length !== 1 ? 's' : ''} found
              {activeCategory !== 'All' && ` in ${activeCategory}`}
              {searchQuery && ` matching "${searchQuery}"`}
            </p>
          </div>

          {/* Bottom row: category filter tabs */}
          <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar -mx-1 px-1">
            <button
              onClick={() => handleCategoryChange('All')}
              className={`whitespace-nowrap text-[10px] md:text-[11px] font-bold tracking-[0.15em] uppercase px-5 py-2.5 transition-all duration-500 font-sans border ${
                activeCategory === 'All'
                  ? 'border-[#c9a84c] bg-[#c9a84c]/10 text-[#1a1512]'
                  : 'border-transparent text-[#1a1512]/40 hover:text-[#1a1512] hover:bg-[#1a1512]/5'
              }`}
            >
              <span className="flex items-center gap-2">
                All
                <span className="text-[9px] opacity-60">({allItems.length})</span>
              </span>
            </button>
            {categories.map((cat) => {
              const count = allItems.filter((i) => i.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`whitespace-nowrap text-[10px] md:text-[11px] font-bold tracking-[0.15em] uppercase px-5 py-2.5 transition-all duration-500 font-sans border ${
                    activeCategory === cat
                      ? 'border-[#c9a84c] bg-[#c9a84c]/10 text-[#1a1512]'
                      : 'border-transparent text-[#1a1512]/40 hover:text-[#1a1512] hover:bg-[#1a1512]/5'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {cat}
                    <span className="text-[9px] opacity-60">({count})</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────
          MASONRY GALLERY
          ──────────────────────────────────────── */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-5 lg:px-12">
          {paginated.length === 0 ? (
            <div className="text-center py-28">
              <p className="text-6xl font-serif font-bold text-[#1a1512]/10 mb-6">—</p>
              <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#1a1512]/30 font-sans">
                No works match your search criteria
              </p>
            </div>
          ) : (
            <>
              {/* Masonry-inspired grid — alternating heights */}
              <div className="columns-2 md:columns-3 lg:columns-4 gap-4 md:gap-5 space-y-4 md:space-y-5">
                {paginated.map((item, i) => {
                  // Vary aspect ratios for masonry feel
                  const aspectClasses = [
                    'aspect-[4/5]',
                    'aspect-[3/4]',
                    'aspect-[4/5]',
                    'aspect-[1/1]',
                    'aspect-[3/4]',
                    'aspect-[4/5]',
                    'aspect-[4/5]',
                    'aspect-[3/4]',
                    'aspect-[1/1]',
                  ];
                  const aspect = aspectClasses[i % aspectClasses.length];

                  return (
                    <div
                      key={item.id}
                      className="group cursor-pointer break-inside-avoid"
                      onClick={() => {
                        const idx = filtered.findIndex((f) => f.id === item.id);
                        openLightbox(idx);
                      }}
                    >
                      <div className={`relative ${aspect} bg-[#1a1512] overflow-hidden shadow-md hover:shadow-2xl hover:shadow-[#c9a84c]/10 transition-all duration-500`}>
                        {!loadedImages.has(item.id) && (
                          <div className="absolute inset-0 bg-[#1a1512] animate-pulse" />
                        )}

                        <OptimizedImage
                          src={resolveImageUrl(item.image)}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                          className={`object-cover transition-all duration-700 ease-out ${
                            loadedImages.has(item.id) ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                          } group-hover:scale-105`}
                          placeholderColor="#1a1512"
                          onLoad={() => handleImageLoad(item.id)}
                        />

                        {/* Hover overlay — elegant dark gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-[#0a0a0a]/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-5">
                          <p className="text-[#f5efe6] text-[11px] font-bold tracking-[0.15em] uppercase font-sans translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                            {item.title}
                          </p>
                          <p className="text-[#c9a84c]/70 text-[9px] font-medium tracking-[0.1em] uppercase mt-1.5 font-sans translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                            by {item.artist}
                          </p>
                          <span className="text-[#c9a84c] text-[8px] font-bold tracking-[0.2em] uppercase mt-3 font-sans translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-150 inline-flex items-center gap-1">
                            View Details
                            <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                          </span>
                        </div>

                        {/* Category tag */}
                        <span className="absolute top-2.5 left-2.5 text-[7px] font-bold tracking-[0.15em] uppercase bg-[#0a0a0a]/70 backdrop-blur-sm text-[#f5efe6]/80 px-2.5 py-1 font-sans">
                          {item.category}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* ────────────────────────────────────────
                  PAGINATION
                  ──────────────────────────────────────── */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-16 md:mt-20">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="w-10 h-10 flex items-center justify-center text-[#1a1512]/30 hover:text-[#1a1512] disabled:opacity-15 disabled:cursor-not-allowed transition-colors"
                    aria-label="Previous page"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-10 h-10 text-[11px] font-bold font-sans transition-all duration-500 border ${
                        currentPage === page
                          ? 'border-[#c9a84c] bg-[#c9a84c]/10 text-[#1a1512]'
                          : 'border-transparent text-[#1a1512]/30 hover:text-[#1a1512] hover:bg-[#1a1512]/5'
                      }`}
                    >
                      {String(page).padStart(2, '0')}
                    </button>
                  ))}

                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="w-10 h-10 flex items-center justify-center text-[#1a1512]/30 hover:text-[#1a1512] disabled:opacity-15 disabled:cursor-not-allowed transition-colors"
                    aria-label="Next page"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* ────────────────────────────────────────
          GOLD ORNATE DIVIDER
          ──────────────────────────────────────── */}
      <div className="container mx-auto px-5 lg:px-12">
        <div className="flex items-center gap-6">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#c9a84c]/30 to-transparent" />
          <span className="text-[#c9a84c]/30 text-lg">✦</span>
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#c9a84c]/30 to-transparent" />
        </div>
      </div>

      {/* ────────────────────────────────────────
          CTA SECTION
          ──────────────────────────────────────── */}
      <section className="py-20 md:py-28 relative">
        {/* Background glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[300px] bg-[#c9a84c]/[0.03] blur-[120px] rounded-full" />
        </div>

        <div className="container mx-auto px-5 lg:px-12 relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-[10px] md:text-[11px] font-bold tracking-[0.3em] uppercase text-[#c9a84c]/80 font-sans mb-6">
              {pageData.ctaLabel}
            </p>
            <h2
              className={`text-[2rem] md:text-[3.5rem] lg:text-[4.5rem] font-bold ${pageData.ctaTitleFont} leading-[1.05] tracking-tight`}
              style={{ color: pageData.ctaTitleColor || "#1a1512" }}
            >
              {pageData.ctaTitle}
              <br />
              <span className="italic font-normal" style={{ color: pageData.ctaItalicTextColor || "#c9a84c" }}>{pageData.ctaItalicText}</span>
            </h2>
            <GoldDivider className="mt-8 max-w-[180px] mx-auto" />
            <p
              className={`text-sm md:text-base italic mt-8 max-w-lg mx-auto leading-relaxed ${pageData.ctaDescriptionFont}`}
              style={{ color: `${pageData.ctaDescriptionColor || "#1a1512"}40` }}
            >
              {pageData.ctaDescription}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
              <button
                onClick={openSocialMediaModal}
                className="group relative inline-flex items-center gap-3 bg-[#c9a84c] text-[#0a0a0a] text-[11px] md:text-xs font-bold tracking-[0.2em] uppercase py-4 px-10 font-sans overflow-hidden transition-all duration-500 hover:bg-[#d4af37] cursor-pointer"
              >
                <span className="relative z-10">{pageData.ctaPrimaryButtonText}</span>
                <svg
                  className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform duration-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <a
                href={pageData.ctaSecondaryButtonLink || "/contact"}
                className="group inline-flex items-center gap-2 border border-[#1a1512]/15 text-[#1a1512]/60 hover:text-[#1a1512] hover:border-[#1a1512]/40 text-[11px] md:text-xs font-bold tracking-[0.2em] uppercase py-4 px-10 font-sans transition-all duration-500"
              >
                {pageData.ctaSecondaryButtonText}
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────
          LIGHTBOX
          ──────────────────────────────────────── */}
      {lightboxIndex !== null && (
        <Lightbox
          items={filtered}
          index={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
          ctaButtonText={pageData.ctaPrimaryButtonText}
        />
      )}
    </main>
  );
}

// ────────────────────────────────────────────────────────
// Wrapper dengan Suspense boundary (wajib untuk useSearchParams)
// ────────────────────────────────────────────────────────
export default function PortfolioPage() {
  return (
    <Suspense fallback={<PortfolioPageSkeleton />}>
      <PortfolioPageContent />
    </Suspense>
  );
}