'use client';

import React, { useEffect, useState } from 'react';
import { ShieldCheck, Trophy, Gem, PlusCircle, Users } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ShieldCheck,
  Trophy,
  Gem,
  PlusCircle,
  Users,
};

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface StatsBannerData {
  sectionTitle: string;
  sectionTitleColor: string;
  sectionTitleFont: string;
  items: Feature[];
}

export default function StatsBanner() {
  const [data, setData] = useState<StatsBannerData | null>(null);

  useEffect(() => {
    fetch("/api/admin/landing-page/stats")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch(() => {});
  }, []);

  if (!data?.items?.length) return null;

  return (
    <section className="py-16 bg-[#f4efed] text-foreground border-y border-black/5">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Title */}
        <h3
          className={`text-xl md:text-2xl font-bold text-center mb-12 tracking-wide ${data.sectionTitleFont}`}
          style={{ color: data.sectionTitleColor }}
        >
          {data.sectionTitle}
        </h3>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-6">
          {data.items.map((feature, i) => {
            const Icon = iconMap[feature.icon] || ShieldCheck;
            return (
              <div key={i} className="flex flex-col items-center text-center px-2">
                <div className="mb-5 text-[#ba8426]">
                  <Icon className="w-[42px] h-[42px] stroke-[1.5]" />
                </div>
                <h4 className="text-[13px] md:text-sm font-bold tracking-[0.1em] uppercase mb-4 whitespace-pre-line h-auto lg:h-[40px] flex items-center justify-center">
                  {feature.title}
                </h4>
                <p className="text-[14px] leading-[1.6] text-foreground/80 max-w-[240px]">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
}