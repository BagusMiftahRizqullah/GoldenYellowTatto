'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface ConsultationData {
  sectionTitle: string;
  sectionTitleColor: string;
  sectionTitleFont: string;
  subtitle: string;
  subtitleLine1: string;
  subtitleLine2: string;
  buttonText: string;
  buttonUrl: string;
}

function BookingButton({ url, children }: { url: string | undefined; children: React.ReactNode }) {
  const router = useRouter();

  if (!url) return null;

  return (
    <button
      onClick={() => router.push(url)}
      className="bg-[#ba8426] hover:bg-[#a37320] text-white text-[8px] md:text-[10px] font-bold uppercase tracking-[0.15em] py-2 md:py-4 px-4 md:px-9 transition-colors inline-block whitespace-nowrap"
    >
      {children}
    </button>
  );
}

export default function ConsultationBanner() {
  const [data, setData] = useState<ConsultationData | null>(null);

  useEffect(() => {
    fetch("/api/admin/landing-page/consultation")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch(() => {});
  }, []);

  if (!data?.sectionTitle) return null;

  return (
    <section className="py-8 md:py-10 lg:py-6 bg-[#0f0b0a]">
      <div className="container mx-auto px-4 lg:px-12 flex flex-row justify-between items-center gap-1.5 md:gap-4 lg:gap-0">
        <div className="hidden lg:block lg:w-1/4">
          <h3 
            className={`text-[1.9rem] font-serif-bold leading-tight mb-1 ${data.sectionTitleFont}`}
            style={{ color: data.sectionTitleColor }}
          >
            {data.subtitleLine1}<br/>{data.subtitleLine2}
          </h3>
          <p className="text-[12px] font-sans text-white/60 lowercase tracking-wide">{data.subtitle}</p>
        </div>
        <div className="text-left lg:text-center lg:w-2/4 shrink-0">
          <h2 className={`text-[0.85rem] md:text-[2rem] lg:text-[2.5rem] font-serif tracking-wider uppercase whitespace-nowrap ${data.sectionTitleFont}`}
          style={{ color: data.sectionTitleColor }}>
            {data.sectionTitle}
          </h2>
        </div>
        <div className="flex justify-end lg:justify-end lg:w-1/4 shrink-0">
          <BookingButton url={data.buttonUrl}>{data.buttonText}</BookingButton>
        </div>
      </div>
    </section>
  );
}