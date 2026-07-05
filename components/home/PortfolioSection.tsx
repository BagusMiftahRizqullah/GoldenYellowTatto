import React from 'react';

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="py-24 bg-[#EBE6E0]">
      <div className="container mx-auto px-4 lg:px-12">
        <div className="flex justify-between items-end mb-12 border-b border-[#C4BCB3]/50 pb-6">
          <h2 className="text-3xl font-serif">PORTFOLIO</h2>
          <a href="#gallery" className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#1A1A1A] hover:text-gray-500 flex items-center gap-2">
            View All Work <span className="text-lg leading-none">→</span>
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[1,2,3,4].map((i) => (
            <div key={i} className="flex flex-col text-center">
              <div className="aspect-[3/4] bg-gray-300 mb-4"></div>
              <span className="text-[9px] font-bold tracking-[0.15em] uppercase text-gray-500">Tattoo Photo</span>
              <span className="text-[9px] font-bold tracking-[0.15em] uppercase text-gray-500">{i}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
