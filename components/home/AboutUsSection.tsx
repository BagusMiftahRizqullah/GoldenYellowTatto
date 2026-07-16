'use client';

import React, { useCallback, useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';

interface AboutData {
  title: string;
  titleColor: string;
  titleFont: string;
  description: string;
  descriptionColor: string;
  descriptionFont: string;
  linkText: string;
  linkUrl: string;
  imageUrl: string;
  rating: number;
  reviewsLabel: string;
  reviewsText: string;
  reviewsLinkText: string;
  reviewsLinkUrl: string;
}

export default function AboutUsSection() {
  const router = useRouter();
  const [data, setData] = useState<AboutData | null>(null);
  const [rating, setRating] = useState(0);
  const [visibleStars, setVisibleStars] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  const navigateTo = useCallback((url: string) => {
    router.push(url);
  }, [router]);

  useEffect(() => {
    fetch("/api/admin/landing-page/about")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!data || hasAnimated) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasAnimated(true);

          const target = data.rating;
          const duration = 1200;
          const steps = 50;
          const increment = target / steps;
          const stepTime = duration / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setRating(target);
              clearInterval(timer);
            } else {
              setRating(Math.round(current * 10) / 10);
            }
          }, stepTime);

          let star = 0;
          const starTimer = setInterval(() => {
            star++;
            setVisibleStars(star);
            if (star >= 5) clearInterval(starTimer);
          }, 150);

          return () => {
            clearInterval(timer);
            clearInterval(starTimer);
          };
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [data, hasAnimated]);

  if (!data) return null;

  return (
    <section ref={sectionRef} className="pt-16 md:pt-24 pb-8 md:pb-12 bg-[#f4efed]">
      <div className="container mx-auto px-4 lg:px-12 max-w-7xl">
        
        {/* Main Content Area */}
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16 mb-16">
          {/* Left: Content */}
          <div className="w-full lg:w-5/12 flex flex-col justify-center">
            <h2
              className={`text-xl md:text-2xl font-bold uppercase mb-6 ${data.titleFont}`}
              style={{ color: data.titleColor }}
            >
              {data.title}
            </h2>
            <p
              className={`text-[16px] md:text-[18px] leading-[1.8] mb-8 max-w-md ${data.descriptionFont}`}
              style={{ color: data.descriptionColor }}
            >
              {data.description}
            </p>
            <div>
              {data.linkUrl ? (
                <button
                  onClick={() => navigateTo(data.linkUrl)}
                  className="group inline-flex items-center gap-2 text-[14px] font-bold tracking-[0.1em] uppercase text-foreground hover:text-black transition-colors"
                >
                  {data.linkText}
                  <span className="text-lg leading-none group-hover:translate-x-1 transition-transform duration-300">→</span>
                </button>
              ) : null}
            </div>
          </div>

          {/* Right: Image */}
          <div className="w-full lg:w-7/12">
            <div className="relative overflow-hidden rounded-2xl shadow-xl aspect-[16/9]">
              <div
                className="absolute inset-0 bg-cover bg-center hover:scale-105 transition-transform duration-700"
                style={{ backgroundImage: `url(${data.imageUrl})` }}
              />
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-black/10 mb-12"></div>

        {/* Google Reviews Area */}
        <div className="flex flex-col items-center justify-center text-center pb-10 border-b border-black/10">
          <div className="flex items-center gap-4 mb-3">
            <span className="text-3xl font-serif font-bold text-foreground">
              {rating.toFixed(1)}
            </span>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-5 h-5 text-[#ba8426] transition-all duration-500 ${
                    i < visibleStars
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-50'
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xl font-serif font-bold text-foreground uppercase tracking-widest">
              {data.reviewsLabel}
            </span>
          </div>
          
          <p className="text-[15px] md:text-base text-foreground/70 mb-6">
            {data.reviewsText}
          </p>

          {data.reviewsLinkUrl ? (
            <a
              href={data.reviewsLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-[14px] font-bold tracking-[0.1em] uppercase text-foreground hover:text-black transition-colors"
            >
              {data.reviewsLinkText}
              <span className="text-lg leading-none group-hover:translate-x-1 transition-transform duration-300">→</span>
            </a>
          ) : null}
        </div>
        
      </div>
    </section>
  );
}