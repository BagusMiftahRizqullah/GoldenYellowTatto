"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import React from "react";

export default function PublicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isAdmin = pathname.startsWith("/adminGoldenYellowTattoo");

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <footer className="bg-[#ede8e1] pt-16 pb-8 border-t border-[#C4BCB3]/50">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-16">
            {/* Logo Col */}
            <div className="md:col-span-4 flex flex-col items-start">
              <Image
                src="/icon.webp"
                alt="Golden Yellow Tattoo"
                width={94}
                height={94}
                className="mb-4 object-contain"
              />
              <p className="text-[11px] font-sans text-[#1A1A1A]/70 leading-relaxed max-w-xs">
                Premium tattoo studio based in Canggu, Bali. Specializing in fine line, realism, and custom designs.
              </p>
            </div>

            {/* Navigation Col */}
            <div className="md:col-span-2">
              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase mb-6 text-[#1A1A1A]">
                Navigation
              </h4>
              <ul className="space-y-3 text-[11px] font-medium tracking-[0.1em] uppercase text-[#1A1A1A]/70">
                <li>
                  <a href="#about" className="hover:text-[#1A1A1A] transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#artists" className="hover:text-[#1A1A1A] transition-colors">
                    Artists
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="hover:text-[#1A1A1A] transition-colors">
                    Portfolio
                  </a>
                </li>
                <li>
                  <a href="#studio" className="hover:text-[#1A1A1A] transition-colors">
                    Studio
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#1A1A1A] transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Details Col */}
            <div className="md:col-span-3">
              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase mb-6 text-[#1A1A1A]">
                Contact Details
              </h4>
              <ul className="space-y-3 text-sm font-serif text-[#1A1A1A]/80">
                <li>
                  <a
                    href="mailto:hello@goldenyellowtattoo.com"
                    className="hover:text-[#1A1A1A] transition-colors"
                  >
                    hello@goldenyellowtattoo.com
                  </a>
                </li>
                <li>
                  <a href="tel:+6282111445704" className="hover:text-[#1A1A1A] transition-colors">
                    +62 821-1144-5704
                  </a>
                </li>
                <li className="pt-2 text-[10px] uppercase tracking-widest text-[#1A1A1A]/50 font-sans font-bold">
                  Opening Hours
                </li>
                <li>Mon - Sun : 10:00 AM - 08:00 PM</li>
              </ul>
            </div>

            {/* Connect Col */}
            <div className="md:col-span-3">
              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase mb-6 text-[#1A1A1A]">
                Connect
              </h4>
              <ul className="space-y-3 text-[11px] font-medium tracking-[0.1em] uppercase text-[#1A1A1A]/70">
                <li>
                  <a
                    href="https://www.instagram.com/goldenyellow_bali/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1A1A1A] transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/6282111445704"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1A1A1A] transition-colors"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href="https://maps.app.goo.gl/yZRBE7sDM9UhReRq8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1A1A1A] transition-colors"
                  >
                    Google Maps
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="pt-8 border-t border-[#C4BCB3]/50 flex flex-col md:flex-row justify-between items-center text-[10px] font-medium tracking-[0.1em] uppercase text-[#1A1A1A]/60">
            <p>
              © {new Date().getFullYear()} Golden Yellow Tattoo. All Rights Reserved.
            </p>
            <div className="mt-4 md:mt-0 space-x-6">
              <a href="#" className="hover:text-[#1A1A1A] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-[#1A1A1A] transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}