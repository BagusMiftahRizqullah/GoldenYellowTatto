"use client";

import React, { useState, useCallback, useRef, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Eye, X, ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import OptimizedImage from "@/components/ui/OptimizedImage";
import { getBaseUrl } from "@/lib/getBaseUrl";
import { useUIStore } from "@/stores/uiStore";
import SocialMediaModal from "@/components/ui/SocialMediaModal";

// ─── Types ────────────────────────────────────────────
export interface PortfolioCategory {
  id: string;
  name: string;
  slug: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description?: string;
  imageUrl: string;
  artist?: {
    id: string;
    name: string;
  } | null;
  portfolioCategory?: PortfolioCategory | null;
  createdAt: string;
}

export interface PortfolioResponse {
  items: PortfolioItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  categories: PortfolioCategory[];
}

export interface PageSettings {
  title: string;
  titleColor: string;
  titleFont: string;
  description: string;
  descriptionColor: string;
  descriptionFont: string;
}

// ─── Constants ────────────────────────────────────────
const ITEMS_PER_PAGE = 12;

export const portfolioPageDefaults: PageSettings = {
  title: "PORTFOLIO",
  titleColor: "#ffffff",
  titleFont: "font-serif",
  description: "Explore our finest works. Every tattoo is created with dedication, precision, and artistic touch from experienced artists.",
  descriptionColor: "#ffffff",
  descriptionFont: "font-sans",
};

// ─── Fetch functions ──────────────────────────────────
async function fetchPortfolios(
  page: number,
  categorySlug: string | undefined,
  seed: string,
): Promise<PortfolioResponse> {
  const params = new URLSearchParams();
  params.set("page", String(page));
  params.set("limit", String(ITEMS_PER_PAGE));
  if (categorySlug) {
    params.set("categorySlug", categorySlug);
  } else {
    params.set("seed", seed);
  }

  const res = await fetch(
    `${getBaseUrl()}/api/portfolios?${params.toString()}`,
  );

  if (!res.ok) {
    throw new Error("Failed to fetch portfolio data");
  }

  const json = await res.json();
  if (!json.success) {
    throw new Error(json.error || "Failed to fetch portfolio data");
  }

  return json.data;
}

async function fetchPageSettings(): Promise<PageSettings> {
  const res = await fetch(`${getBaseUrl()}/api/landing-page/page_portfolio`);

  if (!res.ok) {
    return portfolioPageDefaults;
  }

  const json = await res.json();
  if (!json.success || !json.data) {
    return portfolioPageDefaults;
  }

  return { ...portfolioPageDefaults, ...json.data };
}

// ─── Lightbox Component ───────────────────────────────
function Lightbox({
  item,
  onClose,
  onBook,
}: {
  item: PortfolioItem;
  onClose: () => void;
  onBook: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 rounded-full bg-white/10 p-3 text-white backdrop-blur-sm transition-colors hover:bg-white/20 md:top-6 md:right-6"
        aria-label="Close lightbox"
      >
        <X className="h-6 w-6" />
      </button>

      {/* Content */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative flex max-h-[90vh] max-w-[90vw] flex-col items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image */}
        <div className="relative flex-shrink-0 overflow-hidden rounded-lg">
          <OptimizedImage
            src={item.imageUrl}
            alt={item.title}
            width={1200}
            height={900}
            className="max-h-[75vh] w-auto max-w-[85vw] object-contain md:max-h-[80vh] md:max-w-[70vw]"
            objectFit="contain"
            quality={95}
            responsiveWidths={[640, 960, 1280, 1600]}
          />
        </div>

        {/* Info */}
        <div className="text-center text-white">
          <h3 className="font-serif text-lg font-semibold md:text-xl">
            {item.title}
          </h3>
          {item.artist && (
            <p className="mt-1 text-sm text-white/70">
              by {item.artist.name}
            </p>
          )}
          {item.portfolioCategory && (
            <span className="mt-2 inline-block rounded-full border border-white/30 px-3 py-1 text-xs text-white/80">
              {item.portfolioCategory.name}
            </span>
          )}

          {/* Booking Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onBook();
            }}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#c4a265] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#b08e4e] hover:shadow-lg hover:shadow-[#c4a265]/25 active:scale-95"
          >
            <Calendar className="h-4 w-4" />
            Booking Your Tattoo
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Pagination Component ─────────────────────────────
function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  const [goToInput, setGoToInput] = useState("");

  if (totalPages <= 1) return null;

  // Build visible page array
  const pages: (number | "ellipsis")[] = [];
  const maxVisible = 5;

  if (totalPages <= maxVisible + 2) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (currentPage > 3) pages.push("ellipsis");

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    for (let i = start; i <= end; i++) pages.push(i);

    if (currentPage < totalPages - 2) pages.push("ellipsis");
    pages.push(totalPages);
  }

  const handleGoToPage = () => {
    const page = parseInt(goToInput, 10);
    if (isNaN(page) || page < 1 || page > totalPages) return;
    onPageChange(page);
    setGoToInput("");
  };

  return (
    <div className="mt-12 flex flex-col items-center gap-4">
      {/* Page info */}
      <p className="text-sm text-[#8a7e78]">
        Page{" "}
        <span className="font-medium text-[#1a1512]">{currentPage}</span>{" "}
        of{" "}
        <span className="font-medium text-[#1a1512]">
          {totalPages.toLocaleString("id-ID")}
        </span>
      </p>

      <nav
        className="flex flex-wrap items-center justify-center gap-1"
        aria-label="Pagination"
      >
        {/* First button */}
        <button
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="inline-flex h-10 items-center justify-center rounded-lg border border-[#d5cfc9] px-2 text-xs font-medium text-[#5c514f] transition-colors hover:border-[#c4a265] hover:text-[#c4a265] disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="First page"
        >
          First
        </button>

        {/* Previous button */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#d5cfc9] text-[#5c514f] transition-colors hover:border-[#c4a265] hover:text-[#c4a265] disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Previous page"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        {/* Page numbers */}
        {pages.map((page, idx) =>
          page === "ellipsis" ? (
            <span
              key={`ellipsis-${idx}`}
              className="inline-flex h-10 w-10 items-center justify-center text-sm text-[#8a7e78]"
            >
              ...
            </span>
          ) : (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium transition-all ${
                page === currentPage
                  ? "bg-[#c4a265] text-white shadow-md"
                  : "border border-[#d5cfc9] text-[#5c514f] hover:border-[#c4a265] hover:text-[#c4a265]"
              }`}
              aria-label={`Page ${page}`}
              aria-current={page === currentPage ? "page" : undefined}
            >
              {page.toLocaleString("id-ID")}
            </button>
          )
        )}

        {/* Next button */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#d5cfc9] text-[#5c514f] transition-colors hover:border-[#c4a265] hover:text-[#c4a265] disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Next page"
        >
          <ArrowRight className="h-4 w-4" />
        </button>

        {/* Last button */}
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="inline-flex h-10 items-center justify-center rounded-lg border border-[#d5cfc9] px-2 text-xs font-medium text-[#5c514f] transition-colors hover:border-[#c4a265] hover:text-[#c4a265] disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Last page"
        >
          Last ({totalPages.toLocaleString("id-ID")})
        </button>
      </nav>

      {/* Go to page — only shown if totalPages > 10 */}
      {totalPages > 10 && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleGoToPage();
          }}
          className="flex items-center gap-2"
        >
          <label
            htmlFor="go-to-page"
            className="text-xs text-[#8a7e78] whitespace-nowrap"
          >
            Jump to
          </label>
          <input
            id="go-to-page"
            type="number"
            min={1}
            max={totalPages}
            value={goToInput}
            onChange={(e) => setGoToInput(e.target.value)}
            placeholder="Page no."
            className="h-9 w-32 rounded-lg border border-[#d5cfc9] bg-white px-3 text-sm text-[#1a1512] placeholder-[#b8b0aa] focus:border-[#c4a265] focus:outline-none focus:ring-1 focus:ring-[#c4a265]"
          />
          <button
            type="submit"
            className="inline-flex h-9 items-center justify-center rounded-lg bg-[#c4a265] px-3 text-xs font-medium text-white transition-colors hover:bg-[#b08e4e]"
          >
            Go
          </button>
        </form>
      )}
    </div>
  );
}

// ─── Skeleton Card ────────────────────────────────────
function PortfolioCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-sm">
      <div className="aspect-[4/3] animate-pulse bg-[#d5cfc9]" />
      <div className="p-4">
        <div className="mb-2 h-4 w-3/4 animate-pulse rounded bg-[#d5cfc9]" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-[#d5cfc9]" />
      </div>
    </div>
  );
}

// ─── Portfolio Card ───────────────────────────────────
function PortfolioCard({
  item,
  onSelect,
  priority = false,
}: {
  item: PortfolioItem;
  onSelect: (item: PortfolioItem) => void;
  priority?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="group cursor-pointer overflow-hidden rounded-xl bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg"
      onClick={() => onSelect(item)}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <OptimizedImage
          src={item.imageUrl}
          alt={item.title}
          width={600}
          height={450}
          className="h-full w-full transition-transform duration-500 group-hover:scale-105"
          objectFit="cover"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
          responsiveWidths={[320, 480, 640, 800]}
          quality={72}
          priority={priority}
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/30">
          <Eye className="h-8 w-8 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-serif text-base font-semibold text-[#1a1512] line-clamp-1 md:text-lg">
          {item.title}
        </h3>
        <div className="mt-1 flex items-center gap-2">
          {item.artist && (
            <span className="text-xs text-[#8a7e78] md:text-sm">
              {item.artist.name}
            </span>
          )}
          {item.portfolioCategory && (
            <>
              <span className="text-[#c4a265]">•</span>
              <span className="rounded-full bg-[#f4efed] px-2 py-0.5 text-xs text-[#5c514f]">
                {item.portfolioCategory.name}
              </span>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Filter Bar (horizontal scroll 1 line) ────────────
function FilterBar({
  categories,
  activeCategory,
  onCategoryChange,
}: {
  categories: PortfolioCategory[];
  activeCategory: string;
  onCategoryChange: (slug: string) => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = 200;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative mb-8">
      {/* Scroll left button */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-1.5 shadow-md backdrop-blur-sm text-[#5c514f] hover:text-[#c4a265] transition-colors hidden md:flex items-center justify-center"
        aria-label="Scroll left"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {/* Horizontal scroll container */}
      <div
        ref={scrollRef}
        className="flex items-center gap-2 overflow-x-auto px-2 md:px-8 scrollbar-hide scroll-smooth"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {/* "All" button */}
        <button
          onClick={() => onCategoryChange("")}
          className={`flex-shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-all md:px-5 md:py-2.5 md:text-sm ${
            activeCategory === ""
              ? "bg-[#c4a265] text-white shadow-md"
              : "border border-[#d5cfc9] bg-white text-[#5c514f] hover:border-[#c4a265] hover:text-[#c4a265]"
          }`}
        >
          All
        </button>

        {/* Categories */}
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onCategoryChange(cat.slug)}
            className={`flex-shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-all md:px-5 md:py-2.5 md:text-sm ${
              activeCategory === cat.slug
                ? "bg-[#c4a265] text-white shadow-md"
                : "border border-[#d5cfc9] bg-white text-[#5c514f] hover:border-[#c4a265] hover:text-[#c4a265]"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Scroll right button */}
      <button
        onClick={() => scroll("right")}
        className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-1.5 shadow-md backdrop-blur-sm text-[#5c514f] hover:text-[#c4a265] transition-colors hidden md:flex items-center justify-center"
        aria-label="Scroll right"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}

// ─── Main Page Component ──────────────────────────────
export default function PortfolioPageClient({
  initialData,
  initialPageSettings,
  shuffleSeed,
}: {
  initialData: PortfolioResponse;
  initialPageSettings: PageSettings;
  shuffleSeed: string;
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeCategory, setActiveCategory] = useState("");
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);
  const openSocialMediaModal = useUIStore((s) => s.openSocialMediaModal);

  // Fetch portfolio data
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["public", "portfolios", currentPage, activeCategory, shuffleSeed],
    queryFn: () => fetchPortfolios(currentPage, activeCategory || undefined, shuffleSeed),
    staleTime: 30 * 1000,
    initialData:
      currentPage === 1 && activeCategory === "" ? initialData : undefined,
  });

  // Fetch page settings from site settings
  const { data: pageSettings } = useQuery({
    queryKey: ["public", "page_portfolio"],
    queryFn: fetchPageSettings,
    staleTime: 5 * 60 * 1000,
    initialData: initialPageSettings,
  });

  // ═══ Tangkap query param "selected" dari landing page ═══
  // Saat user klik card di landing page → /portfolio?selected=<id>
  const [selectedIdFromUrl, setSelectedIdFromUrl] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const selected = params.get("selected");
    if (selected) {
      setSelectedIdFromUrl(selected);
      // Bersihkan query parameter dari URL tanpa reload
      const url = new URL(window.location.href);
      url.searchParams.delete("selected");
      window.history.replaceState({}, "", url.toString());
    }
  }, []);

  // Setelah data portfolio siap, cari item yang sesuai & buka lightbox
  useEffect(() => {
    if (selectedIdFromUrl && data?.items) {
      const item = data.items.find((i) => i.id === selectedIdFromUrl);
      if (item) {
        setLightboxItem(item);
        setSelectedIdFromUrl(null);
      }
    }
  }, [selectedIdFromUrl, data]);

  // Category change handler — reset to page 1
  const handleCategoryChange = useCallback((slug: string) => {
    setActiveCategory(slug);
    setCurrentPage(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Page change handler — scroll to top
  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const items = data?.items ?? [];
  const totalPages = data?.totalPages ?? 0;
  const categories = data?.categories ?? [];
  const total = data?.total ?? 0;

  const settingsTitle = pageSettings?.title ?? portfolioPageDefaults.title;
  const settingsDescription = pageSettings?.description ?? portfolioPageDefaults.description;

  return (
    <main className="relative min-h-screen bg-[#f4efed] text-[#1a1512]">
      {/* ─── Hero Section ─── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#1a1512] to-[#2a2522] px-4 py-16 text-center text-white md:py-24 lg:py-32">
        {/* Decorative background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-[#c4a265] blur-3xl md:h-96 md:w-96" />
          <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-[#c4a265] blur-3xl md:h-96 md:w-96" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-3 font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#c4a265] md:text-sm"
          >
            Our Works
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-serif text-3xl font-bold leading-tight md:text-4xl lg:text-5xl"
            style={{ color: pageSettings?.titleColor ?? portfolioPageDefaults.titleColor }}
          >
            {settingsTitle}
            <span className="block text-[#c4a265]">Golden Yellow Tattoo</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/70 md:text-base"
          >
            {settingsDescription}
          </motion.p>
        </div>
      </section>

      {/* ─── Portfolio Grid Section ─── */}
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16 lg:px-8 lg:py-20">
        {/* Filter bar */}
        {!isLoading && categories.length > 0 && (
          <FilterBar
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
          />
        )}

        {/* Loading state */}
        {isLoading && (
          <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-3">
            {Array.from({ length: ITEMS_PER_PAGE }).map((_, i) => (
              <PortfolioCardSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Error state */}
        {isError && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 rounded-full bg-red-50 p-4">
              <X className="h-8 w-8 text-red-400" />
            </div>
            <h3 className="mb-2 font-serif text-xl font-semibold text-[#1a1512]">
              Failed to Load
            </h3>
            <p className="text-sm text-[#8a7e78]">
              {error instanceof Error
                ? error.message
                : "An error occurred while fetching portfolio data."}
            </p>
          </div>
        )}

        {/* Empty state */}
        {!isLoading && !isError && items.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 rounded-full bg-[#f4efed] p-4">
              <Eye className="h-8 w-8 text-[#8a7e78]" />
            </div>
            <h3 className="mb-2 font-serif text-xl font-semibold text-[#1a1512]">
              No Works Yet
            </h3>
            <p className="text-sm text-[#8a7e78]">
              No portfolio available for this category.
            </p>
          </div>
        )}

        {/* Grid */}
        {!isLoading && !isError && items.length > 0 && (
          <>
            {/* Item count info */}
            <div className="mb-6 text-center md:text-left">
              <p className="text-sm text-[#8a7e78]">
                Showing{" "}
                <span className="font-medium text-[#1a1512]">
                  {items.length}
                </span>{" "}
                of{" "}
                <span className="font-medium text-[#1a1512]">{total}</span>{" "}
                works
                {activeCategory && categories.find((c) => c.slug === activeCategory) && (
                  <>
                    {" "}
                    in{" "}
                    <span className="font-medium text-[#c4a265]">
                      {categories.find((c) => c.slug === activeCategory)?.name}
                    </span>
                  </>
                )}
              </p>
            </div>

            {/* Grid — 2 columns on mobile, 2 on tablet, 3 on desktop */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentPage}-${activeCategory}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-3"
              >
                {items.map((item, index) => (
                  <PortfolioCard
                    key={item.id}
                    item={item}
                    onSelect={setLightboxItem}
                    priority={index < 3}
                  />
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </section>

      {/* ─── CTA Banner ─── */}
      <section className="bg-[#1a1512] px-4 py-16 text-center text-white md:py-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-serif text-2xl font-bold md:text-3xl lg:text-4xl">
            Ready to Get Your Dream Tattoo?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/70 md:text-base">
            Consult your design ideas with our artists and bring artwork to life on your body.
          </p>
          <button
            onClick={openSocialMediaModal}
            className="mt-6 inline-block rounded-full bg-[#c4a265] px-8 py-3 font-medium text-white transition-all hover:bg-[#b08e4e] hover:shadow-lg md:px-10 md:py-3.5"
          >
            Book Now
          </button>
        </div>
      </section>

      {/* ─── Lightbox ─── */}
      <AnimatePresence>
        {lightboxItem && (
          <Lightbox
            item={lightboxItem}
            onClose={() => setLightboxItem(null)}
            onBook={openSocialMediaModal}
          />
        )}
      </AnimatePresence>

      {/* ─── Social Media Modal ─── */}
      <SocialMediaModal />
    </main>
  );
}
