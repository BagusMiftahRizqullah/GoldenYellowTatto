'use client';

import React, { useState } from 'react';
import { usePublicLandingPageSection } from '@/hooks/usePublicQueries';
import { useUIStore } from '@/stores/uiStore';
import SocialMediaModal from '@/components/ui/SocialMediaModal';
import OptimizedImage from '@/components/ui/OptimizedImage';
import { LoadingInline } from '@/components/Loading';

interface Artist {
  name: string;
  role: string;
  photo: string;
  instagram: string;
  bio: string;
}

interface ArtistsData {
  artists?: Artist[];
  title?: string;
  description?: string;
}

const DEFAULTS: ArtistsData = {
  title: 'ARTISTS',
  description: '',
  artists: [],
};

export default function ArtistsSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [imageLoaded, setImageLoaded] = useState<Record<number, boolean>>({});
  const { data: rawData, isLoading } = usePublicLandingPageSection('artists');
  const openSocialMediaModal = useUIStore((s) => s.openSocialMediaModal);

  const data = rawData as ArtistsData | undefined;
  const artistData = {
    title: data?.title || DEFAULTS.title || 'ARTISTS',
    description: data?.description || DEFAULTS.description || '',
    artists: data?.artists || DEFAULTS.artists || [],
  };

  const artists = artistData.artists || [];

  // Jika tidak ada artist yang dipilih, jangan render apa-apa
  if (!isLoading && artists.length === 0) {
    return null;
  }

  return (
    <section id="artists" className="py-16 md:py-24 bg-[#0D0D0D]">
      <div className="container mx-auto px-4 lg:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end mb-10 md:mb-14 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[1px] bg-[#C9A74B]" />
              <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#C9A74B]">
                Meet the Team
              </p>
            </div>
            <h2 className="text-[2rem] md:text-[2.5rem] font-serif font-bold text-[#F5EFE6] tracking-tight">
              {artistData.title || "ARTISTS"}
            </h2>
            {artistData.description && (
              <p className="text-xs md:text-sm text-[#A89F91] max-w-xl mt-4 leading-relaxed">
                {artistData.description}
              </p>
            )}
          </div>
          <button
            onClick={openSocialMediaModal}
            className="text-[11px] font-extrabold tracking-[0.2em] uppercase text-[#C9A74B] hover:text-[#D4B65F] flex items-center gap-2 self-start sm:self-auto transition-colors font-sans cursor-pointer"
          >
            Book Your Artist <span className="text-base leading-none">→</span>
          </button>
        </div>

        {/* Artists Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {artists.map((artist, i) => (
            <div
              key={i}
              className="group cursor-pointer"
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              {/* Photo Container */}
              <div className="relative aspect-[3/4] bg-[#1A1A1A] overflow-hidden mb-4">
                {/* Image loader */}
                {!imageLoaded[i] && (
                  <div className="absolute inset-0 flex items-center justify-center bg-[#1A1A1A]"><LoadingInline /></div>
                )}

                {/* Actual Image */}
                <OptimizedImage
                  src={artist.photo}
                  alt={artist.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  responsiveWidths={[240, 360, 480, 640]}
                  quality={74}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                    imageLoaded[i] ? 'opacity-100' : 'opacity-0'
                  } ${
                    activeIndex === i
                      ? 'scale-105'
                      : activeIndex !== null && activeIndex !== i
                      ? 'scale-95 opacity-70'
                      : 'scale-100 grayscale'
                  }`}
                  onLoad={() =>
                    setImageLoaded((prev) => ({ ...prev, [i]: true }))
                  }
                />

                {/* Hover Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/90 via-[#0D0D0D]/30 to-transparent flex flex-col justify-end p-4 md:p-5 transition-all duration-500 ease-out ${
                    activeIndex === i ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <p className="text-white/90 text-[11px] md:text-xs font-sans leading-relaxed line-clamp-3 md:line-clamp-4 mb-3">
                    {artist.bio}
                  </p>
                  <a
                    href={artist.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C9A74B] text-[10px] font-extrabold tracking-[0.2em] uppercase hover:text-[#D4B65F] transition-colors font-sans inline-flex items-center gap-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Instagram <span>↗</span>
                  </a>
                </div>

                {/* Active indicator dot */}
                <div
                  className={`absolute top-3 right-3 w-2 h-2 rounded-full bg-[#C9A74B] transition-all duration-300 ${
                    activeIndex === i ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                  }`}
                />

                {/* Gold accent line on hover */}
                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C9A74B] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>

              {/* Name & Role */}
              <div className="text-center transition-all duration-300">
                <span className="block text-[11px] md:text-xs font-extrabold tracking-[0.2em] uppercase text-[#F5EFE6] transition-colors duration-300 font-sans">
                  {artist.name}
                </span>
                <span className="block text-[9px] md:text-[10px] font-sans text-[#A89F91] tracking-[0.15em] uppercase mt-1">
                  {artist.role}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile hint */}
        <p className="text-center text-[9px] font-sans text-[#A89F91]/40 uppercase tracking-[0.2em] mt-6 md:hidden">
          Tap to explore artists
        </p>
      </div>
      <SocialMediaModal />
    </section>
  );
}
