'use client';

import React, { useState, useMemo } from 'react';

interface PortfolioItem {
  id: number;
  image: string;
  title: string;
  category: string;
  artist: string;
}

const allCategories = ['All', 'Realism', 'Japanese', 'Black & Grey', 'Fine Line', 'Geometric'] as const;
type Category = (typeof allCategories)[number];

const items: PortfolioItem[] = [
  { id: 1,  image: '/1tatoexample.png', title: 'Lion Portrait',       category: 'Realism',      artist: 'Yuda' },
  { id: 2,  image: '/2tatoexample.png', title: 'Dragon Sleeve',       category: 'Japanese',     artist: 'Duke' },
  { id: 3,  image: '/3tatoexample.png', title: 'Skull Blackwork',     category: 'Black & Grey', artist: 'Deva' },
  { id: 4,  image: '/4tatoexample.png', title: 'Mandala Fine Line',   category: 'Fine Line',    artist: 'Adit' },
  { id: 5,  image: '/5tatoexample.png', title: 'Geometric Wolf',      category: 'Geometric',    artist: 'Deva' },
  { id: 6,  image: '/6tatoexample.png', title: 'Samurai Mask',        category: 'Japanese',     artist: 'Duke' },
  { id: 7,  image: '/1tatoexample.png', title: 'Eagle Chest',         category: 'Realism',      artist: 'Yuda' },
  { id: 8,  image: '/2tatoexample.png', title: 'Koi Fish',            category: 'Japanese',     artist: 'Duke' },
  { id: 9,  image: '/3tatoexample.png', title: 'Rose Dark',           category: 'Black & Grey', artist: 'Deva' },
  { id: 10, image: '/4tatoexample.png', title: 'Minimalist Line Art', category: 'Fine Line',    artist: 'Adit' },
  { id: 11, image: '/5tatoexample.png', title: 'Hexagon Pattern',     category: 'Geometric',    artist: 'Deva' },
  { id: 12, image: '/6tatoexample.png', title: 'Hanya Forearm',       category: 'Japanese',     artist: 'Duke' },
  { id: 13, image: '/1tatoexample.png', title: 'Tiger Realism',       category: 'Realism',      artist: 'Yuda' },
  { id: 14, image: '/2tatoexample.png', title: 'Wave & Sun',          category: 'Japanese',     artist: 'Duke' },
  { id: 15, image: '/3tatoexample.png', title: 'Dark Angel',          category: 'Black & Grey', artist: 'Deva' },
  { id: 16, image: '/4tatoexample.png', title: 'Botanical Lines',     category: 'Fine Line',    artist: 'Adit' },
  { id: 17, image: '/5tatoexample.png', title: 'Sacred Geometry',     category: 'Geometric',    artist: 'Deva' },
  { id: 18, image: '/6tatoexample.png', title: 'Oni Mask',            category: 'Japanese',     artist: 'Duke' },
];

const ITEMS_PER_PAGE = 9;

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Filter + Search
  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchCategory = activeCategory === 'All' || item.category === activeCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.artist.toLowerCase().includes(query);
      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  // Pagination
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  // Reset page when filters change
  const handleCategoryChange = (cat: Category) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleImageLoad = (id: number) => {
    setLoadedImages((prev) => new Set(prev).add(id));
  };

  // Lightbox navigation
  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () => {
    if (lightboxIndex !== null && lightboxIndex > 0) setLightboxIndex(lightboxIndex - 1);
  };
  const nextImage = () => {
    if (lightboxIndex !== null && lightboxIndex < filtered.length - 1) setLightboxIndex(lightboxIndex + 1);
  };

  // Keyboard navigation for lightbox
  React.useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex]);

  return (
    <main className="min-h-screen bg-[#ede8e1] pt-20 md:pt-24">
      {/* Hero Banner */}
      <section className="relative py-24 md:py-28 bg-[#E4DED7] border-b border-[#C4BCB3]/30 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.03]">
          <span className="text-[10rem] md:text-[18rem] font-serif font-bold text-[#1A1A1A] leading-none">
            INK
          </span>
        </div>

        <div className="container mx-auto px-4 lg:px-12 text-center relative z-10">
          <p className="text-[10px] font-extrabold tracking-[0.3em] uppercase text-[#1A1A1A]/50 mb-6 font-sans">
            Our Work
          </p>
          <h1 className="text-[2.8rem] md:text-[4rem] lg:text-[5rem] font-serif font-bold text-[#1A1A1A] tracking-tight leading-none">
            PORT<span className="italic font-normal">folio</span>
          </h1>
          <p className="text-base md:text-lg font-serif font-medium text-[#1A1A1A]/60 mt-6 max-w-lg mx-auto leading-relaxed">
            A curated selection of tattoos crafted by our artists. Each piece tells its own story.
          </p>

          {/* Stats row */}
          <div className="flex items-center justify-center gap-8 md:gap-12 mt-10">
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-serif font-bold text-[#1A1A1A]">{items.length}</p>
              <p className="text-[8px] font-extrabold tracking-[0.2em] uppercase text-[#1A1A1A]/50 font-sans mt-1">Masterpieces</p>
            </div>
            <div className="w-px h-8 bg-[#C4BCB3]/50" />
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-serif font-bold text-[#1A1A1A]">4</p>
              <p className="text-[8px] font-extrabold tracking-[0.2em] uppercase text-[#1A1A1A]/50 font-sans mt-1">Artists</p>
            </div>
            <div className="w-px h-8 bg-[#C4BCB3]/50" />
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-serif font-bold text-[#1A1A1A]">{allCategories.length - 1}</p>
              <p className="text-[8px] font-extrabold tracking-[0.2em] uppercase text-[#1A1A1A]/50 font-sans mt-1">Styles</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="sticky top-[80px] md:top-[96px] z-30 bg-[#ede8e1]/95 backdrop-blur-md border-b border-[#C4BCB3]/20">
        <div className="container mx-auto px-4 lg:px-12 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Category Tabs — Horizontal scroll on mobile */}
            <div className="flex items-center gap-1 overflow-x-auto hide-scrollbar -mx-1 px-1">
              {allCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`whitespace-nowrap text-[10px] md:text-[11px] font-extrabold tracking-[0.15em] uppercase px-4 py-2 transition-all duration-300 font-sans ${
                    activeCategory === cat
                      ? 'bg-[#1A1A1A] text-white'
                      : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A] hover:bg-[#1A1A1A]/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full sm:w-64 flex-shrink-0">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#1A1A1A]/30"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search by title, style, or artist..."
                className="w-full pl-10 pr-4 py-2.5 text-[11px] font-medium font-sans text-[#1A1A1A] bg-white/60 border border-[#C4BCB3]/40 focus:outline-none focus:border-[#1A1A1A]/40 placeholder:text-[#1A1A1A]/30 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setCurrentPage(1);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1A1A1A]/40 hover:text-[#1A1A1A] transition-colors text-xs"
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Results count */}
          <div className="flex items-center justify-between mt-3 text-[9px] font-extrabold tracking-[0.15em] uppercase text-[#1A1A1A]/40 font-sans">
            <span>
              {filtered.length} result{filtered.length !== 1 ? 's' : ''}
              {activeCategory !== 'All' && ` in ${activeCategory}`}
              {searchQuery && ` for "${searchQuery}"`}
            </span>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-10 md:py-14">
        <div className="container mx-auto px-4 lg:px-12">
          {paginated.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-4xl font-serif font-bold text-[#1A1A1A]/20 mb-4">No results</p>
              <p className="text-[11px] font-extrabold tracking-[0.2em] uppercase text-[#1A1A1A]/40 font-sans">
                Try adjusting your search or filter
              </p>
            </div>
          ) : (
            <>
              {/* Grid: 2 cols mobile, 3 cols tablet, 4 cols desktop */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
                {paginated.map((item) => (
                  <div
                    key={item.id}
                    className="group cursor-pointer"
                    onClick={() => {
                      const globalIndex = filtered.findIndex((f) => f.id === item.id);
                      openLightbox(globalIndex);
                    }}
                  >
                    {/* Image */}
                    <div className="relative aspect-[4/5] bg-[#D9D2C8] overflow-hidden mb-3 shadow-sm">
                      {!loadedImages.has(item.id) && (
                        <div className="absolute inset-0 bg-[#D9D2C8] animate-pulse" />
                      )}

                      <img
                        src={item.image}
                        alt={item.title}
                        className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                          loadedImages.has(item.id) ? 'opacity-100' : 'opacity-0'
                        } group-hover:scale-105`}
                        onLoad={() => handleImageLoad(item.id)}
                        loading="lazy"
                      />

                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4">
                        <p className="text-white text-[10px] font-extrabold tracking-[0.2em] uppercase font-sans">
                          View Detail
                        </p>
                        <span className="text-white/70 text-[12px] mt-1 leading-none">↗</span>
                      </div>

                      {/* Category badge */}
                      <span className="absolute top-2 left-2 text-[7px] font-extrabold tracking-[0.15em] uppercase bg-[#1A1A1A]/70 backdrop-blur-sm text-white px-2 py-0.5 font-sans">
                        {item.category}
                      </span>
                    </div>

                    {/* Info */}
                    <div className="text-center sm:text-left px-1">
                      <p className="text-[10px] md:text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#1A1A1A] font-sans truncate">
                        {item.title}
                      </p>
                      <p className="text-[9px] font-medium text-[#1A1A1A]/50 mt-0.5 font-sans">
                        by {item.artist}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-1 mt-12 md:mt-16">
                  {/* Previous */}
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="w-10 h-10 flex items-center justify-center text-[#1A1A1A]/40 hover:text-[#1A1A1A] disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
                    aria-label="Previous page"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-10 h-10 text-[11px] font-extrabold font-sans transition-all duration-300 ${
                        currentPage === page
                          ? 'bg-[#1A1A1A] text-white'
                          : 'text-[#1A1A1A]/50 hover:text-[#1A1A1A] hover:bg-[#1A1A1A]/5'
                      }`}
                    >
                      {String(page).padStart(2, '0')}
                    </button>
                  ))}

                  {/* Next */}
                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="w-10 h-10 flex items-center justify-center text-[#1A1A1A]/40 hover:text-[#1A1A1A] disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
                    aria-label="Next page"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center animate-fadeIn"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 z-10 text-white/60 hover:text-white transition-colors"
            aria-label="Close"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Counter */}
          <span className="absolute top-6 left-6 text-white/60 text-[10px] font-extrabold tracking-[0.2em] uppercase font-sans">
            {lightboxIndex + 1} / {filtered.length}
          </span>

          {/* Prev */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            disabled={lightboxIndex === 0}
            className="absolute left-4 md:left-8 text-white/60 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed transition-colors z-10"
            aria-label="Previous image"
          >
            <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Image */}
          <div
            className="max-w-[90vw] max-h-[85vh] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filtered[lightboxIndex].image}
              alt={filtered[lightboxIndex].title}
              className="max-w-full max-h-[85vh] object-contain"
            />
            {/* Info + CTA */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/60 to-transparent pt-16 pb-6 px-6 text-center">
              <p className="text-white text-sm font-extrabold tracking-[0.15em] uppercase font-sans">
                {filtered[lightboxIndex].title}
              </p>
              <p className="text-white/60 text-[10px] font-medium tracking-[0.1em] uppercase mt-1 font-sans">
                {filtered[lightboxIndex].category} — by {filtered[lightboxIndex].artist}
              </p>
              <a
                href="/booking"
                onClick={(e) => e.stopPropagation()}
                className="inline-block mt-5 bg-white text-[#1A1A1A] hover:bg-[#ede8e1] text-[10px] md:text-[11px] font-extrabold uppercase tracking-[0.2em] py-3 px-8 transition-colors font-sans"
              >
                Let's Do Consultation
              </a>
            </div>
          </div>

          {/* Next */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            disabled={lightboxIndex === filtered.length - 1}
            className="absolute right-4 md:right-8 text-white/60 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed transition-colors z-10"
            aria-label="Next image"
          >
            <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </main>
  );
}