'use client';

import React, { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'Do I need to book a consultation first?',
    answer:
      'Yes, we highly recommend booking a consultation before your actual tattoo session. This allows us to discuss your design ideas, placement, size, and answer any questions you may have. Consultations are free and typically last 15–30 minutes.',
  },
  {
    question: 'How much should a tattoo cost in Bali?',
    answer:
      'Tattoos in Bali typically range from IDR 500,000 ($30 USD) for a tiny studio minimum to over IDR 25,000,000 ($1,600 USD) for extensive, multi-session custom work. Most reputable shops charge by the hour (IDR 1,000,000 to 2,000,000) or offer flat rates depending on size, detail, and placement.',
  },
  {
    question: 'Is it safe? What about hygiene?',
    answer:
      'Absolutely. We adhere to hospital-grade sterilization standards. All needles are single-use, stations are fully sanitized between clients, and we use Class S autoclave sterilization. Our studio exceeds international health and safety regulations.',
  },
  {
    question: 'Do you accept walk-ins?',
    answer:
      'While we prioritize appointments and consultations, we do accept walk-ins based on artist availability. To avoid disappointment, we strongly recommend booking in advance through our website or by contacting us directly.',
  },
  {
    question: 'How should I prepare for my tattoo session?',
    answer:
      'Get a good night\'s sleep, eat a proper meal beforehand, stay hydrated, and avoid alcohol 24 hours before your session. Wear comfortable clothing that allows easy access to the area being tattooed. Your artist will provide specific preparation instructions during your consultation.',
  },
  {
    question: 'What is your cancellation policy?',
    answer:
      'We require at least 48 hours notice for cancellations or rescheduling. A non-refundable deposit is required to secure your appointment. Deposits are deducted from your final session cost. Late cancellations or no-shows will forfeit the deposit.',
  },
  {
    question: 'Do you offer cover-up tattoos?',
    answer:
      'Yes, many of our artists specialize in cover-up work. During your consultation, bring a clear photo of your existing tattoo so we can assess the best approach. Cover-ups often require designs larger and darker than the original, so we will discuss all options with you.',
  },
  {
    question: 'How long does healing take?',
    answer:
      'Initial healing (surface layer) takes about 2–3 weeks. Full healing of deeper skin layers can take 2–3 months. We provide comprehensive aftercare instructions and premium healing products. Proper aftercare is essential for the best results.',
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="pt-4 md:pt-24 pb-16 md:pb-24 bg-[#ede8e1]">
      <div className="container mx-auto px-4 lg:px-12">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-[10px] font-extrabold tracking-[0.3em] uppercase text-[#1A1A1A]/40 mb-4 font-sans">
            Your Questions, Answered
          </p>
          <h2 className="text-[1.8rem] md:text-[2.5rem] lg:text-[3rem] font-serif font-bold text-[#1A1A1A] leading-tight">
            Frequently Asked <span className="italic font-normal">Questions</span>
          </h2>
          <p className="text-sm font-sans text-[#1A1A1A]/50 mt-4 max-w-lg mx-auto leading-relaxed">
            Everything you need to know before your first session.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto divide-y divide-[#C4BCB3]/30">
          {faqs.map((faq, index) => {
            const isActive = activeIndex === index;

            return (
              <div key={index} className="py-4 md:py-5">
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex items-start justify-between gap-4 text-left group"
                  aria-expanded={isActive}
                >
                  {/* Number + Question */}
                  <div className="flex items-start gap-4 md:gap-6">
                    <span className="text-[10px] md:text-[11px] font-extrabold font-sans text-[#C4BCB3] mt-1 w-6 flex-shrink-0">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-[13px] md:text-[14px] font-extrabold tracking-[0.08em] uppercase text-[#1A1A1A] font-sans pr-4">
                      {faq.question}
                    </h3>
                  </div>

                  {/* Icon */}
                  <span
                    className={`flex-shrink-0 w-6 h-6 flex items-center justify-center text-[#1A1A1A]/40 group-hover:text-[#1A1A1A] transition-all duration-300 mt-0.5 ${
                      isActive ? 'rotate-45' : 'rotate-0'
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                  </span>
                </button>

                {/* Answer */}
                <div
                  className={`grid transition-all duration-400 ease-out ${
                    isActive ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0 mt-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pl-10 md:pl-14 pb-2">
                      <p className="text-[12px] md:text-[13px] font-sans text-[#1A1A1A]/55 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom prompt */}
        <div className="text-center mt-12 md:mt-16">
          <p className="text-[11px] font-medium font-sans text-[#1A1A1A]/50 mb-4">
            Still have questions?
          </p>
          <a
            href="/contact"
            className="inline-block text-[11px] font-extrabold tracking-[0.2em] uppercase text-[#1A1A1A] hover:text-gray-500 border-b-2 border-[#C4BCB3] hover:border-[#1A1A1A] pb-1 transition-all duration-300 font-sans"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}