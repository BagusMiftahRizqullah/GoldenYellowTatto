'use client';

import React, { useEffect, useRef, useState } from 'react';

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
    {/* Left Laurel Wreath SVG */}
    <svg className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-24 text-[#C4BCB3]" viewBox="0 0 45 100" fill="currentColor" opacity="0.8">
      <path d="M43.7,11.2C35.5,14.6,29,21.5,25.5,29.9c-0.6,1.4-1.2,3-1.4,4.5c2.1-3.6,5.3-6.5,9.2-8.3c1.4-0.6,3-1.1,4.5-1.4 C36.2,19.9,38.8,15,43.7,11.2z"/>
      <path d="M37.8,24.3c-7.3,1.9-13.3,7.2-16.1,14.7c-0.5,1.4-1,3-1.1,4.6c1.7-3.7,4.6-6.8,8.2-8.8c1.3-0.7,2.8-1.3,4.4-1.6 C31.7,31,33.7,26.7,37.8,24.3z"/>
      <path d="M31.9,37.4c-6.8,0.2-12.7,4.3-16,10.6c-0.6,1.2-1,2.6-1.3,4.1c1.2-3.8,3.5-7.1,6.8-9.3c1.2-0.8,2.6-1.5,4-1.9 C27,39.3,28.7,37.8,31.9,37.4z"/>
      <path d="M26.4,50.7c-5.8-1.5-11.5,1.2-15.5,6.5c-0.7,1-1.3,2.2-1.7,3.5c0.7-3.8,2.3-7.2,5.2-9.8c1.1-1,2.4-1.8,3.8-2.3 C19.9,47.8,21.8,48,26.4,50.7z"/>
      <path d="M22.5,64.2c-4.4-3.1-9.9-1.9-14.5,2.4c-0.8,0.8-1.5,1.7-2.1,2.8c0.2-3.8,1.2-7.4,3.5-10.2c1-1.1,2.1-2,3.4-2.7 C14.3,56.1,16.5,58,22.5,64.2z"/>
      <path d="M20.2,77.9c-2.9-4.5-7.9-4.9-13.1-1.6c-0.9,0.6-1.7,1.2-2.4,2.1c-0.3-3.6,0.2-7.3,1.9-10.4c0.8-1.1,1.8-2.1,3-2.9 C10.9,64.6,13.4,68.4,20.2,77.9z"/>
      <path d="M19.7,91.8c-1.2-5.1-5.6-7.5-11.3-5.5c-1,0.3-1.9,0.7-2.7,1.3c-0.9-3.4-0.8-6.9,0.3-10.1c0.7-1.1,1.5-2.2,2.5-3 C9.6,74.2,12.5,80.1,19.7,91.8z"/>
      <path d="M18.8,100c1.1-11.7,4.5-23,10.2-33.1c1.5-2.6,3.2-5.1,5-7.4c-1.3,4.4-2,9-2,13.7c0,13,4.1,25.3,11.5,35.6c0.5,0.7,0.1,1.8-0.8,1.8 c-8-0.2-15.9-2.1-23.2-5.7C19,104.7,18.7,103.5,18.8,100z"/>
    </svg>

    {/* Text Content */}
    <div className="flex flex-col items-center justify-center text-center px-8 w-full">
      <span className="text-[8px] sm:text-[9px] font-bold tracking-[0.1em] uppercase text-[#1A1A1A] whitespace-normal w-full">{award.title}</span>
      <span className="text-[12px] sm:text-[14px] font-bold my-1 text-[#1A1A1A]">{award.year}</span>
      <span className="text-[7px] sm:text-[8px] font-bold tracking-[0.15em] uppercase text-gray-500 whitespace-normal w-full">{award.subtitle}</span>
    </div>

    {/* Right Laurel Wreath SVG (Flipped) */}
    <svg className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-24 text-[#C4BCB3] scale-x-[-1]" viewBox="0 0 45 100" fill="currentColor" opacity="0.8">
      <path d="M43.7,11.2C35.5,14.6,29,21.5,25.5,29.9c-0.6,1.4-1.2,3-1.4,4.5c2.1-3.6,5.3-6.5,9.2-8.3c1.4-0.6,3-1.1,4.5-1.4 C36.2,19.9,38.8,15,43.7,11.2z"/>
      <path d="M37.8,24.3c-7.3,1.9-13.3,7.2-16.1,14.7c-0.5,1.4-1,3-1.1,4.6c1.7-3.7,4.6-6.8,8.2-8.8c1.3-0.7,2.8-1.3,4.4-1.6 C31.7,31,33.7,26.7,37.8,24.3z"/>
      <path d="M31.9,37.4c-6.8,0.2-12.7,4.3-16,10.6c-0.6,1.2-1,2.6-1.3,4.1c1.2-3.8,3.5-7.1,6.8-9.3c1.2-0.8,2.6-1.5,4-1.9 C27,39.3,28.7,37.8,31.9,37.4z"/>
      <path d="M26.4,50.7c-5.8-1.5-11.5,1.2-15.5,6.5c-0.7,1-1.3,2.2-1.7,3.5c0.7-3.8,2.3-7.2,5.2-9.8c1.1-1,2.4-1.8,3.8-2.3 C19.9,47.8,21.8,48,26.4,50.7z"/>
      <path d="M22.5,64.2c-4.4-3.1-9.9-1.9-14.5,2.4c-0.8,0.8-1.5,1.7-2.1,2.8c0.2-3.8,1.2-7.4,3.5-10.2c1-1.1,2.1-2,3.4-2.7 C14.3,56.1,16.5,58,22.5,64.2z"/>
      <path d="M20.2,77.9c-2.9-4.5-7.9-4.9-13.1-1.6c-0.9,0.6-1.7,1.2-2.4,2.1c-0.3-3.6,0.2-7.3,1.9-10.4c0.8-1.1,1.8-2.1,3-2.9 C10.9,64.6,13.4,68.4,20.2,77.9z"/>
      <path d="M19.7,91.8c-1.2-5.1-5.6-7.5-11.3-5.5c-1,0.3-1.9,0.7-2.7,1.3c-0.9-3.4-0.8-6.9,0.3-10.1c0.7-1.1,1.5-2.2,2.5-3 C9.6,74.2,12.5,80.1,19.7,91.8z"/>
      <path d="M18.8,100c1.1-11.7,4.5-23,10.2-33.1c1.5-2.6,3.2-5.1,5-7.4c-1.3,4.4-2,9-2,13.7c0,13,4.1,25.3,11.5,35.6c0.5,0.7,0.1,1.8-0.8,1.8 c-8-0.2-15.9-2.1-23.2-5.7C19,104.7,18.7,103.5,18.8,100z"/>
    </svg>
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
            {achievements.map((award, i) => (
              <AwardCard key={`dup-${i}`} award={award} />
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
