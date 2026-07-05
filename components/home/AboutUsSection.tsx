import React from 'react';

export default function AboutUsSection() {
  return (
    <section id="about" className="py-24 bg-[#E4DED7] shadow-[inset_0_15px_20px_-15px_rgba(0,0,0,0.1)] border-t border-[#C4BCB3]/40">
      <div className="container mx-auto px-4 lg:px-12 flex flex-col md:flex-row items-start justify-between gap-12 lg:gap-0">
        
        {/* Column 1: Title */}
        <div className="w-full md:w-1/4">
          <h2 className="text-4xl md:text-5xl font-serif text-[#1A1A1A]">
            ABOUT <span className="italic">us</span>
          </h2>
        </div>
        
        {/* Column 2: Text & Link */}
        <div className="w-full md:w-1/3 flex flex-col justify-start">
          <div className="text-lg md:text-xl font-serif leading-relaxed text-[#1A1A1A] mb-8">
            Every tattoo begins<br/>with a conversation.<br/>Every line carries intention.<br/>Every design exists only once.
          </div>
          <a href="#legacy" className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#1A1A1A] hover:text-gray-500 flex items-center gap-2">
            Read Our Story <span className="text-lg leading-none">→</span>
          </a>
        </div>
        
        {/* Column 3: Single Landscape Image */}
        <div className="w-full md:w-[35%] xl:w-1/3">
          <div className="w-full aspect-[16/9] shadow-sm relative overflow-hidden">
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: "url('/about-us.png')" }}
            ></div>
          </div>
        </div>

      </div>
    </section>
  );
}
