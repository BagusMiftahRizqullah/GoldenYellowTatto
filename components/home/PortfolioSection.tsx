'use client';

import React from 'react';
import Link from 'next/link';

interface PortfolioItem {
  id: string;
  image: string;
  title: string;
  style: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: '01',
    image: '/1tatoexample.webp',
    title: 'Japanese Dragon',
    style: 'Irezumi',
  },
  {
    id: '02',
    image: '/2tatoexample.webp',
    title: 'Sacred Geometry',
    style: 'Geometric',
  },
  {
    id: '03',
    image: '/3tatoexample.webp',
    title: 'Botanical Study',
    style: 'Realism',
  },
  {
    id: '04',
    image: '/4tatoexample.webp',
    title: 'Mandala Lotus',
    style: 'Dotwork',
  },
  {
    id: '05',
    image: '/5tatoexample.webp',
    title: 'Neo-Traditional Rose',
    style: 'Neo-Traditional',
  },
  {
    id: '06',
    image: '/6tatoexample.webp',
    title: 'Abstract Noir',
    style: 'Blackwork',
  },
   {
    id: '07',
    image: '/6tatoexample.webp',
    title: 'Abstract Noir',
    style: 'Blackwork',
  },
   {
    id: '08',
    image: '/6tatoexample.webp',
    title: 'Abstract Noir',
    style: 'Blackwork',
  },
   {
    id: '09',
    image: '/6tatoexample.webp',
    title: 'Abstract Noir',
    style: 'Blackwork',
  },
   {
    id: '10',
    image: '/6tatoexample.webp',
    title: 'Abstract Noir',
    style: 'Blackwork',
  },
   {
    id: '11',
    image: '/1tatoexample.webp',
    title: 'Japanese Dragon',
    style: 'Irezumi',
  },
  {
    id: '12',
    image: '/2tatoexample.webp',
    title: 'Sacred Geometry',
    style: 'Geometric',
  },
  {
    id: '13',
    image: '/3tatoexample.webp',
    title: 'Botanical Study',
    style: 'Realism',
  },
  {
    id: '14',
    image: '/4tatoexample.webp',
    title: 'Mandala Lotus',
    style: 'Dotwork',
  },
  {
    id: '15',
    image: '/5tatoexample.webp',
    title: 'Neo-Traditional Rose',
    style: 'Neo-Traditional',
  },
  {
    id: '16',
    image: '/6tatoexample.webp',
    title: 'Abstract Noir',
    style: 'Blackwork',
  },
];

const categories = ['ALL', 'REALISM', 'BLACK & GREY', 'JAPANESE', 'FINE LINE', 'MORE'];

export default function PortfolioSection() {
  return (
    <section className="py-20 md:py-28 bg-[#f4efed] relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#ba8426] tracking-widest mb-8 uppercase">
            OUR WORK
          </h2>
          
          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-10">
            {categories.map((category, index) => (
              <button
                key={category}
                className={`px-6 py-2.5 text-xs md:text-sm font-bold tracking-wider rounded-full border transition-colors flex items-center gap-1.5
                  ${index === 0 
                    ? 'bg-[#ba8426] text-white border-[#ba8426]' 
                    : 'bg-transparent text-foreground border-black/10 hover:border-black/30'
                  }`}
              >
                {category}
                {category === 'MORE' && (
                  <span className="text-[10px] ml-1">▼</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid - Desktop: 5-column, Mobile/Tablet: snap-scroll pages of 5 items */}
        <div className="hidden lg:grid lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
          {portfolioItems.slice(0, 5).map((item) => (
            <div key={item.id} className="relative group overflow-hidden rounded-xl aspect-[3/4] cursor-pointer">
              {/* Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${item.image})` }}
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f0b0a]/90 via-[#0f0b0a]/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

              {/* Gold accent border on hover */}
              <div className="absolute inset-2 md:inset-3 border border-[#C9A74B]/0 group-hover:border-[#C9A74B]/30 transition-all duration-500" />

              {/* Info */}
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 translate-y-4 group-hover:translate-y-0 transition-all duration-500 opacity-0 group-hover:opacity-100">
                <p className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#C9A74B] mb-1">
                  {item.style}
                </p>
                <h3 className="text-sm font-serif font-bold text-[#F5EFE6]">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: Snap-scroll pages, 6 items per page */}
        <div className="flex overflow-x-auto snap-x snap-mandatory md:hidden pb-4 hide-scrollbar">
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
                  {page.map((item) => (
                    <div key={item.id} className="relative group overflow-hidden rounded-xl aspect-[2/7] cursor-pointer">
                      {/* Image */}
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                        style={{ backgroundImage: `url(${item.image})` }}
                      />
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0f0b0a]/90 via-[#0f0b0a]/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
                      {/* Gold accent border on hover */}
                      <div className="absolute inset-2 border border-[#C9A74B]/0 group-hover:border-[#C9A74B]/30 transition-all duration-500" />
                      {/* Info */}
                      <div className="absolute bottom-0 left-0 right-0 p-2 translate-y-4 group-hover:translate-y-0 transition-all duration-500 opacity-0 group-hover:opacity-100">
                        <p className="text-[7px] font-bold tracking-[0.1em] uppercase text-[#C9A74B] mb-0.5">
                          {item.style}
                        </p>
                        <h3 className="text-[10px] font-serif font-bold text-[#F5EFE6] leading-tight">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                  ))}
                  {Array.from({ length: 6 - page.length }).map((_, i) => (
                    <div key={`empty-${i}`} />
                  ))}
                </div>
              </div>
            ))}
        </div>

        {/* Tablet: Snap-scroll pages, 10 items per page */}
        <div className="hidden md:flex overflow-x-auto snap-x snap-mandatory lg:hidden pb-4 hide-scrollbar">
          {portfolioItems
            .reduce<PortfolioItem[][]>((acc, item, i) => {
              const page = Math.floor(i / 10);
              if (!acc[page]) acc[page] = [];
              acc[page].push(item);
              return acc;
            }, [])
            .map((page, pageIdx) => (
              <div key={pageIdx} className="snap-center shrink-0 w-screen px-6">
                <div className="grid grid-cols-10 gap-4 mx-auto">
                  {page.map((item) => (
                    <div key={item.id} className="relative group overflow-hidden rounded-xl aspect-[2/7] cursor-pointer">
                      {/* Image */}
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                        style={{ backgroundImage: `url(${item.image})` }}
                      />
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0f0b0a]/90 via-[#0f0b0a]/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
                      {/* Gold accent border on hover */}
                      <div className="absolute inset-2 border border-[#C9A74B]/0 group-hover:border-[#C9A74B]/30 transition-all duration-500" />
                      {/* Info */}
                      <div className="absolute bottom-0 left-0 right-0 p-2.5 translate-y-4 group-hover:translate-y-0 transition-all duration-500 opacity-0 group-hover:opacity-100">
                        <p className="text-[7px] font-bold tracking-[0.1em] uppercase text-[#C9A74B] mb-0.5">
                          {item.style}
                        </p>
                        <h3 className="text-[9px] font-serif font-bold text-[#F5EFE6] leading-tight">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                  ))}
                  {Array.from({ length: 10 - page.length }).map((_, i) => (
                    <div key={`empty-${i}`} />
                  ))}
                </div>
              </div>
            ))}
        </div>

        {/* View Full Portfolio Button */}
        <div className="text-center mt-12">
          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center gap-3 px-8 py-3.5 text-xs md:text-sm font-bold tracking-[0.1em] uppercase text-foreground bg-transparent border border-black/10 hover:border-black/30 rounded-full transition-colors group min-w-[240px]"
          >
            VIEW FULL PORTFOLIO
            <span className="text-lg leading-none group-hover:translate-x-1 transition-transform duration-300">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}