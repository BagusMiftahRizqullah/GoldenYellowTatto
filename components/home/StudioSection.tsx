import React from 'react';

export default function StudioSection() {
  return (
    <section id="studio" className="py-24 bg-[#EBE6E0]">
      <div className="container mx-auto px-4 lg:px-12 flex flex-col md:flex-row items-center gap-16">
        <div className="w-full md:w-1/3">
          <h2 className="text-4xl font-serif mb-8">
            <span className="italic">Our</span><br/>STUDIO
          </h2>
          <p className="text-lg font-serif mb-6 leading-relaxed">
            A Private Space.<br/>Designed for<br/>Comfort and Focus.
          </p>
          <p className="text-sm text-gray-600 mb-8 max-w-sm">
            Every detail of our studio is designed to give you the best experience—clean, comfortable, and professional.
          </p>
          <a href="#" className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#1A1A1A] hover:text-gray-500 flex items-center gap-2">
            Explore Studio <span className="text-lg leading-none">→</span>
          </a>
        </div>
        <div className="w-full md:w-2/3">
          <div className="w-full aspect-video bg-gray-300"></div>
        </div>
      </div>
    </section>
  );
}
