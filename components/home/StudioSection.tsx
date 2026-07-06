import React from 'react';

export default function StudioSection() {
  return (
    <section id="studio" className="py-12 bg-[#ede8e1]">
      <div className="container mx-auto px-4 lg:px-12 flex flex-col md:flex-row items-start gap-8 md:gap-16">
        <div className="w-full md:w-[35%] xl:w-1/3">
          <h2 className="text-[2rem] font-serif text-[#1A1A1A] leading-none mb-6">
            <span className="italic block mb-1">Our</span>
            <span className="ml-4 tracking-wide">STUDIO</span>
          </h2>
          <p className="text-[1.2rem] font-serif-bold text-[#1A1A1A] mb-6 leading-relaxed">
            A Private Space.<br/>Designed for<br/>Comfort and Focus.
          </p>
          <p className="text-[12px] font-sans text-gray-600 mb-8 leading-loose max-w-[280px]">
            Every detail of our studio is<br/>designed to give you the best<br/>experience—clean, comfortable,<br/>and professional.
          </p>
          <a href="/studio" className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#1A1A1A] hover:text-gray-500 flex items-center gap-2">
            Explore Studio <span className="text-sm leading-none">→</span>
          </a>
        </div>
        <div className="w-full md:w-[65%] xl:w-2/3">
          <div 
            role="img"
            aria-label="Inside our premium tattoo studio in Bali"
            className="w-full aspect-[21/9] bg-[#333] bg-cover bg-center"
            style={{ backgroundImage: "url('/about-us.webp')" }}
          ></div>
        </div>
      </div>
    </section>
  );
}
