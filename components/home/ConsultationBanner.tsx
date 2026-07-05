import React from 'react';

export default function ConsultationBanner() {
  return (
    <section className="py-20 bg-[#D5CEC4]">
      <div className="container mx-auto px-4 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <h3 className="text-3xl font-serif mb-2">Ready to Wear<br/>Your Story?</h3>
          <p className="text-[10px] font-bold tracking-[0.1em] uppercase text-gray-600">Let's start something timeless.</p>
        </div>
        <h2 className="text-4xl md:text-5xl font-serif text-center">LET'S DO CONSULTATION</h2>
        <a href="#booking" className="bg-[#1A1A1A] hover:bg-black text-white text-[10px] font-bold uppercase tracking-[0.15em] py-4 px-10 transition-colors">
          Book Now
        </a>
      </div>
    </section>
  );
}
