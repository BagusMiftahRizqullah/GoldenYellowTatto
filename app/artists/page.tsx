'use client';

import React, { useState } from 'react';

interface Artist {
  name: string;
  role: string;
  photo: string;
  instagram: string;
  bio: string;
  specialty: string;
  experience: string;
  style: string[];
}

const artists: Artist[] = [
  {
    name: 'YUDA',
    role: 'Founder / Realism',
    photo: '/1persone.png',
    instagram: 'https://instagram.com/goldenyellow_bali',
    bio: 'With over 10 years of experience, Yuda founded Golden Yellow Tattoo with a vision to create a space where art meets intention. His work is defined by meticulous attention to detail and a deep understanding of human anatomy.',
    specialty: 'Hyper-realism, Portraits',
    experience: '10+ years',
    style: ['Realism', 'Portrait', 'Large Scale'],
  },
  {
    name: 'DUKE',
    role: 'Japanese / Black & Grey',
    photo: '/2persone.png',
    instagram: 'https://instagram.com/goldenyellow_bali',
    bio: 'Duke blends traditional Japanese motifs with modern black & grey techniques, crafting tattoos that honor heritage while pushing creative boundaries. His work is recognized for its bold lines and intricate shading.',
    specialty: 'Japanese Traditional, Dragons',
    experience: '8+ years',
    style: ['Japanese', 'Black & Grey', 'Traditional'],
  },
  {
    name: 'DEVA',
    role: 'Realism / Blackwork',
    photo: '/3persone.png',
    instagram: 'https://instagram.com/goldenyellow_bali',
    bio: 'Deva specializes in hyper-realistic portraits and bold blackwork, turning skin into a canvas for lifelike masterpieces. His passion for contrast and texture gives every piece a distinct, powerful presence.',
    specialty: 'Blackwork, Geometric',
    experience: '7+ years',
    style: ['Blackwork', 'Realism', 'Geometric'],
  },
  {
    name: 'ADIT',
    role: 'Fine Line / Minimalist',
    photo: '/4persone.png',
    instagram: 'https://instagram.com/goldenyellow_bali',
    bio: 'Adit brings a delicate touch to fine line and minimalist designs, creating elegant, understated tattoos with lasting impact. His precision and eye for negative space result in clean, timeless work.',
    specialty: 'Fine Line, Micro-realism',
    experience: '6+ years',
    style: ['Fine Line', 'Minimalist', 'Micro'],
  },
];

export default function ArtistsPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [imageLoaded, setImageLoaded] = useState<Record<number, boolean>>({});

  return (
    <main className="min-h-screen bg-[#ede8e1] pt-20 md:pt-24">
      {/* Hero Banner */}
      <section className="relative py-24 md:py-32 bg-[#E4DED7] border-b border-[#C4BCB3]/30 overflow-hidden">
        {/* Decorative background text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.03]">
          <span className="text-[12rem] md:text-[20rem] font-serif font-bold text-[#1A1A1A] leading-none">
            GYT
          </span>
        </div>

        <div className="container mx-auto px-4 lg:px-12 text-center relative z-10">
          <p className="text-[10px] font-extrabold tracking-[0.3em] uppercase text-[#1A1A1A]/50 mb-6 font-sans">
            Canggu, Bali
          </p>
          <h1 className="text-[3rem] md:text-[4.5rem] lg:text-[5.5rem] font-serif font-bold text-[#1A1A1A] tracking-tight leading-none">
            OUR <span className="italic font-normal">artists</span>
          </h1>
          <p className="text-lg md:text-xl font-serif font-medium text-[#1A1A1A]/60 mt-6 max-w-xl mx-auto leading-relaxed">
            Four artists. Four distinct styles. One shared obsession with creating tattoos that last a lifetime.
          </p>

          {/* Quick jump dots */}
          <div className="flex items-center justify-center gap-3 mt-10">
            {artists.map((artist, i) => (
              <button
                key={i}
                onClick={() => {
                  setActiveIndex(i);
                  document.getElementById(`artist-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
                className="group flex flex-col items-center gap-2"
              >
                <span
                  className={`block w-2 h-2 rounded-full transition-all duration-300 ${
                    activeIndex === i ? 'bg-[#1A1A1A] scale-150' : 'bg-[#1A1A1A]/30 group-hover:bg-[#1A1A1A]/60'
                  }`}
                />
                <span className="text-[8px] font-extrabold tracking-[0.2em] uppercase text-[#1A1A1A]/40 font-sans">
                  {artist.name.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Artists List — Alternating Layout */}
      {artists.map((artist, i) => (
        <section
          key={i}
          id={`artist-${i}`}
          className={`py-20 md:py-28 ${
            i % 2 === 0 ? 'bg-[#ede8e1]' : 'bg-[#E4DED7]'
          } border-b border-[#C4BCB3]/20`}
          onMouseEnter={() => setActiveIndex(i)}
          onMouseLeave={() => setActiveIndex(null)}
        >
          <div className="container mx-auto px-4 lg:px-12">
            <div
              className={`flex flex-col ${
                i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } gap-10 lg:gap-20 items-center`}
            >
              {/* Photo */}
              <div className="w-full lg:w-[45%]">
                <div className="relative aspect-[3/4] bg-[#D9D2C8] overflow-hidden shadow-sm group cursor-pointer">
                  {/* Skeleton */}
                  {!imageLoaded[i] && (
                    <div className="absolute inset-0 bg-[#D9D2C8] animate-pulse" />
                  )}

                  <img
                    src={artist.photo}
                    alt={artist.name}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-out ${
                      imageLoaded[i] ? 'opacity-100' : 'opacity-0'
                    } ${
                      activeIndex === i ? 'scale-105' : 'scale-100'
                    }`}
                    onLoad={() =>
                      setImageLoaded((prev) => ({ ...prev, [i]: true }))
                    }
                    loading="lazy"
                  />

                  {/* Number badge */}
                  <div className="absolute top-4 left-4 text-[4rem] md:text-[5rem] font-serif font-bold text-white/80 leading-none drop-shadow-lg pointer-events-none">
                    {String(i + 1).padStart(2, '0')}
                  </div>

                  {/* Instagram overlay on hover */}
                  <a
                    href={artist.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`absolute bottom-0 left-0 right-0 bg-[#1A1A1A]/80 backdrop-blur-sm text-white text-[10px] font-extrabold tracking-[0.2em] uppercase py-4 text-center transition-all duration-500 font-sans ${
                      activeIndex === i ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                    }`}
                  >
                    View Instagram ↗
                  </a>
                </div>
              </div>

              {/* Info */}
              <div className="w-full lg:w-[55%]">
                {/* Number + Name */}
                <div className="mb-8">
                  <p className="text-[10px] font-extrabold tracking-[0.3em] uppercase text-[#1A1A1A]/50 mb-3 font-sans">
                    Artist {String(i + 1).padStart(2, '0')}
                  </p>
                  <h2 className="text-[2.5rem] md:text-[3.5rem] lg:text-[4rem] font-serif font-bold text-[#1A1A1A] tracking-tight leading-none">
                    {artist.name}
                  </h2>
                  <p className="text-base md:text-lg font-serif font-medium text-[#1A1A1A]/60 mt-3 italic">
                    {artist.role}
                  </p>
                </div>

                {/* Bio */}
                <p className="text-sm md:text-base font-sans text-[#1A1A1A]/70 leading-relaxed mb-8 max-w-lg">
                  {artist.bio}
                </p>

                {/* Detail cards */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="bg-[#1A1A1A]/5 p-4 text-center">
                    <p className="text-[8px] font-extrabold tracking-[0.2em] uppercase text-[#1A1A1A]/50 mb-1 font-sans">
                      Experience
                    </p>
                    <p className="text-sm font-serif font-bold text-[#1A1A1A]">
                      {artist.experience}
                    </p>
                  </div>
                  <div className="bg-[#1A1A1A]/5 p-4 text-center">
                    <p className="text-[8px] font-extrabold tracking-[0.2em] uppercase text-[#1A1A1A]/50 mb-1 font-sans">
                      Specialty
                    </p>
                    <p className="text-sm font-serif font-bold text-[#1A1A1A]">
                      {artist.specialty}
                    </p>
                  </div>
                  <div className="bg-[#1A1A1A]/5 p-4 text-center">
                    <p className="text-[8px] font-extrabold tracking-[0.2em] uppercase text-[#1A1A1A]/50 mb-1 font-sans">
                      Book
                    </p>
                    <a
                      href="/booking"
                      className="text-[10px] font-extrabold tracking-[0.15em] uppercase text-[#1A1A1A] hover:text-gray-500 transition-colors font-sans"
                    >
                      Enquire ↗
                    </a>
                  </div>
                </div>

                {/* Style tags */}
                <div className="flex flex-wrap gap-2">
                  {artist.style.map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] font-extrabold tracking-[0.15em] uppercase px-3 py-1.5 border border-[#C4BCB3]/60 text-[#1A1A1A]/60 font-sans"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA Banner */}
      <section className="py-16 md:py-20 bg-[#DFD8CF] border-t border-[#C4BCB3]/30">
        <div className="container mx-auto px-4 lg:px-12 text-center">
          <h2 className="text-[1.8rem] md:text-[2.5rem] font-serif font-bold text-[#1A1A1A] tracking-tight mb-4">
            Ready to work with our <span className="italic font-normal">artists</span>?
          </h2>
          <p className="text-sm md:text-base font-sans text-[#1A1A1A]/70 mb-8 max-w-md mx-auto">
            Each of our artists brings a unique vision. Book a consultation and we'll match you with the perfect artist for your idea.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/booking"
              className="bg-[#1A1A1A] hover:bg-black text-white text-[11px] font-extrabold uppercase tracking-[0.2em] py-4 px-10 transition-colors font-sans inline-block"
            >
              Book Consultation
            </a>
            <a
              href="/#portfolio"
              className="border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white text-[11px] font-extrabold uppercase tracking-[0.2em] py-4 px-10 transition-colors font-sans inline-block"
            >
              View Portfolio
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}