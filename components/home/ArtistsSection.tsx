import React from 'react';

export default function ArtistsSection() {
  const artists = [
    { name: 'YUDA', role: 'Founder / Realism' },
    { name: 'DUKE', role: 'Japanese / Black & Grey' },
    { name: 'DEVA', role: 'Realism / Blackwork' },
    { name: 'ADIT', role: 'Fine Line / Minimalist' }
  ];

  return (
    <section className="py-12 bg-[#ede8e1]">
      <div className="container mx-auto px-4 lg:px-12 relative">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-[2rem] font-serif text-[#1A1A1A] tracking-wide">ARTISTS</h2>
          <a href="#" className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#1A1A1A] hover:text-gray-500 flex items-center gap-2">
            View All Artists <span className="text-sm leading-none">→</span>
          </a>
        </div>
        
        {/* Navigation Arrow (Right) */}
        <div className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 items-center justify-center text-gray-400 cursor-pointer hover:text-[#1A1A1A]">
          <span className="text-xl font-light">›</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pr-0 md:pr-8">
          {artists.map((person, i) => (
            <div key={i} className="flex flex-col text-center">
              <div className="aspect-[4/3] bg-[#333] mb-4 w-full object-cover">
                {/* Placeholder for actual image */}
              </div>
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#1A1A1A]">{person.name}</span>
              <span className="text-[8px] font-sans text-gray-500 tracking-wide mt-[2px]">{person.role}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
