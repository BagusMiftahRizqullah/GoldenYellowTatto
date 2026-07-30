"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePublicLandingPageSectionWithInitialData } from "@/hooks/usePublicQueries";
import { LoadingInline } from "@/components/Loading";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQData {
  title: string;
  titleColor: string;
  titleFont: string;
  description: string;
  descriptionColor: string;
  descriptionFont: string;
  items: FAQItem[];
}

const defaults: FAQData = {
  title: "FAQ",
  titleColor: "#ba8426",
  titleFont: "font-serif",
  description: "Everything you need to know before your session.",
  descriptionColor: "#666666",
  descriptionFont: "font-sans",
  items: [
    { question: "How do I book an appointment?", answer: "Simply head to our booking page, select your preferred date and time from our available slots, and fill in a brief description of your tattoo idea. Our team will confirm within 24 hours." },
    { question: "How much does a tattoo cost?", answer: "Pricing depends on design complexity, size, and estimated session time. We provide a detailed quote during your consultation. Our minimum charge starts at IDR 1,500,000." },
    { question: "Is it safe and hygienic?", answer: "Absolutely. We follow strict hospital-grade sterilization protocols, use single-use needles and equipment, and our artists are certified in bloodborne pathogen prevention." },
    { question: "I'm visiting Bali. Can I still book?", answer: "Yes! We frequently work with travelers. We recommend booking well in advance of your trip to secure your spot. We can handle consultations online before you arrive." },
  ],
};

function FAQItem({ faq }: { faq: FAQItem }) {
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
            isOpen ? "rotate-45" : ""
          }`}
        >
          +
        </span>
      </button>

      {/* Answer */}
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-48 pb-5 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <p className="text-sm text-[#6b6560] leading-relaxed px-6">
          {faq.answer}
        </p>
      </div>
    </div>
  );
}

export default function FAQSection({ initialData = {} }: { initialData?: Record<string, unknown> }) {
  const { data: fetchedData, isLoading } = usePublicLandingPageSectionWithInitialData("faq", initialData);
  const data: FAQData = { ...defaults, ...(fetchedData as Partial<FAQData>) };
  const faqs = data.items?.length ? data.items : defaults.items;

  const titleStyle = {
    color: data.titleColor,
    fontFamily: data.titleFont === "font-serif" ? "var(--font-serif)" : data.titleFont === "font-mono" ? "var(--font-mono)" : "var(--font-sans)",
  };

  const descStyle = {
    color: data.descriptionColor,
    fontFamily: data.descriptionFont === "font-serif" ? "var(--font-serif)" : data.descriptionFont === "font-mono" ? "var(--font-mono)" : "var(--font-sans)",
  };

  return (
    <section className="py-12 md:py-16 bg-[#f4efed] relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-12 max-w-7xl">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <h2
            className="text-2xl md:text-3xl font-bold mb-1"
            style={titleStyle}
          >
            {data.title}
          </h2>
          {data.description && (
            <p
              className="text-sm mb-4 md:mb-6 leading-relaxed"
              style={descStyle}
            >
              {data.description}
            </p>
          )}

          {/* FAQ List */}
          {isLoading ? (
            <div className="py-8"><LoadingInline /></div>
          ) : (
            <div className="flex flex-col">
              {faqs.map((faq: FAQItem, index: number) => (
                <FAQItem key={index} faq={faq} />
              ))}
            </div>
          )}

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
              <span className="text-lg leading-none group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
