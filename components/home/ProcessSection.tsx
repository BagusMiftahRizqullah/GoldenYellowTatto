'use client';
import React, { useEffect, useState } from 'react';
import { usePublicLandingPageSection } from '@/hooks/usePublicQueries';

interface Step { num: string; title: string; desc: string; }

const DEFAULT_STEPS: Step[] = [
  { num: "01", title: "Consultation", desc: "We listen, sketch,\nand understand\nyour ideas." },
  { num: "02", title: "Design", desc: "We create a custom\ndesign, tailored\nexclusively for you." },
  { num: "03", title: "Appointment", desc: "We prepare everything\nfor your best\nexperience." },
  { num: "04", title: "Tattoo Session", desc: "Detailed craftsmanship,\nhygiene standard,\nand focus." },
  { num: "05", title: "Aftercare", desc: "We guide you through\nthe healing process\nand beyond." }
];

interface ProcessData {
  steps?: Step[];
  titleLine1?: string;
  titleLine2?: string;
  titleColor?: string;
  titleFont?: string;
}

const DEFAULTS: ProcessData = {
  steps: DEFAULT_STEPS,
  titleLine1: "The",
  titleLine2: "PROCESS",
  titleColor: "#1A1A1A",
  titleFont: "font-serif",
};

export default function ProcessSection() {
  const [progress, setProgress] = useState(0);
  const { data: rawData } = usePublicLandingPageSection("process");

  const data = rawData as ProcessData | undefined;
  const steps: Step[] = data?.steps?.length ? data.steps : DEFAULT_STEPS;
  const titleLine1 = data?.titleLine1 ?? DEFAULTS.titleLine1!;
  const titleLine2 = data?.titleLine2 ?? DEFAULTS.titleLine2!;
  const titleColor = data?.titleColor ?? DEFAULTS.titleColor!;
  const titleFont = data?.titleFont ?? DEFAULTS.titleFont!;

  useEffect(() => {
    const duration = 12000;
    const intervalTime = 50;
    const step = (100 / (duration / intervalTime));
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 110) return 0;
        return prev + step;
      });
    }, intervalTime);
    return () => clearInterval(interval);
  }, []);

  const getIcon = (index: number) => {
    switch(index) {
      case 0:
        return (
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v5Z" />
            <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" />
          </svg>
        );
      case 1:
        return (
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19l7-7 3 3-7 7-3-3z" />
            <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
            <path d="M2 2l7.586 7.586" />
            <circle cx="11" cy="11" r="2" />
          </svg>
        );
      case 2:
        return (
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
            <path d="M8 14h.01" />
            <path d="M12 14h.01" />
            <path d="M16 14h.01" />
            <path d="M8 18h.01" />
            <path d="M12 18h.01" />
            <path d="M16 18h.01" />
          </svg>
        );
      case 3:
        return (
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
            <polyline points="14 2 14 8 20 8" />
            <path d="M12 18v-6" />
            <path d="M8 15h8" />
          </svg>
        );
      case 4:
        return (
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="M8 11h8" />
            <path d="M12 8v6" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section id="process" className="py-12 bg-[#ede8e1]">
      <div className="container mx-auto px-4 lg:px-12">
        <h2 className="text-[2rem] font-serif leading-none mb-16" style={{ color: titleColor, fontFamily: titleFont === 'font-serif' ? 'serif' : 'sans-serif' }}>
          <span className="italic block mb-1">{titleLine1}</span>
          <span className="tracking-wide">{titleLine2}</span>
        </h2>
        
        <div className="relative mb-16">
          <div className="hidden md:block absolute top-[30px] left-[10%] right-[10%] h-[1px] bg-gray-300"></div>
          <div 
            className="hidden md:block absolute top-[30px] left-[10%] h-[1px] bg-[#1A1A1A] transition-all duration-75 ease-linear"
            style={{ width: `${progress * 0.8}%` }}
          ></div>

          <div className="flex flex-col md:flex-row justify-between items-start gap-8 md:gap-4 relative">
            {steps.map((step, i) => {
              const triggerPoint = i * 25;
              
              return (
                <div key={i} className="flex flex-row md:flex-col items-start md:items-center text-left md:text-center relative z-10 w-full md:w-1/5 group">
                  {i < steps.length - 1 && (
                    <div className="md:hidden absolute top-[30px] bottom-[-62px] left-[29.5px] w-[1px] -z-10">
                      <div className="absolute inset-0 bg-gray-300"></div>
                      <div 
                        className="absolute top-0 left-0 w-full bg-[#1A1A1A] transition-all duration-75 ease-linear"
                        style={{ height: `${Math.max(0, Math.min(100, (progress - i * 25) * 4))}%` }}
                      ></div>
                    </div>
                  )}

                  <div className="shrink-0 mb-0 md:mb-6 bg-[#ede8e1] relative flex items-center justify-center w-[60px] h-[60px] z-10">
                    <div className="absolute inset-0 rounded-full border border-gray-300"></div>
                    <svg 
                      className="absolute inset-0 w-full h-full -rotate-90" 
                      viewBox="0 0 60 60"
                    >
                      <circle 
                        cx="30" 
                        cy="30" 
                        r="29.5" 
                        fill="none" 
                        stroke="#1A1A1A" 
                        strokeWidth="1.5"
                        strokeDasharray="186"
                        strokeDashoffset={progress >= triggerPoint ? "0" : "186"}
                        className="transition-all duration-[1000ms] ease-out bg-[#ede8e1]"
                      />
                    </svg>

                    <div className={`transition-colors duration-500 relative z-10 ${progress >= triggerPoint ? 'text-[#1A1A1A]' : 'text-gray-400'}`}>
                      {getIcon(i)}
                    </div>
                  </div>
                  
                  <div className="ml-6 md:ml-0 flex flex-col pt-1 md:pt-0">
                    <span className="text-[14px] md:text-[16px] font-sans font-medium text-[#1A1A1A] mb-1 md:mb-3 tracking-wide">{step.num}</span>
                    <h4 className="text-[12px] md:text-[13px] font-sans font-bold text-[#1A1A1A] mb-2 md:mb-4 tracking-wide">{step.title}</h4>
                    <p className="text-[10px] md:text-[11px] font-sans text-gray-500 leading-[1.6] md:leading-[1.8] whitespace-pre-line">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}