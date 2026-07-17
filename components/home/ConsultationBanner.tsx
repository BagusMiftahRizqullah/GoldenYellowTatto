"use client";

import React from "react";
import { useUIStore } from "@/stores/uiStore";

export default function ConsultationBanner() {
  const { openSocialMediaModal } = useUIStore();

  return (
    <section className="py-8 md:py-10 lg:py-6 bg-[#0f0b0a]">
      <div className="container mx-auto px-4 lg:px-12 flex flex-row justify-between items-center gap-1.5 md:gap-4 lg:gap-0">
        <div className="hidden lg:block lg:w-1/4">
          <h3 className="text-[1.9rem] font-serif-bold text-[#ba8426] leading-tight mb-1">
            Ready to Wear
            <br />
            Your Story?
          </h3>
          <p className="text-[12px] font-sans text-white/60 lowercase tracking-wide">
            Let's create something timeless
            <br />
            together.
          </p>
        </div>
        <div className="text-left lg:text-center lg:w-2/4 shrink-0">
          <h2 className="text-[0.85rem] md:text-[2rem] lg:text-[2.5rem] font-serif text-[#ba8426] tracking-wider uppercase whitespace-nowrap">
            LET'S DO CONSULTATION
          </h2>
        </div>
        <div className="flex justify-end lg:justify-end lg:w-1/4 shrink-0">
          <button
            onClick={openSocialMediaModal}
            className="bg-[#ba8426] hover:bg-[#a37320] text-white text-[8px] md:text-[10px] font-bold uppercase tracking-[0.15em] py-2 md:py-4 px-4 md:px-9 transition-colors inline-block whitespace-nowrap cursor-pointer"
          >
            BOOK NOW
          </button>
        </div>
      </div>
    </section>
  );
}