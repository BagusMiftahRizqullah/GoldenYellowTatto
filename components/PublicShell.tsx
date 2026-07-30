"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import React from "react";
import { resolveImageUrl } from "@/lib/media-utils";
import SocialMediaModal from "@/components/ui/SocialMediaModal";
import { useSettings } from "@/hooks/usePublicQueries";
import OptimizedImage from "@/components/ui/OptimizedImage";

export default function PublicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [hasMounted, setHasMounted] = React.useState(false);
  const { data } = useSettings();
  const settings = (data || {}) as Record<string, string | undefined>;

  React.useEffect(() => {
    setHasMounted(true);
  }, []);

  const isAdmin = pathname.startsWith("/adminGoldenYellowTattoo");

  if (isAdmin) {
    return <>{children}</>;
  }

  // Hanya gunakan data settings setelah client mount untuk menghindari hydration mismatch
  const footerLogo = hasMounted ? resolveImageUrl(settings.footer_logo, "/icon.webp") : "/icon.webp";
  const footerText = settings.footer_text || `© ${new Date().getFullYear()} Golden Yellow Tattoo. All rights reserved.`;
  const footerAddress = settings.footer_address || "";
  const footerEmail = settings.footer_email || "hello@goldenyellowtattoo.com";
  const footerInstagram = settings.footer_instagram || "https://www.instagram.com/goldenyellow_bali/";
  const footerTiktok = settings.footer_tiktok || "";
  const footerWhatsapp = settings.footer_whatsapp || "6282111445704";
  const footerGoogleMaps = settings.footer_google_maps || "https://maps.app.goo.gl/yZRBE7sDM9UhReRq8";

  return (
    <>
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <SocialMediaModal />
      <footer className="bg-[#0f0b0a] pt-16 pb-8 border-t border-white/20">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-16">
            {/* Logo Col */}
            <div className="md:col-span-4 flex flex-col items-start">
              <OptimizedImage
                src={footerLogo}
                alt="Golden Yellow Tattoo"
                width={72}
                height={72}
                sizes="72px"
                responsiveWidths={[72, 144]}
                quality={80}
                className="mb-4 object-contain"
              />
              {footerAddress && (
                <p className="text-[11px] font-sans text-white/70 leading-relaxed max-w-xs mb-2">
                  {footerAddress}
                </p>
              )}
              <p className="text-[11px] font-sans text-white/70 leading-relaxed max-w-xs">
                Premium tattoo studio based in Canggu, Bali. Specializing in fine line, realism, and custom designs.
              </p>
            </div>

            {/* Navigation Col */}
            <div className="md:col-span-2">
              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase mb-6 text-white">
                Quick Links
              </h4>
              <ul className="space-y-3 text-[11px] font-medium tracking-[0.1em] uppercase text-white/70">
                <li>
                  <a href="#about" className="hover:text-white md:hover:text-[#ba8426] transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#artists" className="hover:text-white md:hover:text-[#ba8426] transition-colors">
                    Artists
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="hover:text-white md:hover:text-[#ba8426] transition-colors">
                    Portfolio
                  </a>
                </li>
                <li>
                  <a href="#studio" className="hover:text-white md:hover:text-[#ba8426] transition-colors">
                    Studio
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white md:hover:text-[#ba8426] transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Areas We Serve Col */}
            <div className="md:col-span-2">
              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase mb-6 text-white">
                Areas We Serve
              </h4>
              <ul className="space-y-3 text-[11px] font-medium tracking-[0.1em] uppercase text-white/70">
                <li>
                  <a href="/tattoo-bali" className="hover:text-white md:hover:text-[#ba8426] transition-colors">
                    Tattoo Bali
                  </a>
                </li>
                <li>
                  <a href="/fine-line-tattoo-bali" className="hover:text-white md:hover:text-[#ba8426] transition-colors">
                    Fine Line Tattoo Bali
                  </a>
                </li>
                <li>
                  <a href="/realism-tattoo-bali" className="hover:text-white md:hover:text-[#ba8426] transition-colors">
                    Realism Tattoo Bali
                  </a>
                </li>
                <li>
                  <a href="/tattoo-seminyak" className="hover:text-white md:hover:text-[#ba8426] transition-colors">
                    Tattoo Seminyak
                  </a>
                </li>
                <li>
                  <a href="/tattoo-canggu" className="hover:text-white md:hover:text-[#ba8426] transition-colors">
                    Tattoo Canggu
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Details Col */}
            <div className="md:col-span-3">
              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase mb-6 text-white">
                Contact Details
              </h4>
              <ul className="space-y-3 text-sm font-serif text-white/80">
                {footerEmail && (
                  <li>
                    <a
                      href={`mailto:${footerEmail}`}
                      className="hover:text-white md:hover:text-[#ba8426] transition-colors"
                    >
                      {footerEmail}
                    </a>
                  </li>
                )}
                {footerWhatsapp && (
                  <li>
                    <a href={`https://wa.me/${footerWhatsapp}`} className="hover:text-white md:hover:text-[#ba8426] transition-colors">
                      +{footerWhatsapp}
                    </a>
                  </li>
                )}
                <li className="pt-2 text-[10px] uppercase tracking-widest text-white/50 font-sans font-bold">
                  Opening Hours
                </li>
                <li>Mon - Sun : 10:00 AM - 08:00 PM</li>
              </ul>
            </div>

            {/* Follow Us Col */}
            <div className="md:col-span-3">
              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase mb-6 text-white">
                Follow Us
              </h4>
              <div className="flex items-center gap-4">
                {/* Instagram */}
                {footerInstagram && (
                  <a
                    href={footerInstagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/70 hover:text-[#ba8426] transition-colors"
                    aria-label="Instagram"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                    </svg>
                  </a>
                )}
                {/* TikTok */}
                {footerTiktok && (
                  <a
                    href={footerTiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/70 hover:text-[#ba8426] transition-colors"
                    aria-label="TikTok"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.76 1.64 4.37 1.65v3.73c-1.45-.02-2.91-.35-4.2-.99-.39-.19-.76-.42-1.12-.65v5.95c0 6.62-7.18 10.37-12.53 7.73-2.88-1.42-4.53-4.56-3.93-7.71.66-3.4 4.06-5.81 7.45-4.98.53.13 1.03.34 1.47.63V6.34c-.53-.15-1.08-.23-1.63-.23-3.58-.01-6.49 2.88-6.49 6.46 0 3.57 2.91 6.47 6.48 6.47 3.58 0 6.49-2.9 6.49-6.47V.02z"/>
                    </svg>
                  </a>
                )}
                {/* WhatsApp */}
                {footerWhatsapp && (
                  <a
                    href={`https://wa.me/${footerWhatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/70 hover:text-[#ba8426] transition-colors"
                    aria-label="WhatsApp"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </a>
                )}
                {/* Google Maps */}
                {footerGoogleMaps && (
                  <a
                    href={footerGoogleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/70 hover:text-[#ba8426] transition-colors"
                    aria-label="Google Maps"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"/>
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center text-[10px] font-medium tracking-[0.1em] uppercase text-white/60">
            <p>
              {footerText}
            </p>
            <div className="mt-4 md:mt-0 space-x-6">
              <a href="#" className="hover:text-white md:hover:text-[#ba8426] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white md:hover:text-[#ba8426] transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
