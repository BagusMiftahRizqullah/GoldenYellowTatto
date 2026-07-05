'use client';
import React, { useEffect, useState } from 'react';

export default function LegacyTimelineSection() {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);

  useEffect(() => {
    // Reveal one item every 500ms for a cascading fade-in effect
    const totalItems = 8; // Based on the timeline array length
    let currentItem = 0;
    
    const interval = setInterval(() => {
      if (currentItem < totalItems) {
        setVisibleItems(prev => [...prev, currentItem]);
        currentItem++;
      } else {
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="Legacy Timeline" className="py-12 bg-[#ede8e1] border-t border-[#C4BCB3]/30">
      <div className="container mx-auto px-4 lg:px-12 flex flex-col md:flex-row gap-12 lg:gap-24">
        {/* Left Column: FAQ & Text */}
        <div className="w-full md:w-[40%]">
          <h2 className="text-[2rem] font-serif text-[#1A1A1A] mb-8">Legacy Timeline</h2>
          
          <p className="text-[11px] text-[#1A1A1A] font-medium mb-6">
            Experience that shapes every masterpiece.
          </p>
          
          <p className="text-[11px] text-gray-600 mb-6 leading-[1.8] max-w-[320px]">
            Golden Yellow Tattoo was founded in 2015,<br/>
            but our journey started long before that.<br/>
            Our founder has been dedicated to the art<br/>
            of tattooing since 2008.
          </p>
          
          <p className="text-[11px] text-gray-600 mb-8 leading-[1.8] max-w-[320px]">
            We have earned numerous Best Tattoo Awards<br/>
            at local conventions and international events.<br/><br/>
            Today, our artists continue to bring experience,<br/>
            passion, and discipline to every piece we create.
          </p>
          
          <a href="#" className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#1A1A1A] hover:text-gray-500 flex items-center gap-2">
            Read Our Full Story <span className="text-sm leading-none">→</span>
          </a>
        </div>
        
        {/* Right Column: Legacy Timeline */}
        <div id="legacy" className="w-full md:w-[60%] flex">
          
          {/* Vertical Line Container */}
          <div className="relative w-8 shrink-0 flex justify-center">
            {/* The continuous vertical line */}
            <div className="absolute top-2 bottom-0 w-[1px] bg-gray-400/50"></div>
          </div>

          {/* Timeline Content */}
          <div className="space-y-6 relative py-0 flex-1">
            {[
              { year: "2008", title: "The Journey Begins", desc: "The journey started with a passion for tattooing\nand a commitment to mastering the craft." },
              { year: "2015", title: "First Best Tattoo Award", desc: "Recognized as The Best at local tattoo conventions." },
              { year: "2016", title: "International Recognition", desc: "Our work gained attention at international events." },
              { year: "2018", title: "Golden Yellow Tattoo Founded", desc: "Golden Yellow Tattoo was established with one vision\nto create timeless, original tattoos at the highest standard." },
              { year: "2019", title: "Australia Awards", desc: "Winner of multiple awards in Australian tattoo events." },
              { year: "2020", title: "Malaysia Awards", desc: "Recognized and awarded in Malaysian tattoo conventions." },
              { year: "2022", title: "Thailand Awards", desc: "Awarded in Thailand for our outstanding works." },
              { year: "Today", title: "Thousands of Stories. One Standard.", desc: "Continuing to create meaningful tattoos for clients\naround the world." }
            ].map((item, i) => (
              <div 
                key={i} 
                className={`relative transition-all duration-1000 ease-out ${
                  visibleItems.includes(i) 
                    ? 'opacity-100 translate-x-0' 
                    : 'opacity-0 -translate-x-4'
                }`}
              >
                {/* Tiny dot positioned exactly on the line */}
                <div className="absolute -left-[18px] top-[6px] w-[5px] h-[5px] bg-gray-600 rounded-full z-10"></div>
                
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-8 items-start pl-4">
                  <span className="text-[11px] font-bold text-[#1A1A1A] sm:w-16 shrink-0 mt-[2px]">{item.year}</span>
                  <div>
                    <h4 className="text-[11px] font-bold text-[#1A1A1A] mb-1">{item.title}</h4>
                    <p className="text-[10px] text-gray-500 leading-relaxed whitespace-pre-line">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
