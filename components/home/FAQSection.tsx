'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    question: 'How do I book an appointment?',
    answer: 'Simply head to our booking page, select your preferred date and time from our available slots, and fill in a brief description of your tattoo idea. Our team will confirm within 24 hours.',
  },
  {
    question: 'How much does a tattoo cost?',
    answer: 'Pricing depends on design complexity, size, and estimated session time. We provide a detailed quote during your consultation. Our minimum charge starts at IDR 1,500,000.',
  },
  {
    question: 'Is it safe and hygienic?',
    answer: 'Absolutely. We follow strict hospital-grade sterilization protocols, use single-use needles and equipment, and our artists are certified in bloodborne pathogen prevention.',
  },
  {
    question: "I'm visiting Bali. Can I still book?",
    answer: 'Yes! We frequently work with travelers. We recommend booking well in advance of your trip to secure your spot. We can handle consultations online before you arrive.',
  },
  // {
  //   question: 'Do I need to bring my own design?',
  //   answer: 'Not at all! You can bring a reference or just an idea. Our artists specialize in creating custom designs tailored to your vision and body placement.',
  // },
  // {
  //   question: 'How long does a session typically take?',
  //   answer: 'Session length varies depending on the design\'s size, detail, and placement. Small pieces may take 1–2 hours, while larger, intricate work can span multiple sessions of 3–6 hours each.',
  // },
  // {
  //   question: 'Can I see the design before my appointment?',
  //   answer: 'Yes! After your consultation, your artist will prepare a digital mockup of the design for your review. Revisions are included to ensure you\'re completely satisfied.',
  // },
  // {
  //   question: 'Do you do cover-ups?',
  //   answer: 'Yes, our artists are highly experienced in cover-up work. During your consultation, we\'ll assess your existing tattoo and design a piece that effectively conceals it.',
  // },
];

function FAQItem({ faq }: { faq: FAQ }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-[#e9e3df] rounded-xl mb-2 border border-black/[0.03]">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-5 py-3 text-left group"
      >
        {/* Question */}
        <span className="text-sm md:text-base font-bold text-[#1a1512] pr-4">
          {faq.question}
        </span>

        {/* Toggle Icon */}
        <span
          className={`text-[#ba8426] text-2xl font-light leading-none transition-transform duration-300 shrink-0 ${
            isOpen ? 'rotate-45' : ''
          }`}
        >
          +
        </span>
      </button>

      {/* Answer */}
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-48 pb-5 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="text-sm text-[#6b6560] leading-relaxed px-6">
          {faq.answer}
        </p>
      </div>
    </div>
  );
}

export default function FAQSection() {
  return (
    <section className="py-12 md:py-16 bg-[#f4efed] relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-12 max-w-7xl">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#ba8426] mb-4 md:mb-6">
            FAQ
          </h2>

          {/* FAQ List */}
          <div className="flex flex-col">
            {faqs.map((faq, index) => (
              <FAQItem key={index} faq={faq} />
            ))}
          </div>

          {/* Contact Link */}
          <div className="text-center mt-8">
            <p className="text-xs text-[#6b6560] mb-3">
              Still have questions?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-[#ba8426] hover:text-[#9e7020] transition-colors group"
            >
              Contact Us
              <span className="text-lg leading-none group-hover:translate-x-1 transition-transform duration-300">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}