'use client';

import React, { useState, useRef, useEffect, useMemo } from 'react';
import OptimizedImage from '@/components/ui/OptimizedImage';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { usePublicLandingPageSection, usePublicPortfolios, usePublicPortfolioCategories } from '@/hooks/usePublicQueries';
import { resolveImageUrl } from '@/lib/media-utils';
import type { PortfolioItem } from '@/lib/api-client';

// ─── Type: Portfolio item dengan flag default ──────────
interface DefaultPortfolioItem extends PortfolioItem {
  _isDefault: true;
}

function isDefaultItem(item: PortfolioItem): item is DefaultPortfolioItem {
  return '_isDefault' in item && (item as DefaultPortfolioItem)._isDefault === true;
}

/**
 * Default portfolio items — image statis dari public/default-porto/
 * Dirender langsung tanpa menunggu API response.
 * Begitu API mengembalikan data, item-item ini otomatis tergantikan.
 */
const DEFAULT_IMAGES = Array.from({ length: 8 }, (_, i) => i + 1);

const defaultItems: DefaultPortfolioItem[] = DEFAULT_IMAGES.map((n) => ({
  id: `default-${n}`,
  title: `Tattoo ${n}`,
  imageUrl: `/default-porto/tato${n}.webp`,
  category: 'Portfolio',
  _isDefault: true, // flag agar tidak perlu resolveImageUrl via proxy
} as DefaultPortfolioItem));

const defaults = {
  title: 'OUR WORK',
  titleColor: '#ba8426',
  titleFont: 'font-serif',
  description: '',
  descriptionColor: '#666666',
  descriptionFont: 'font-sans',
  primaryButtonText: 'VIEW FULL PORTFOLIO',
  primaryButtonLink: '/portfolio',
};

/** Fisher-Yates shuffle — mengacak urutan array (immutable) */
function shuffleArray<T>(arr: T[]): T[] {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/** Image item — komponen kecil untuk rendering satu card portfolio */
function PortfolioImageCard({
  item,
  idx,
  isDesktop,
  onSelect,
}: {
  item: PortfolioItem;
  idx: number;
  isDesktop: boolean;
  onSelect?: (id: string) => void;
}) {
  // Default image: path langsung dari public/, tidak perlu proxy resolveImageUrl
  // Default items tidak memiliki id yang valid untuk navigasi, jadi abaikan klik
  const isDefault = isDefaultItem(item);
  const imageSrc = isDefault ? item.imageUrl : resolveImageUrl(item.imageUrl);

  // Container aspect ratio
  const containerClass = isDesktop
    ? 'aspect-[3/4]'
    : 'aspect-[2/7]';

  // 4 gambar pertama di-desktop & 6 gambar pertama di-mobile pakai priority (above the fold)
  const isPriority = isDesktop ? idx < 4 : idx < 6;

  const handleClick = () => {
    if (!isDefault && onSelect) {
      onSelect(item.id);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: idx * 0.08, ease: 'easeOut' }}
      onClick={handleClick}
      className={`relative group overflow-hidden rounded-xl ${containerClass} ${!isDefault ? 'cursor-pointer' : ''} bg-[#f4efed]`}
    >
      {/* Optimized Image — placeholderColor sebagai backdrop sebelum gambar dimuat */}
      <OptimizedImage
        src={imageSrc}
        alt={item.title || 'Portfolio'}
        fill
        sizes={isDesktop ? '20vw' : '16.6vw'}
        className="object-cover transition-transform duration-700 md:group-hover:scale-110 active:scale-[0.97]"
        placeholderColor="#f4efed"
        priority={isPriority}
      />

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f0b0a]/90 via-[#0f0b0a]/30 to-transparent opacity-0 md:group-hover:opacity-100 transition-all duration-500 z-10" />

      {/* Gold accent border on hover */}
      <div className="absolute inset-2 md:inset-3 border border-[#C9A74B]/0 md:group-hover:border-[#C9A74B]/30 transition-all duration-500 z-10" />

      {/* Info */}
      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 md:translate-y-4 md:group-hover:translate-y-0 md:group-hover:opacity-100 opacity-0 md:opacity-0 transition-all duration-500 z-20">
        <p className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#C9A74B] mb-1">
          {item.portfolioCategory?.name ?? item.category ?? '—'}
        </p>
        <h3 className="text-sm font-serif font-bold text-[#F5EFE6]">
          {item.title}
        </h3>
      </div>
    </motion.div>
  );
}

export default function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [triggerFetch, setTriggerFetch] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const router = useRouter();

  // Data site setting untuk judul & deskripsi section
  const { data: landingData } = usePublicLandingPageSection('landing_portfolio');
  const sectionData = { ...defaults, ...(landingData as Partial<typeof defaults>) };

  // ── IntersectionObserver: trigger fetch saat section masuk viewport ──
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    // Jika sudah pernah fetch, tidak perlu observer lagi
    if (triggerFetch) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggerFetch(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }, // preload 200px sebelum masuk viewport
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [triggerFetch]);

  // Ambil data portfolio dari API — hanya setelah scroll/filter
  const { data: portfolioRes } = usePublicPortfolios(
    {
      limit: 50,
      ...(selectedCategory !== 'All' ? { categoryId: selectedCategory } : {}),
    },
    { enabled: triggerFetch },
  );
  const rawItems = portfolioRes?.portfolios ?? defaultItems;

  // Acak urutan portfolio hanya saat kategori "All" — default items tidak diacak
  const portfolioItems = useMemo(() => {
    if (selectedCategory === 'All' && rawItems.length > 0 && !isDefaultItem(rawItems[0])) {
      return shuffleArray(rawItems);
    }
    return rawItems;
  }, [rawItems, selectedCategory]);

  // Ambil kategori portfolio dari API — hanya setelah scroll/filter
  const { data: portfolioCategories } = usePublicPortfolioCategories({ enabled: triggerFetch });
  const categories: { id: string; name: string }[] = portfolioCategories ?? [];

  // Kategori 1 baris + MORE dropdown
  const MAX_VISIBLE = 4; // termasuk ALL
  const allCategories = ['All', ...categories.map((c) => c.id)];
  const visibleCategories = allCategories.slice(0, MAX_VISIBLE);
  const moreCategories = allCategories.slice(MAX_VISIBLE);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  // Tutup dropdown saat klik luar
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getCategoryLabel = (id: string) => {
    if (id === 'All') return 'ALL';
    const cat = categories.find((c) => c.id === id);
    return cat?.name?.toUpperCase() ?? id.toUpperCase();
  };

  // Navigasi ke halaman /portfolio dengan query param selected
  const handleImageSelect = (id: string) => {
    router.push(`/portfolio?selected=${id}`);
  };

  return (
    <section ref={sectionRef} className="py-20 md:py-28 bg-[#f4efed] relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2
            className={`text-2xl md:text-3xl font-bold tracking-widest mb-2 uppercase ${sectionData.titleFont}`}
            style={{ color: sectionData.titleColor }}
          >
            {sectionData.title}
          </h2>
          {sectionData.description && (
            <p
              className={`max-w-2xl mx-auto text-xs md:text-sm leading-relaxed mb-6 ${sectionData.descriptionFont}`}
              style={{ color: sectionData.descriptionColor }}
            >
              {sectionData.description}
            </p>
          )}

          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-10 items-center">
            {visibleCategories.map((catId) => (
              <button
                key={catId}
                onClick={() => {
                  setSelectedCategory(catId);
                  if (!triggerFetch) setTriggerFetch(true);
                  setMoreOpen(false);
                }}
                className={`px-6 py-2.5 text-xs md:text-sm font-bold tracking-wider rounded-full border transition-colors ${
                  selectedCategory === catId
                    ? 'bg-[#ba8426] text-white border-[#ba8426]'
                    : 'bg-transparent text-foreground border-black/10 hover:border-black/30'
                }`}
              >
                {getCategoryLabel(catId)}
              </button>
            ))}
            {moreCategories.length > 0 && (
              <div ref={moreRef} className="relative">
                <button
                  onClick={() => {
                    setMoreOpen(!moreOpen);
                    if (!triggerFetch) setTriggerFetch(true);
                  }}
                  className={`px-6 py-2.5 text-xs md:text-sm font-bold tracking-wider rounded-full border transition-colors flex items-center gap-1.5 ${
                    moreCategories.includes(selectedCategory)
                      ? 'bg-[#ba8426] text-white border-[#ba8426]'
                      : 'bg-transparent text-foreground border-black/10 hover:border-black/30'
                  }`}
                >
                  MORE
                  <span className={`text-[10px] transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}>
                    ▼
                  </span>
                </button>
                {moreOpen && (
                  <div className="absolute top-full mt-2 right-0 bg-white border border-gray-200 rounded-xl shadow-lg py-2 z-20 min-w-[160px]">
                    {moreCategories.map((catId) => (
                      <button
                        key={catId}
                        onClick={() => {
                          setSelectedCategory(catId);
                          if (!triggerFetch) setTriggerFetch(true);
                          setMoreOpen(false);
                        }}
                        className={`block w-full text-left px-5 py-2.5 text-xs md:text-sm font-bold tracking-wider transition-colors ${
                          selectedCategory === catId
                            ? 'bg-[#ba8426]/10 text-[#ba8426]'
                            : 'text-foreground hover:bg-gray-100'
                        }`}
                      >
                        {getCategoryLabel(catId)}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Portfolio Grid dengan animasi fade-in saat filter berubah */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
          >
            {/* Desktop: Grid 5 columns */}
            <div className="hidden lg:grid grid-cols-5 gap-3 md:gap-4 max-w-6xl mx-auto">
              {portfolioItems.slice(0, 5).map((item, idx) => (
                <PortfolioImageCard key={item.id} item={item} idx={idx} isDesktop={true} onSelect={handleImageSelect} />
              ))}
            </div>

            {/* Mobile: Snap-scroll pages, 6 items per page */}
            <div className="flex overflow-x-auto snap-x snap-mandatory lg:hidden pb-4 hide-scrollbar">
              {portfolioItems
                .reduce<PortfolioItem[][]>((acc, item, i) => {
                  const page = Math.floor(i / 6);
                  if (!acc[page]) acc[page] = [];
                  acc[page].push(item);
                  return acc;
                }, [])
                .map((page, pageIdx) => (
                    <div key={pageIdx} className="snap-center shrink-0 w-screen px-4">
                      <div className="grid grid-cols-6 gap-2 mx-auto">
                        {page.map((item, itemIdx) => (
                          <PortfolioImageCard key={item.id} item={item} idx={pageIdx * 6 + itemIdx} isDesktop={false} onSelect={handleImageSelect} />
                        ))}
                      {Array.from({ length: 6 - page.length }).map((_, i) => (
                        <div key={`empty-${i}`} />
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* View Full Portfolio Button */}
        <div className="text-center mt-12">
          <Link
            href={sectionData.primaryButtonLink}
            className="inline-flex items-center justify-center gap-3 px-8 py-3.5 text-xs md:text-sm font-bold tracking-[0.1em] uppercase text-foreground bg-transparent border border-black/10 hover:border-black/30 rounded-full transition-colors group min-w-[240px]"
          >
            {sectionData.primaryButtonText}
            <span className="text-lg leading-none group-hover:translate-x-1 transition-transform duration-300">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}