'use client';

import React, { useEffect, useState } from 'react';
import { Shield, PenTool, Edit3, ThumbsUp, Users, Award } from 'lucide-react';
import { useInView } from 'framer-motion';

function AnimatedCounter({ end, suffix = "", duration = 2 }: { end: number, suffix?: string, duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let startTime: number | null = null;
      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        
        // easeOutQuart animation for smooth counting
        const easeOut = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeOut * end));

        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          setCount(end);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const stats = [
  { icon: Shield, value: 15, suffix: "+", label: "YEARS OF\nEXPERIENCE", duration: 2.5 },
  { icon: Edit3, value: 100, suffix: "%", label: "CUSTOM\nTATTOO", duration: 2.5 },
  { icon: PenTool, value: 1000, suffix: "+", label: "PROFESSIONAL TATTOO\nCRAFTED", duration: 3 },
  { icon: ThumbsUp, value: 100, suffix: "%", label: "ANYTIME 5\nRECOMMENDATION", duration: 2.5 },
  { icon: Users, value: 1000, suffix: "+", label: "CLIENTS SERVED\nCREATION", duration: 3 },
  { icon: Award, value: null, suffix: "", label: "MULTI INTERNATIONAL\nAWARD WINNING\nARTIST", duration: 2 },
];

// Mobile & Tablet: 4 item pertama (index 0-3)
const mobileTabletStats = stats.slice(0, 4);

export default function StatsBanner() {
  return (
    <section className="py-4 lg:py-12 bg-[#83725b] text-white">
      <div className="container mx-auto px-4 lg:px-12 flex flex-col items-center">
        
        {/* Title: Hidden on mobile & tablet, only desktop (lg+) */}
        <h3 className="hidden lg:block text-2xl font-serif-bold text-white leading-[1.1] mb-10 text-center">
          WHY CLIENTS TRUST GOLDEN YELLOW
        </h3>

        {/* Mobile & Tablet: 4 item 1 baris horizontal dengan text */}
        <div className="flex justify-around items-start w-full lg:hidden">
          {mobileTabletStats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="flex flex-col items-center text-center w-16">
                <Icon className="w-5 h-5 mb-0.5 stroke-[1.5]" />
                <span className="text-[7px] font-bold tracking-[0.15em] uppercase leading-tight whitespace-pre-line">
                  {stat.value !== null && (
                    <span className="text-xs font-bold"><AnimatedCounter end={stat.value} suffix={stat.suffix} duration={stat.duration} /></span>
                  )}
                  {stat.value === null ? (
                    <>{stat.label}</>
                  ) : (
                    <><br/>{stat.label}</>
                  )}
                </span>
              </div>
            );
          })}
        </div>

        {/* Desktop (lg+): Grid 6 item */}
        <div className="hidden lg:grid lg:grid-cols-6 gap-4 w-full">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="flex flex-col items-center justify-start text-center">
                <Icon className="w-10 h-10 mb-3 stroke-[1.5]" />
                <span className="text-[12px] font-bold tracking-[0.15em] uppercase leading-relaxed whitespace-pre-line">
                  {stat.value !== null && (
                    <span className="text-xl"><AnimatedCounter end={stat.value} suffix={stat.suffix} duration={stat.duration} /></span>
                  )}
                  {stat.value === null ? (
                    <>{stat.label}</>
                  ) : (
                    <><br/>{stat.label}</>
                  )}
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}