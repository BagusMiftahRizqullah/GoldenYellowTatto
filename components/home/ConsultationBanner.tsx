import React from 'react';

export default function ConsultationBanner() {
  return (
    <section className="py-6 bg-[#DFD8CF]">
      <div className="container mx-auto px-4 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0">
        <div className="w-full md:w-1/4">
          <h3 className="text-[1.9rem] font-serif-bold text-[#1A1A1A] leading-tight mb-1">Ready to Wear<br/>Your Story?</h3>
          <p className="text-[12px] font-sans text-[#1A1A1A] lowercase tracking-wide">Let's create something timeless<br/>together.</p>
        </div>
        <div className="w-full md:w-2/4 text-center">
          <h2 className="text-[2.5rem] md:text-[2.5rem] font-serif text-[#1A1A1A] tracking-wider uppercase">LET'S DO CONSULTATION</h2>
        </div>
        <div className="w-full md:w-1/4 flex justify-end">
          <a href="#booking" className="bg-[#1A1A1A] hover:bg-black text-white text-[10px] font-bold uppercase tracking-[0.2em] py-4 px-9 transition-colors inline-block">
            Book Now
          </a>
        </div>
      </div>
    </section>
  );
}
