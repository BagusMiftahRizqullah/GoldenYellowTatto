'use client';

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import OptimizedImage from '@/components/ui/OptimizedImage';
import { usePublicLandingPageSection, useGoogleReviews } from '@/hooks/usePublicQueries';
import { LoadingInline } from '@/components/Loading';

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

const defaults: AboutData = {
  title: 'ABOUT US',
  titleColor: '#ba8426',
  titleFont: 'font-serif',
  description:
    'Since 2018, Golden Yellow Tattoo has created original artwork with premium craftsmanship, strict hygiene, and a friendly experience trusted by clients from around the world.',
  descriptionColor: '#1a1a1a',
  descriptionFont: 'font-sans',
  linkText: 'READ OUR STORY',
  linkUrl: '/about',
  imageUrl: '/about-us.webp',
  rating: 5.0,
  reviewsLabel: 'GOOGLE REVIEWS',
  reviewsText: 'Trusted by thousands of happy clients from around the world.',
  reviewsLinkText: 'VIEW ALL REVIEWS',
  reviewsLinkUrl: 'https://g.page/goldenyellowtattoo/review',
};

export default function AboutUsSection() {
  const { data: fetchedData, isLoading } = usePublicLandingPageSection('about');
  const { data: googleReviews } = useGoogleReviews();

  const about: AboutData = {
    ...defaults,
    ...(fetchedData ? (fetchedData as unknown as AboutData) : {}),
  };

  // Gunakan rating dari Google Places API jika tersedia, fallback ke data dari database
  const displayRating = googleReviews?.rating ?? about.rating;
  const totalReviews = googleReviews?.totalReviews;

  const [animatedRating, setAnimatedRating] = useState(0);
  const [visibleStars, setVisibleStars] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          // Animate rating counting from 0 to target rating
          const target = displayRating;
          const duration = 1200;
          const steps = 50;
          const increment = target / steps;
          const stepTime = duration / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setAnimatedRating(target);
              clearInterval(timer);
            } else {
              setAnimatedRating(Math.round(current * 10) / 10);
            }
          }, stepTime);

          // Animate stars appearing one by one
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
  }, [hasAnimated, displayRating]);

  if (isLoading) {
    return <section className="bg-[#f4efed] py-20"><LoadingInline /></section>;
  }

  return (
    <section ref={sectionRef} className="pt-16 md:pt-24 pb-8 md:pb-12 bg-[#f4efed]">
      <div className="container mx-auto px-4 lg:px-12 max-w-7xl">
        
        {/* Main Content Area */}
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16 mb-16">
          {/* Left: Content */}
          <div className="w-full lg:w-5/12 flex flex-col justify-center">
            <h2
              className={`text-xl md:text-2xl font-bold uppercase mb-6 ${about.titleFont}`}
              style={{ color: about.titleColor }}
            >
              {about.title}
            </h2>
            <p
              className={`text-[16px] md:text-[18px] leading-[1.8] mb-8 max-w-md ${about.descriptionFont}`}
              style={{ color: about.descriptionColor }}
            >
              {about.description}
            </p>
            <div>
              <Link
                href={about.linkUrl}
                className="group inline-flex items-center gap-2 text-[14px] font-bold tracking-[0.1em] uppercase text-foreground hover:text-black transition-colors"
              >
                {about.linkText}
                <span className="text-lg leading-none group-hover:translate-x-1 transition-transform duration-300">→</span>
              </Link>
            </div>
          </div>

          {/* Right: Image */}
          <div className="w-full lg:w-7/12">
            <div className="relative overflow-hidden rounded-2xl shadow-xl aspect-[16/9] group">
              <OptimizedImage
                src={about.imageUrl}
                alt="Golden Yellow Tattoo Studio — interior and atmosphere"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="hover:scale-105 transition-transform duration-700"
                placeholderColor="#d5cfc9"
                priority={false}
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
              {animatedRating.toFixed(1)}
            </span>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-5 h-5 transition-all duration-500 ${
                    i < visibleStars
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-50'
                  }`}
                  style={{ color: about.titleColor }}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xl font-serif font-bold text-foreground uppercase tracking-widest">
              {about.reviewsLabel}
            </span>
          </div>
          
          <p className="text-[15px] md:text-base text-foreground/70 mb-2">
            {about.reviewsText}
          </p>

          {totalReviews !== undefined && (
            <p className="text-sm text-foreground/50 mb-4">
              Based on {totalReviews.toLocaleString('en-US')} Google reviews
            </p>
          )}

          {totalReviews === undefined && <div className="mb-6" />}

          <a
            href={googleReviews?.reviewsUrl || about.reviewsLinkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-[14px] font-bold tracking-[0.1em] uppercase text-foreground hover:text-black transition-colors"
          >
            {about.reviewsLinkText}
            <span className="text-lg leading-none group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
        </div>
        
      </div>
    </section>
  );
}
