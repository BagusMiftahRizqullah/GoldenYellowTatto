import React from 'react';

export default function ProcessSection() {
  return (
    <section id="process" className="py-24 bg-[#EBE6E0] border-t border-[#C4BCB3]/30">
      <div className="container mx-auto px-4 lg:px-12">
        <h2 className="text-4xl font-serif mb-16">
          <span className="italic">The</span><br/>PROCESS
        </h2>
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-6 left-12 right-12 h-[1px] bg-[#C4BCB3]"></div>
          
          {[
            { num: "01", title: "Consultation", desc: "We listen, sketch, and understand your ideas." },
            { num: "02", title: "Design", desc: "We create a custom design tailored exclusively for you." },
            { num: "03", title: "Appointment", desc: "We prepare everything for your best experience." },
            { num: "04", title: "Tattoo Session", desc: "Detailed craftsmanship, hygiene standard, and focus." },
            { num: "05", title: "Aftercare", desc: "We guide you through the healing process and beyond." }
          ].map((step, i) => (
            <div key={i} className="flex flex-col items-center text-center relative z-10 w-full md:w-48">
              <div className="w-12 h-12 bg-[#EBE6E0] border border-[#C4BCB3] rounded-full flex items-center justify-center mb-6">
                <span className="text-xs font-serif">{step.num}</span>
              </div>
              <h4 className="text-[11px] font-bold tracking-[0.15em] uppercase mb-4">{step.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
