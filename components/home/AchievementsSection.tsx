'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const achievements = [
  { year: "2018", title: "THE BEST STUDIO", subtitle: "Local Tattoo Expo" },
  { year: "2019", title: "BEST OF SHOW", subtitle: "International Convention" },
  { year: "2020", title: "FIRST BEST TATTOO", subtitle: "Asian Ink Festival" },
  { year: "2021", title: "BEST OF DAY", subtitle: "Thailand Tattoo Expo" },
  { year: "2022", title: "AND MORE", subtitle: "Multiple Awards" },
  { year: "2023", title: "MASTER CRAFT", subtitle: "European Tattoo Show" },
  { year: "2024", title: "BEST REALISM", subtitle: "Global Ink Masters" }
];

const AwardCard = ({ award }: { award: { year: string, title: string, subtitle: string } }) => (
  <div className="flex items-center justify-center relative w-56 h-32 shrink-0 mx-6">
    {/* Left Arch Frame */}
    <Image 
      src="/arch-left.png" 
      alt="Left Frame" 
      width={40} 
      height={96}
      unoptimized
      className="absolute left-0 top-1/2 -translate-y-1/2 opacity-80"
    />

    {/* Text Content */}
    <div className="flex flex-col items-center justify-center text-center px-8 w-full">
      <span className="text-[8px] sm:text-[9px] font-bold tracking-[0.1em] uppercase text-[#1A1A1A] whitespace-normal w-full">{award.title}</span>
      <span className="text-[12px] sm:text-[14px] font-bold my-1 text-[#1A1A1A]">{award.year}</span>
      <span className="text-[7px] sm:text-[8px] font-bold tracking-[0.15em] uppercase text-gray-500 whitespace-normal w-full">{award.subtitle}</span>
    </div>

    {/* Right Arch Frame (Flipped) */}
    <Image 
      src="/arch-left.png" 
      alt="Right Frame" 
      width={40} 
      height={96}
      unoptimized
      className="absolute right-0 top-1/2 -translate-y-1/2 scale-x-[-1] opacity-80"
    />
  </div>
);

export default function AchievementsSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const [activeDot, setActiveDot] = useState(0);

  useEffect(() => {
    // 35s is the total animation time for 7 items
    // We want 3 dots to cycle evenly through the 35 seconds
    const interval = setInterval(() => {
      setActiveDot((prev) => (prev + 1) % 3);
    }, (35000 / 3)); // Change dot every ~11.6 seconds

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let animationFrameId: number;
    let isPaused = false;
    let scrollPos = container.scrollLeft;

    const scroll = () => {
      if (!container) return;
      
      const halfWidth = container.scrollWidth / 2;

      if (!isPaused && !isDragging.current) {
        scrollPos += 0.5; // Scroll speed
        
        if (scrollPos >= halfWidth) {
          scrollPos -= halfWidth;
        }
        
        container.scrollLeft = scrollPos;
      } else {
        // Keep synced when user manually scrolls
        scrollPos = container.scrollLeft;
        
        // Handle infinite scrolling loop during manual swipe
        if (scrollPos >= halfWidth) {
          container.scrollLeft = scrollPos - halfWidth;
          scrollPos = container.scrollLeft;
        } else if (scrollPos <= 0) {
          container.scrollLeft = scrollPos + halfWidth;
          scrollPos = container.scrollLeft;
        }
      }
      animationFrameId = requestAnimationFrame(scroll);
    };

    animationFrameId = requestAnimationFrame(scroll);

    const handleMouseEnter = () => { isPaused = true; };
    const handleMouseLeave = () => { isPaused = false; };
    const handleTouchStart = () => { isDragging.current = true; };
    const handleTouchEnd = () => { isDragging.current = false; };
    
    // Add mouse drag support
    let startX: number;
    let scrollLeft: number;

    const handleMouseDown = (e: MouseEvent) => {
      isDragging.current = true;
      startX = e.pageX - container.offsetLeft;
      scrollLeft = container.scrollLeft;
    };

    const handleMouseLeaveDrag = () => {
      isDragging.current = false;
      isPaused = false;
    };

    const handleMouseUp = () => {
      isDragging.current = false;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      e.preventDefault();
      const x = e.pageX - container.offsetLeft;
      const walk = (x - startX) * 2; // Scroll-fast
      container.scrollLeft = scrollLeft - walk;
    };

    container.addEventListener('mouseenter', handleMouseEnter);
    container.addEventListener('mouseleave', handleMouseLeave);
    
    // Touch events for mobile swiping
    container.addEventListener('touchstart', handleTouchStart);
    container.addEventListener('touchend', handleTouchEnd);
    
    // Mouse events for desktop dragging
    container.addEventListener('mousedown', handleMouseDown);
    container.addEventListener('mouseleave', handleMouseLeaveDrag);
    container.addEventListener('mouseup', handleMouseUp);
    container.addEventListener('mousemove', handleMouseMove);

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (container) {
        container.removeEventListener('mouseenter', handleMouseEnter);
        container.removeEventListener('mouseleave', handleMouseLeave);
        
        container.removeEventListener('touchstart', handleTouchStart);
        container.removeEventListener('touchend', handleTouchEnd);
        
        container.removeEventListener('mousedown', handleMouseDown);
        container.removeEventListener('mouseleave', handleMouseLeaveDrag);
        container.removeEventListener('mouseup', handleMouseUp);
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  return (
    <section className="py-12 bg-[#EBE6E0] border-t border-[#C4BCB3]/30 overflow-hidden relative">
      <div className="container mx-auto px-4 lg:px-12 text-center relative z-10">
        <h2 className="text-xl md:text-2xl font-serif font-bold uppercase tracking-[0.2em] text-[#1A1A1A] mb-8">
          Achievements
        </h2>
      </div>
      
      {/* Horizontal Continuous Scrollable Container */}
      <div className="w-full relative group py-4">
        {/* Gradient Masks for smooth edge fading */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-[#EBE6E0] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-[#EBE6E0] to-transparent z-10 pointer-events-none"></div>

        <div 
          ref={scrollContainerRef}
          className="flex overflow-x-auto hide-scrollbar whitespace-nowrap cursor-grab active:cursor-grabbing"
          style={{ scrollBehavior: 'auto' }}
        >
          <div className="flex w-max">
            {achievements.map((award, i) => (
              <AwardCard key={`orig-${i}`} award={award} />
            ))}
          </div>
        </div>
      </div>
      
      {/* Pagination Dots */}
      <div className="flex justify-center gap-2 mt-6">
        {[0, 1, 2].map((index) => (
          <div 
            key={index} 
            className={`w-1.5 h-1.5 rounded-full transition-colors duration-500 ${
              activeDot === index ? 'bg-[#1A1A1A]' : 'bg-[#C4BCB3]'
            }`}
          ></div>
        ))}
      </div>
    </section>
  );
}
