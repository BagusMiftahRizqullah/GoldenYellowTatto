import React from 'react';

const stats = [
  { value: "12k+", label: "Happy Clients" },
  { value: "500+", label: "Custom Designs" },
  { value: "10+", label: "Years Experience" },
];

export default function StudioSection() {
  return (
    <section className="py-20 md:py-28 bg-[#f4efed] relative overflow-hidden">
      {/* Background decorative */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#C9A74B]/[0.03] rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-12">
        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-20">
          {/* Left: Text Content */}
          <div className="w-full lg:w-1/2">
            {/* Label */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[1px] bg-[#C9A74B]/60" />
              <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#C9A74B]">
                Craft & Philosophy
              </p>
            </div>

            {/* Heading */}
            <h2 className="text-[2rem] md:text-[2.8rem] lg:text-[3.2rem] font-serif font-bold text-[#1a1512] leading-tight mb-6">
              WHY GOLDEN <span className="italic font-normal">Yellow</span>
            </h2>

            {/* Description */}
            <p className="text-sm md:text-base text-[#6b6560] leading-relaxed max-w-lg">
              We believe a tattoo is not just ink on skin — it's a story, a memory, 
              a piece of art that lives with you forever. Our studio in Canggu, Bali 
              combines world-class craftsmanship with a deeply personal approach to 
              every design.
            </p>
          </div>

          {/* Right: Stats */}
          <div className="w-full lg:w-1/2">
            <div className="grid grid-cols-3 gap-6 md:gap-10">
              {stats.map((stat, i) => (
                <div key={i} className="text-center group">
                  <div className="text-[2.2rem] md:text-[2.8rem] font-serif font-bold text-[#C9A74B] mb-2 group-hover:scale-105 transition-transform duration-300">
                    {stat.value}
                  </div>
                  <p className="text-[10px] md:text-[11px] font-bold tracking-[0.15em] uppercase text-[#6b6560]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}