import React from 'react';

export default function CTABanner() {
  return (
    <section className="relative py-12 bg-[#2a2a2a] text-[#ede8e1] overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        role="img"
        aria-label="Black and grey back tattoo masterpiece"
        className="absolute inset-0 bg-cover bg-center mix-blend-luminosity opacity-40"
        style={{ backgroundImage: "url('/about-us.webp')" }} // You can replace this with the actual back tattoo image
      ></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/80 to-transparent"></div>

      <div className="container mx-auto px-4 lg:px-12 flex flex-col relative z-10">
        <div className="w-full md:w-1/2">
          <h2 className="text-[1.8rem] md:text-[2.2rem] font-serif mb-3 leading-tight tracking-wide">
            READY TO WEAR<br/>YOUR STORY?
          </h2>
          <p className="text-[9px] font-sans text-gray-400 mb-6 lowercase tracking-wide">
            Let's create something timeless<br/>together.
          </p>
          <a href="#booking" className="inline-block border border-gray-500/30 bg-[#333]/50 hover:bg-[#EBE6E0] hover:text-[#1A1A1A] text-gray-300 text-[9px] font-bold uppercase tracking-[0.2em] py-3 px-8 transition-colors">
            Book Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
