import React from 'react';

export default function CTABanner() {
  return (
    <section className="py-24 bg-[#1A1A1A] text-[#EBE6E0]">
      <div className="container mx-auto px-4 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <h2 className="text-4xl md:text-5xl font-serif mb-4">READY TO WEAR<br/>YOUR STORY?</h2>
          <p className="text-[10px] font-bold tracking-[0.1em] uppercase text-gray-400">Let's start something timeless.</p>
        </div>
        <a href="#booking" className="border border-[#EBE6E0] hover:bg-[#EBE6E0] hover:text-[#1A1A1A] text-[#EBE6E0] text-[10px] font-bold uppercase tracking-[0.15em] py-4 px-10 transition-colors">
          Book Consultation
        </a>
      </div>
    </section>
  );
}
