import React from 'react';

export default function FAQLegacySection() {
  return (
    <section id="faq" className="py-24 bg-[#EBE6E0] border-t border-[#C4BCB3]/30">
      <div className="container mx-auto px-4 lg:px-12 flex flex-col md:flex-row gap-16">
        <div className="w-full md:w-1/3">
          <h2 className="text-4xl font-serif mb-8">FAQ</h2>
          <p className="text-sm text-gray-600 mb-6 font-bold">Experience that shapes every masterpiece.</p>
          <p className="text-sm text-gray-600 mb-6 leading-relaxed">
            Golden Yellow Tattoo was founded in 2015, but our journey started long before that. Our founder has been dedicated to the art of tattooing since 2008.
          </p>
          <p className="text-sm text-gray-600 mb-8 leading-relaxed">
            We have earned numerous Best Tattoo Awards at local conventions and international events. Today, our artists continue to bring experience, passion, and discipline to every piece we create.
          </p>
          <a href="#" className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#1A1A1A] hover:text-gray-500 flex items-center gap-2">
            Read Our Full Story <span className="text-lg leading-none">→</span>
          </a>
        </div>
        
        {/* Legacy Timeline */}
        <div id="legacy" className="w-full md:w-2/3">
          <div className="border-l border-[#C4BCB3] pl-8 py-4 space-y-12 relative">
            {[
              { year: "2008", title: "The Journey Begins", desc: "The journey started with a passion for tattooing and a commitment to mastering the craft." },
              { year: "2015", title: "First Best Tattoo Award", desc: "Recognized as The Best at local tattoo conventions." },
              { year: "2018", title: "Golden Yellow Tattoo Founded", desc: "Golden Yellow Tattoo was established with one vision: to create timeless, original tattoos at the highest standard." },
              { year: "2019", title: "Australia Awards", desc: "Winner of multiple awards in Australian tattoo events." },
              { year: "2022", title: "Thailand Awards", desc: "Awarded in Thailand for our outstanding works." },
              { year: "Today", title: "Thousands of Stories. One Standard.", desc: "Continuing to create meaningful tattoos for clients around the world." }
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-10 w-4 h-4 bg-[#EBE6E0] border-2 border-[#1A1A1A] rounded-full mt-1"></div>
                <div className="flex flex-col md:flex-row gap-4 md:gap-12">
                  <span className="text-sm font-bold tracking-widest text-gray-500 md:w-24 shrink-0">{item.year}</span>
                  <div>
                    <h4 className="text-sm font-bold mb-2">{item.title}</h4>
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
