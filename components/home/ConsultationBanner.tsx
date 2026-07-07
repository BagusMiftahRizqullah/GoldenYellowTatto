import React from 'react';

export default function ConsultationBanner() {
  return (
    <section className="py-2 md:py-3 lg:py-6 bg-[#0f0b0a]">
      <div className="container mx-auto px-4 lg:px-12 flex flex-col md:flex-row lg:flex-row justify-between items-center gap-2 md:gap-4 lg:gap-0">
        <div className="w-full lg:w-1/4 hidden lg:block">
          <h3 className="text-[1.9rem] font-serif-bold text-[#ba8426] leading-tight mb-1">Ready to Wear<br/>Your Story?</h3>
          <p className="text-[12px] font-sans text-white/60 lowercase tracking-wide">Let's create something timeless<br/>together.</p>
        </div>
        <div className="w-full md:w-auto lg:w-2/4 text-center md:text-left lg:text-center">
          <h2 className="text-[1.8rem] md:text-[2rem] lg:text-[2.5rem] font-serif text-[#ba8426] tracking-wider uppercase">LET'S DO CONSULTATION</h2>
        </div>
        <div className="w-full md:w-auto lg:w-1/4 flex justify-center md:justify-end lg:justify-end">
          <a href="/booking" className="bg-[#ba8426] hover:bg-[#a37320] text-white text-[10px] font-bold uppercase tracking-[0.2em] py-3 md:py-4 px-8 md:px-9 transition-colors inline-block">
            Book Now
          </a>
        </div>
      </div>
    </section>
  );
}
