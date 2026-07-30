"use client";

import React from "react";

interface ReviewItem {
  name: string;
  avatar?: string;
  rating: number;
  text: string;
  timeAgo: string;
}

const defaults = {
  title: "Client Love",
  description: "What our clients say about their Golden Yellow experience.",
  overallRating: 4.9,
  totalReviews: 128,
  googleReviewUrl: "#",
  reviews: [
    {
      name: "Alex R.",
      rating: 5,
      text: "Absolutely phenomenal work. The attention to detail and cleanliness of the studio exceeded all my expectations.",
      timeAgo: "2 weeks ago",
    },
    {
      name: "Sarah M.",
      rating: 5,
      text: "Best tattoo experience I've ever had. The artist took the time to understand exactly what I wanted.",
      timeAgo: "1 month ago",
    },
    {
      name: "David K.",
      rating: 5,
      text: "Professional, talented, and incredibly welcoming. My sleeve turned out better than I ever imagined.",
      timeAgo: "3 weeks ago",
    },
  ] as ReviewItem[],
};

export default function GoogleReviewsSection() {
  const fullStars = Math.floor(defaults.overallRating);
  const hasHalf = defaults.overallRating - fullStars >= 0.5;

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-12">
        {/* ── Header ─────────────────────────────── */}
        <div className="text-center mb-12">
          <p className="text-base md:text-lg font-bold mb-2 font-serif text-[#1a1512]">
            {defaults.title}
          </p>
          <p className="text-sm md:text-base text-gray-500 max-w-2xl mx-auto">
            {defaults.description}
          </p>

          {/* ── Overall Rating ────────────────────── */}
          <a
            href={defaults.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 mt-4 group hover:opacity-80 transition-opacity"
          >
            {/* Google "G" Icon */}
            <div className="w-10 h-10 rounded-full bg-[#4285F4] flex items-center justify-center text-white font-bold text-lg shrink-0">
              G
            </div>
            <div className="text-left">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    className={`w-4 h-4 ${
                      i < fullStars
                        ? "text-[#F4B400]"
                        : i === fullStars && hasHalf
                        ? "text-[#F4B400]"
                        : "text-gray-300"
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-[11px] text-gray-500 mt-0.5">
                {defaults.overallRating} • {defaults.totalReviews} Google reviews
              </p>
            </div>
          </a>
        </div>

        {/* ── Review Cards ────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {defaults.reviews.map((review, i) => (
            <div
              key={i}
              className="p-6 rounded-xl bg-[#f4efed]/50 border border-[#ba8426]/10 hover:border-[#ba8426]/30 hover:shadow-md transition-all duration-300 flex flex-col"
            >
              {/* Stars */}
              <div className="flex items-center gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, si) => (
                  <svg
                    key={si}
                    className={`w-4 h-4 ${
                      si < review.rating ? "text-[#F4B400]" : "text-gray-300"
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Review Text */}
              <p className="text-sm text-[#1a1512]/70 leading-relaxed flex-1 mb-4">
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-[#ba8426]/10">
                {review.avatar ? (
                  <img
                    src={review.avatar}
                    alt={review.name}
                    width={32}
                    height={32}
                    className="w-8 h-8 rounded-full object-cover"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-[#ba8426]/20 flex items-center justify-center text-[#ba8426] text-xs font-bold">
                    {review.name.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="text-sm font-bold text-[#1a1512]">{review.name}</p>
                  <p className="text-[10px] text-gray-400">{review.timeAgo}</p>
                </div>
                {/* Google icon mini */}
                <svg className="w-4 h-4 ml-auto text-gray-300 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
