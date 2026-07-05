'use client';

import React, { useEffect, useState } from 'react';
import { Shield, PenTool, Edit3, ThumbsUp, Users, Award } from 'lucide-react';
import { motion, useAnimation, useInView } from 'framer-motion';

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

export default function StatsBanner() {
  return (
    <section className="py-12 bg-[#83725b] text-white">
      <div className="container mx-auto px-4 lg:px-12 flex flex-col items-center">
        
        <h3 className="text-2xl md:text-2xl font-serif-bold text-white leading-[1.1] mb-10 text-center">
          WHY CLIENTS TRUST GOLDEN YELLOW
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-4 w-full">
          
          <div className="flex flex-col items-center justify-start text-center">
            <Shield className="w-8 h-8 md:w-10 md:h-10 mb-3 stroke-[1.5]" />
            <span className="text-[10px] md:text-[11px] font-bold tracking-[0.15em] uppercase leading-relaxed">
              <span className="text-xl md:text-1xl"><AnimatedCounter end={15} suffix="+" duration={2.5} /></span><br/>YEARS OF<br/>EXPERIENCE
            </span>
          </div>
          
          <div className="flex flex-col items-center justify-start text-center">
            <Edit3 className="w-8 h-8 md:w-10 md:h-10 mb-3 stroke-[1.5]" />
            <span className="text-[10px] md:text-[11px] font-bold tracking-[0.15em] uppercase leading-relaxed">
              <span className="text-xl md:text-1xl"><AnimatedCounter end={100} suffix="%" duration={2.5} /></span><br/>CUSTOM<br/>TATTOO
            </span>
          </div>
          
          <div className="flex flex-col items-center justify-start text-center">
            <PenTool className="w-8 h-8 md:w-10 md:h-10 mb-3 stroke-[1.5]" />
            <span className="text-[10px] md:text-[11px] font-bold tracking-[0.15em] uppercase leading-relaxed">
              <span className="text-xl md:text-1xl"><AnimatedCounter end={1000} suffix="+" duration={3} /></span><br/>PROFESSIONAL TATTOO<br/>CRAFTED
            </span>
          </div>
          
          <div className="flex flex-col items-center justify-start text-center">
            <ThumbsUp className="w-8 h-8 md:w-10 md:h-10 mb-3 stroke-[1.5]" />
            <span className="text-[10px] md:text-[11px] font-bold tracking-[0.15em] uppercase leading-relaxed">
              <span className="text-xl md:text-1xl"><AnimatedCounter end={100} suffix="%" duration={2.5} /></span><br/>ANYTIME 5<br/>RECOMMENDATION
            </span>
          </div>
          
          <div className="flex flex-col items-center justify-start text-center">
            <Users className="w-8 h-8 md:w-10 md:h-10 mb-3 stroke-[1.5]" />
            <span className="text-[10px] md:text-[11px] font-bold tracking-[0.15em] uppercase leading-relaxed">
              <span className="text-xl md:text-1xl"><AnimatedCounter end={1000} suffix="+" duration={3} /></span><br/>CLIENTS SERVED<br/>CREATION
            </span>
          </div>
          
          <div className="flex flex-col items-center justify-start text-center">
            <Award className="w-8 h-8 md:w-10 md:h-10 mb-3 stroke-[1.5]" />
            <span className="text-[10px] md:text-[12px] font-bold tracking-[0.15em] uppercase leading-relaxed">
              MULTI INTERNATIONAL<br/>AWARD WINNING<br/>ARTIST
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
