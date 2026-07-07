import React from 'react';

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="pt-4 md:pt-20 pb-4 md:pb-20 bg-[#ede8e1]">
      <div className="container mx-auto px-4 lg:px-12">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-[2rem] font-serif text-[#1A1A1A] tracking-wide">PORTFOLIO</h2>
          <a href="#gallery" className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#1A1A1A] hover:text-gray-500 flex items-center gap-2">
            View All Work <span className="text-[12px]">→</span>
          </a>
        </div>
        
        {/* Horizontal scrollable container for mobile, 5 columns grid on desktop */}
        <div className="flex overflow-x-auto md:grid md:grid-cols-5 gap-4 pb-8 md:pb-0 snap-x snap-mandatory hide-scrollbar">
          {[1,2,3,4,5].map((i) => (
            <div key={i} className="flex-none w-[75vw] sm:w-[45vw] md:w-auto flex flex-col text-center snap-center group cursor-pointer">
              <div className="aspect-[4/5] bg-[#333] mb-4 w-full relative overflow-hidden">
                <img src={`/${i}tatoexample.png`} alt={`Tattoo ${i}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
              </div>
              <span className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#1A1A1A]">TATTOO PHOTO</span>
              <span className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#1A1A1A] mt-1">{i}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
