'use client';

import React, { useEffect, useState } from 'react';

interface Stat {
  value: string;
  label: string;
}

interface StudioData {
  labelText: string;
  labelTextColor: string;
  heading: string;
  headingColor: string;
  headingFont: string;
  description: string;
  descriptionColor: string;
  stats: Stat[];
  accentColor: string;
}

export default function StudioSection() {
  const [data, setData] = useState<StudioData | null>(null);

  useEffect(() => {
    fetch("/api/admin/landing-page/studio")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch(() => {});
  }, []);

  if (!data?.heading) return null;

  return (
    <section className="py-20 md:py-28 bg-[#f4efed] relative overflow-hidden">
      {/* Background decorative */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#C9A74B]/[0.03] rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-12">
        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-20">
          {/* Left: Text Content */}
          <div className="w-full lg:w-1/2">
            {/* Label */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[1px] bg-[#C9A74B]/60" />
              <p
                className="text-[10px] font-bold tracking-[0.25em] uppercase"
                style={{ color: data.labelTextColor }}
              >
                {data.labelText}
              </p>
            </div>

            {/* Heading */}
            <h2
              className={`text-[2rem] md:text-[2.8rem] lg:text-[3.2rem] font-serif font-bold leading-tight mb-6 ${data.headingFont}`}
              style={{ color: data.headingColor }}
              dangerouslySetInnerHTML={{ __html: data.heading }}
            />

            {/* Description */}
            <p
              className="text-sm md:text-base leading-relaxed max-w-lg"
              style={{ color: data.descriptionColor }}
            >
              {data.description}
            </p>
          </div>

          {/* Right: Stats */}
          <div className="w-full lg:w-1/2">
            <div className="grid grid-cols-3 gap-6 md:gap-10">
              {(data.stats || []).map((stat, i) => (
                <div key={i} className="text-center group">
                  <div
                    className="text-[2.2rem] md:text-[2.8rem] font-serif font-bold mb-2 group-hover:scale-105 transition-transform duration-300"
                    style={{ color: data.accentColor }}
                  >
                    {stat.value}
                  </div>
                  <p className="text-[10px] md:text-[11px] font-bold tracking-[0.15em] uppercase text-[#6b6560]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}