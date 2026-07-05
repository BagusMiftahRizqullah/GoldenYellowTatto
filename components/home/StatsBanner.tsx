import React from 'react';

export default function StatsBanner() {
  return (
    <section className="py-16 bg-[#4A453F] text-[#EBE6E0]">
      <div className="container mx-auto px-4 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-[#EBE6E0]/20">
          <div className="flex flex-col items-center justify-center">
            <span className="text-3xl font-serif mb-2">15+</span>
            <span className="text-[9px] font-bold tracking-[0.15em] uppercase">Years<br/>Experience</span>
          </div>
          <div className="flex flex-col items-center justify-center">
            <span className="text-3xl font-serif mb-2">9K</span>
            <span className="text-[9px] font-bold tracking-[0.15em] uppercase">Tattoos<br/>Completed</span>
          </div>
          <div className="flex flex-col items-center justify-center">
            <span className="text-3xl font-serif mb-2">2018</span>
            <span className="text-[9px] font-bold tracking-[0.15em] uppercase">First International<br/>Award</span>
          </div>
          <div className="flex flex-col items-center justify-center">
            <span className="text-3xl font-serif mb-2">100%</span>
            <span className="text-[9px] font-bold tracking-[0.15em] uppercase">Satisfaction<br/>Rate</span>
          </div>
        </div>
      </div>
    </section>
  );
}
