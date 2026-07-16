'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface CTAData {
  sectionTitle: string;
  sectionTitleColor: string;
  sectionTitleFont: string;
  subtitle: string;
  buttonText: string;
  buttonUrl: string;
  backgroundImage: string;
}

export default function CTABanner() {
  const router = useRouter();
  const [data, setData] = useState<CTAData | null>(null);

  const navigateTo = useCallback((url: string) => {
    router.push(url);
  }, [router]);

  useEffect(() => {
    fetch("/api/admin/landing-page/cta")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch(() => {});
  }, []);

  if (!data?.sectionTitle) return null;

  return (
    <section className="relative py-12 bg-[#2a2a2a] text-[#ede8e1] overflow-hidden">
      {/* Background Image with Overlay */}
      {data.backgroundImage && (
        <div 
          role="img"
          aria-label="Black and grey back tattoo masterpiece"
          className="absolute inset-0 bg-cover bg-center mix-blend-luminosity opacity-40"
          style={{ backgroundImage: `url('${data.backgroundImage}')` }}
        ></div>
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/80 to-transparent"></div>

      <div className="container mx-auto px-4 lg:px-12 flex flex-col items-start md:items-center text-left md:text-center relative z-10">
        <h2
          className={`w-full text-[1.8rem] md:text-[2.2rem] font-bold mb-3 leading-tight tracking-wide ${data.sectionTitleFont}`}
          style={{ color: data.sectionTitleColor }}
        >
          {data.sectionTitle}
        </h2>
        <p className="text-sm md:text-[24px] font-sans text-gray-400 mb-6 lowercase tracking-wide">
          {data.subtitle}
        </p>
        {data.buttonUrl ? (
          <button
            onClick={() => navigateTo(data.buttonUrl)}
            className="inline-flex items-center gap-2 bg-[#ba8426] hover:bg-[#d4a03c] text-white text-[9px] font-bold uppercase tracking-[0.2em] py-3 px-8 transition-colors"
          >
            {data.buttonText}
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 md:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        ) : null}
      </div>
    </section>
  );
}