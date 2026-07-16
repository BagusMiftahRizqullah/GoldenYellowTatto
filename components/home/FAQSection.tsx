'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface FAQ {
  question: string;
  answer: string;
}

interface FAQSectionData {
  sectionTitle: string;
  sectionTitleColor: string;
  sectionTitleFont: string;
  contactText: string;
  contactLinkText: string;
  contactLinkUrl: string;
  items: FAQ[];
}

function FAQItem({ faq }: { faq: FAQ | null | undefined }) {
  const [isOpen, setIsOpen] = useState(false);

  // Jangan render item yang tidak punya data
  if (!faq || !faq.question) return null;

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
          {faq.answer ?? ""}
        </p>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const [data, setData] = useState<FAQSectionData | null>(null);

  useEffect(() => {
    fetch("/api/admin/landing-page/faq")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch(() => {});
  }, []);

  if (!data || !data?.items?.length) return null;

  const faqs = data?.items;

  return (
    <section className="py-12 md:py-16 bg-[#f4efed] relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-12 max-w-7xl">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <h2
            className={`text-2xl md:text-3xl font-bold mb-4 md:mb-6 ${data.sectionTitleFont}`}
            style={{ color: data.sectionTitleColor }}
          >
            {data.sectionTitle}
          </h2>

          {/* FAQ List */}
          <div className="flex flex-col">
            {faqs.filter(f => f && f.question).map((faq, index) => (
              <FAQItem key={index} faq={faq} />
            ))}
          </div>

          {/* Contact Link */}
          <div className="text-center mt-8">
            <p className="text-xs text-[#6b6560] mb-3">
              {data.contactText}
            </p>
            {data.contactLinkUrl ? (
              <button
                onClick={() => window.location.href = data.contactLinkUrl}
                className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-[#ba8426] hover:text-[#9e7020] transition-colors group"
              >
                {data.contactLinkText}
                <span className="text-lg leading-none group-hover:translate-x-1 transition-transform duration-300">→</span>
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
