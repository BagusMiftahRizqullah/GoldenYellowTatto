import React from 'react';

export default function AboutUsSection() {
  return (
    <section id="about" className="py-10 bg-[#E4DED7] shadow-[inset_0_15px_20px_-15px_rgba(0,0,0,0.1)] border-t border-[#C4BCB3]/40">
      <div className="container mx-auto px-4 lg:px-12 flex flex-col md:flex-row items-start justify-between gap-10 md:gap-8">
        
        {/* Column 1: Title */}
        <div className="w-full md:w-1/4 shrink-0 mt-4 md:mt-0">
          <h2 className="text-4xl md:text-5xl font-serif text-[#1A1A1A] font-bold tracking-tighter text-center md:text-left">
            ABOUT <span className="italic font-normal tracking-normal">us</span>
          </h2>
        </div>
        
        {/* Column 2: Text & Link */}
        <div className="w-full md:w-1/3 flex flex-col justify-start mt-4 md:mt-0 items-center md:items-start text-center md:text-left">
          <div className="text-xl md:text-[22px] font-serif font-bold leading-[1.6] text-[#1A1A1A] mb-8">
            Every tattoo begins<br/>
            with a conversation.<br/>
            Every line carries intention.<br/>
            Every design exists only once.
          </div>
          <a href="#legacy" className="text-[14px] font-bold tracking-[0.15em] uppercase text-[#1A1A1A] hover:text-gray-500 flex items-center gap-2">
            READ OUR STORY <span>→</span>
          </a>
        </div>
        
        {/* Column 3: Single Landscape Image */}
        <div className="w-full md:w-[40%] xl:w-1/3 shrink-0">
          <div className="w-full aspect-[16/9] shadow-sm relative overflow-hidden">
            <div 
              role="img"
              aria-label="Tattoo artists working in the studio"
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: "url('/about-us.webp')" }}
            ></div>
          </div>
        </div>

      </div>
    </section>
  );
}
