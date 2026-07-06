'use client';

import React from 'react';

const features = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1" />
      </svg>
    ),
    title: 'Private Suite',
    description: 'Individual, enclosed rooms designed for absolute privacy and focus during your session.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Hospital-Grade Sterilization',
    description: 'Medical-grade autoclave sterilization, single-use needles, and strict hygiene protocols.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    title: 'Premium Equipment',
    description: 'Top-tier rotary and coil machines, organic inks, and ergonomic client chairs.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: 'Comfort-First Design',
    description: 'Climate-controlled rooms, curated playlists, and complimentary refreshments throughout your visit.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    title: 'Aftercare Lounge',
    description: 'Dedicated post-session area with detailed aftercare guidance and premium healing products.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Prime Location',
    description: 'Nestled in the heart of Bali, easily accessible yet tucked away for a serene experience.',
  },
];

export default function StudioPage() {
  return (
    <main className="min-h-screen bg-[#ede8e1] pt-20 md:pt-24">
      {/* Hero Banner */}
      <section className="relative py-24 md:py-28 bg-[#E4DED7] border-b border-[#C4BCB3]/30 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.03]">
          <span className="text-[8rem] md:text-[16rem] font-serif font-bold text-[#1A1A1A] leading-none">
            SPACE
          </span>
        </div>

        <div className="container mx-auto px-4 lg:px-12 text-center relative z-10">
          <p className="text-[10px] font-extrabold tracking-[0.3em] uppercase text-[#1A1A1A]/50 mb-6 font-sans">
            Where Art Comes to Life
          </p>
          <h1 className="text-[2.8rem] md:text-[4rem] lg:text-[5rem] font-serif font-bold text-[#1A1A1A] tracking-tight leading-none">
            THE <span className="italic font-normal">Studio</span>
          </h1>
          <p className="text-base md:text-lg font-serif font-medium text-[#1A1A1A]/60 mt-6 max-w-xl mx-auto leading-relaxed">
            A private sanctuary designed for creativity, comfort, and the highest standards of tattoo artistry.
          </p>
        </div>
      </section>

      {/* Hero Image */}
      <section className="relative">
        <div
          role="img"
          aria-label="Golden Yellow Tattoo Studio interior — a private, modern space in Bali"
          className="w-full aspect-[21/9] md:aspect-[21/7] bg-[#333] bg-cover bg-center"
          style={{ backgroundImage: "url('/about-us.webp')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#ede8e1] via-transparent to-transparent pointer-events-none" />
      </section>

      {/* Intro Text */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-[10px] font-extrabold tracking-[0.3em] uppercase text-[#1A1A1A]/40 mb-6 font-sans">
              The Experience
            </p>
            <h2 className="text-[1.6rem] md:text-[2rem] font-serif font-bold text-[#1A1A1A] leading-tight mb-6">
              <span className="italic font-normal">More than</span> a tattoo studio.<br />
              A <span className="italic font-normal">space</span> where art, comfort, and safety converge.
            </h2>
            <p className="text-sm md:text-base font-sans text-[#1A1A1A]/60 leading-relaxed max-w-2xl mx-auto">
              From the moment you step through our doors, every detail has been carefully considered. 
              The lighting, the music, the scent—everything is calibrated to put you at ease and allow 
              your artist to perform at their absolute best.
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-8 md:py-12 bg-[#E4DED7]/50 border-y border-[#C4BCB3]/20">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="text-center mb-12 md:mb-16">
            <p className="text-[10px] font-extrabold tracking-[0.3em] uppercase text-[#1A1A1A]/40 mb-4 font-sans">
              What Sets Us Apart
            </p>
            <h3 className="text-[1.5rem] md:text-[1.8rem] font-serif font-bold text-[#1A1A1A]">
              Studio <span className="italic font-normal">Features</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {features.map((feature, i) => (
              <div
                key={i}
                className="group text-center sm:text-left px-4 sm:px-0"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 border border-[#C4BCB3]/40 text-[#1A1A1A]/60 group-hover:text-[#1A1A1A] group-hover:border-[#1A1A1A]/30 transition-colors duration-500 mb-5">
                  {feature.icon}
                </div>
                <h4 className="text-[11px] font-extrabold tracking-[0.15em] uppercase text-[#1A1A1A] mb-3 font-sans">
                  {feature.title}
                </h4>
                <p className="text-[12px] md:text-[13px] font-sans text-[#1A1A1A]/50 leading-relaxed max-w-[280px] sm:max-w-none">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment & Standards */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-20">
            {/* Left — Text */}
            <div className="w-full lg:w-1/2">
              <p className="text-[10px] font-extrabold tracking-[0.3em] uppercase text-[#1A1A1A]/40 mb-4 font-sans">
                Equipment & Hygiene
              </p>
              <h3 className="text-[1.5rem] md:text-[1.8rem] font-serif font-bold text-[#1A1A1A] leading-tight mb-6">
                <span className="italic font-normal">Safety</span> is<br />
                non-negotiable.
              </h3>
              <p className="text-sm font-sans text-[#1A1A1A]/60 leading-relaxed mb-8">
                We adhere to international health and safety standards. Every station is fully sanitized 
                between clients. Our autoclave sterilization process exceeds medical-grade requirements, 
                and all needles are single-use only. Your well-being is our highest priority.
              </p>

              <ul className="space-y-4 mb-8">
                {[
                  'Class S Autoclave — hospital-grade sterilization',
                  'Single-use, sealed needle cartridges',
                  'Medical-grade barrier films & disposable grips',
                  'Hepa air filtration in every private suite',
                  'Certified organic & vegan ink options',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#1A1A1A]/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-[11px] md:text-[12px] font-sans text-[#1A1A1A]/60 font-medium tracking-wide">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right — Image (placeholder duotone style) */}
            <div className="w-full lg:w-1/2">
              <div className="relative aspect-[4/3] bg-[#D9D2C8] overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-70 grayscale"
                  style={{ backgroundImage: "url('/about-us.webp')" }}
                />
                <div className="absolute inset-0 bg-[#1A1A1A]/10" />
                {/* Decorative label */}
                <div className="absolute bottom-4 right-4 bg-[#1A1A1A]/80 backdrop-blur-sm text-white text-[9px] font-extrabold tracking-[0.2em] uppercase px-4 py-2 font-sans">
                  Class S Autoclave
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Atmosphere Quote */}
      <section className="py-16 md:py-20 bg-[#1A1A1A] text-white">
        <div className="container mx-auto px-4 lg:px-12 text-center">
          <svg className="w-8 h-8 mx-auto mb-6 text-white/20" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <p className="text-xl md:text-2xl lg:text-3xl font-serif italic font-light text-white/80 max-w-2xl mx-auto leading-relaxed">
            &ldquo;Walking into Golden Yellow feels less like entering a tattoo parlor and more like stepping 
            into a private gallery where you happen to be the canvas.&rdquo;
          </p>
          <p className="text-[10px] font-extrabold tracking-[0.2em] uppercase text-white/40 mt-6 font-sans">
            — Every Client, Every Time
          </p>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 lg:px-12 text-center">
          <p className="text-[10px] font-extrabold tracking-[0.3em] uppercase text-[#1A1A1A]/40 mb-4 font-sans">
            Ready to Visit?
          </p>
          <h3 className="text-[1.8rem] md:text-[2.4rem] font-serif font-bold text-[#1A1A1A] leading-tight mb-4">
            See it for <span className="italic font-normal">yourself.</span>
          </h3>
          <p className="text-sm font-sans text-[#1A1A1A]/50 max-w-md mx-auto mb-8 leading-relaxed">
            Book a consultation and experience the Golden Yellow difference firsthand. 
            We'll walk you through our space and discuss your vision.
          </p>
          <a
            href="/booking"
            className="inline-block bg-[#1A1A1A] hover:bg-black text-white text-[11px] md:text-[12px] font-extrabold uppercase tracking-[0.2em] py-4 px-10 transition-colors font-sans"
          >
            Book a Consultation
          </a>
        </div>
      </section>
    </main>
  );
}