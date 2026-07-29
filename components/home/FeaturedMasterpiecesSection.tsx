'use client';
import React, { useEffect, useRef, useState } from 'react';
import OptimizedImage from '@/components/ui/OptimizedImage';

export default function FeaturedMasterpiecesSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Once visible, stop observing
          if (sectionRef.current) observer.unobserve(sectionRef.current);
        }
      },
      { threshold: 0.1 } // Trigger when 10% of the section is visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const masterpieces = [
    {
      id: 1,
      title: "The Guardian Spirit",
      style: "Japanese Full Backpiece",
      sessions: "6 Sessions",
      hours: "45+ Hours",
      story: "A masterful composition blending traditional Irezumi motifs with modern shading techniques. The design symbolizes protection and perseverance, tailored meticulously to flow with the client's natural musculature.",
      image: "/about-us.webp" // Using existing image as placeholder
    },
    {
      id: 2,
      title: "Ethereal Flora",
      style: "Fine Line / Realism Sleeve",
      sessions: "3 Sessions",
      hours: "18 Hours",
      story: "Delicate and precise, this piece captures the fragile beauty of botanical elements. Utilizing single-needle techniques, we achieved a soft, translucent effect that ages gracefully over time.",
      image: "/about-us.webp"
    },
    {
      id: 3,
      title: "Geometric Genesis",
      style: "Blackwork & Sacred Geometry",
      sessions: "4 Sessions",
      hours: "28 Hours",
      story: "An exploration of symmetry and bold contrast. This chest piece utilizes heavy black saturation alongside intricate dot-work mandalas, creating an optical illusion of depth and spiritual resonance.",
      image: "/about-us.webp"
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="featured-masterpieces" 
      className="py-16 bg-[#ede8e1] overflow-hidden"
    >
      <div className="container mx-auto px-4 lg:px-12">
        
        {/* Section Header */}
        <div className={`mb-12 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-[2rem] font-serif text-[#1A1A1A] tracking-wide mb-2">FEATURED MASTERPIECES</h2>
          <p className="text-[11px] font-sans text-gray-500 uppercase tracking-[0.15em]">Signature Works of Craftsmanship</p>
        </div>

        {/* Masterpieces List */}
        <div className="space-y-16">
          {masterpieces.map((item, index) => (
            <div 
              key={item.id} 
              className={`flex flex-col lg:flex-row gap-8 lg:gap-12 items-center transition-all duration-1000 delay-[${index * 200}ms] transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            >
              
              {/* Image Container - Full width on mobile, 60% on desktop */}
              <div className="w-full lg:w-3/5">
                <div className="relative aspect-[16/9] md:aspect-[21/9] lg:aspect-[16/9] overflow-hidden bg-[#333]">
                  {/* Using standard img with loading="lazy" for performance */}
                  <OptimizedImage
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="mix-blend-luminosity opacity-80 hover:opacity-100 hover:scale-105 transition-all duration-700 ease-out"
                    placeholderColor="#d5cfc9"
                  />
                </div>
              </div>

              {/* Content Container */}
              <div className="w-full lg:w-2/5 flex flex-col justify-center">
                <h3 className="text-3xl font-serif text-[#1A1A1A] mb-2">{item.title}</h3>
                <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-6">{item.style}</h4>
                
                <div className="flex gap-8 mb-6 border-y border-[#C4BCB3]/30 py-4">
                  <div>
                    <span className="block text-[8px] font-bold uppercase tracking-widest text-gray-400 mb-1">Timeline</span>
                    <span className="text-[13px] font-serif font-bold text-[#1A1A1A]">{item.sessions}</span>
                  </div>
                  <div>
                    <span className="block text-[8px] font-bold uppercase tracking-widest text-gray-400 mb-1">Dedication</span>
                    <span className="text-[13px] font-serif font-bold text-[#1A1A1A]">{item.hours}</span>
                  </div>
                </div>
                
                <p className="text-[12px] font-sans text-gray-600 leading-relaxed">
                  {item.story}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}