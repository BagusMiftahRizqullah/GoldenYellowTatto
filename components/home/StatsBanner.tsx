import React from 'react';
import { ShieldCheck, Trophy, Gem, PlusCircle, Users } from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    title: "ORIGINAL ART",
    description: "100% custom design for one-of-a-kind results."
  },
  {
    icon: Trophy,
    title: "AWARD-WINNING",
    description: "Recognized for quality, creativity, and consistency."
  },
  {
    icon: Gem,
    title: "PREMIUM\nEXPERIENCE",
    description: "Comfortable studio, friendly team, and personalized service."
  },
  {
    icon: PlusCircle,
    title: "HIGHEST HYGIENE\nSTANDARDS",
    description: "Sterile equipment, disposable needles, and strict hygiene protocols."
  },
  {
    icon: Users,
    title: "BUILT ON TRUST",
    description: "Honest communication and long-term relationships with every client."
  }
];

export default function StatsBanner() {
  return (
    <section className="py-16 bg-[#f4efed] text-foreground border-y border-black/5">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Title */}
        <h3 className="text-xl md:text-2xl font-serif font-bold text-[#ba8426] text-center mb-12 tracking-wide">
          WHY GOLDEN YELLOW
        </h3>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div key={i} className="flex flex-col items-center text-center px-2">
                <div className="mb-5 text-[#ba8426]">
                  <Icon className="w-[42px] h-[42px] stroke-[1.5]" />
                </div>
                <h4 className="text-[13px] md:text-sm font-bold tracking-[0.1em] uppercase mb-4 whitespace-pre-line h-auto lg:h-[40px] flex items-center justify-center">
                  {feature.title}
                </h4>
                <p className="text-[14px] leading-[1.6] text-foreground/80 max-w-[240px]">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
}
