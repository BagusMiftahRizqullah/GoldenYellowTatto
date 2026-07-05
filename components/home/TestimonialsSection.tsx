import React from 'react';

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-[#EBE6E0]">
      <div className="container mx-auto px-4 lg:px-12">
        <div className="flex justify-between items-end mb-12 border-b border-[#C4BCB3]/50 pb-6">
          <h2 className="text-[11px] font-bold tracking-[0.2em] uppercase">Testimonial</h2>
          <a href="#" className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#1A1A1A] hover:text-gray-500 flex items-center gap-2">
            View All Artists <span className="text-lg leading-none">→</span>
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['Yuda', 'Duke', 'Deva', 'Adit'].map((name, i) => (
            <div key={i} className="flex flex-col text-center">
              <div className="aspect-square bg-gray-300 mb-4"></div>
              <span className="text-[10px] font-bold tracking-[0.15em] uppercase">{name}</span>
              <span className="text-[9px] text-gray-500 uppercase tracking-widest mt-1">Japanese / Black & Grey</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
