import React from 'react';
import Link from 'next/link';

export default function AboutUsSection() {
  return (
    <section className="py-16 md:py-24 bg-[#f4efed]">
      <div className="container mx-auto px-4 lg:px-12 max-w-7xl">
        
        {/* Main Content Area */}
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16 mb-16">
          {/* Left: Content */}
          <div className="w-full lg:w-5/12 flex flex-col justify-center">
            <h2 className="text-xl md:text-2xl font-serif font-bold text-[#ba8426] tracking-widest uppercase mb-6">
              ABOUT US
            </h2>
            <p className="text-[14px] md:text-[15px] text-foreground/80 leading-[1.8] mb-8 max-w-md">
              Since 2018, Golden Yellow Tattoo has created original artwork with premium craftsmanship, strict hygiene, and a friendly experience trusted by clients from around the world.
            </p>
            <div>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-foreground hover:text-black transition-colors"
              >
                READ OUR STORY
                <span className="text-lg leading-none group-hover:translate-x-1 transition-transform duration-300">→</span>
              </Link>
            </div>
          </div>

          {/* Right: Image */}
          <div className="w-full lg:w-7/12">
            <div className="relative overflow-hidden rounded-2xl shadow-xl aspect-[16/9]">
              <div
                className="absolute inset-0 bg-cover bg-center hover:scale-105 transition-transform duration-700"
                style={{ backgroundImage: `url(/about-us.webp)` }}
              />
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-black/10 mb-12"></div>

        {/* Google Reviews Area */}
        <div className="flex flex-col items-center justify-center text-center">
          <div className="flex items-center gap-4 mb-3">
            <span className="text-3xl font-serif font-bold text-foreground">5.0</span>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 text-[#ba8426]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xl font-serif font-bold text-foreground uppercase tracking-widest">
              GOOGLE REVIEWS
            </span>
          </div>
          
          <p className="text-[13px] md:text-sm text-foreground/70 mb-6">
            Trusted by thousands of happy clients from around the world.
          </p>

          <a
            href="https://g.page/goldenyellowtattoo/review"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-foreground hover:text-black transition-colors"
          >
            VIEW ALL REVIEWS
            <span className="text-lg leading-none group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
        </div>
        
      </div>
    </section>
  );
}
