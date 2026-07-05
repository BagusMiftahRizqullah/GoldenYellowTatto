import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const cormorant = Cormorant_Garamond({ 
  subsets: ["latin"], 
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant' 
});

export const metadata: Metadata = {
  title: "Golden Yellow Tattoo | Premium Studio in Canggu, Bali",
  description: "Experience premium tattoo artistry at Golden Yellow Tattoo in Canggu, Bali. Specializing in fine line, realism, and custom designs since 2015.",
  metadataBase: new URL('https://www.goldenyellowtattoo.com'),
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body suppressHydrationWarning className={`${inter.variable} ${cormorant.variable} font-sans bg-[#ede8e1] text-[#1A1A1A] antialiased`}>
        {/* Navigation Bar */}
        <header className="fixed top-0 z-50 w-full transition-all duration-300 bg-[#ede8e1]/95 backdrop-blur-md border-b border-[#C4BCB3]/30">
          <div className="container mx-auto px-4 lg:px-12 h-24 flex items-center justify-between">
            {/* Logo */}
            <div className="flex flex-col items-start justify-center cursor-pointer">
              <span className="text-sm md:text-base font-serif font-medium tracking-widest text-[#1A1A1A] uppercase leading-tight">Golden</span>
              <span className="text-sm md:text-base font-serif font-medium tracking-widest text-[#1A1A1A] uppercase leading-tight">Yellow</span>
              <span className="text-xs md:text-sm font-sans font-bold tracking-[0.2em] text-[#1A1A1A] uppercase mt-1">Tattoo</span>
            </div>
            
            {/* Desktop Navigation & Right Action */}
            <div className="hidden xl:flex items-center space-x-8">
              {/* Desktop Nav */}
              <nav className="flex items-center space-x-6 text-[11px] font-extrabold tracking-[0.15em] uppercase text-[#1A1A1A]">
                <a href="#" className="hover:text-gray-500 transition-colors">Home</a>
                <a href="#about" className="hover:text-gray-500 transition-colors">About</a>
                <a href="#artists" className="hover:text-gray-500 transition-colors">Artists</a>
                <a href="#portfolio" className="hover:text-gray-500 transition-colors">Portfolio</a>
                <a href="#studio" className="hover:text-gray-500 transition-colors">Studio</a>
                <a href="#process" className="hover:text-gray-500 transition-colors">Process</a>
                <a href="#legacy" className="hover:text-gray-500 transition-colors">Legacy</a>
                <a href="#faq" className="hover:text-gray-500 transition-colors">FAQ</a>
                <a href="#contact" className="hover:text-gray-500 transition-colors">Contact</a>
              </nav>

              {/* Right Action */}
              <a href="#booking" className="bg-[#1A1A1A] hover:bg-black text-white text-[11px] font-extrabold uppercase tracking-[0.15em] py-3.5 px-6 rounded-none transition-colors">
                Book Consultation
              </a>
            </div>

            {/* Mobile Menu Icon */}
            <div className="xl:hidden flex items-center">
              <button className="text-[#1A1A1A] hover:text-gray-600 transition-colors">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        <main className="min-h-screen">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-[#ede8e1] pt-16 pb-8 border-t border-[#C4BCB3]/50">
          <div className="container mx-auto px-4 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-16">
              
              {/* Logo Col */}
              <div className="md:col-span-4 flex flex-col items-start">
                <span className="text-xl font-serif font-medium tracking-widest text-[#1A1A1A] uppercase leading-tight">Golden</span>
                <span className="text-xl font-serif font-medium tracking-widest text-[#1A1A1A] uppercase leading-tight">Yellow</span>
                <span className="text-[10px] font-sans font-bold tracking-[0.2em] text-[#1A1A1A] uppercase mt-1 mb-6">Tattoo</span>
                <p className="text-[11px] font-sans text-[#1A1A1A]/70 leading-relaxed max-w-xs">
                  Premium tattoo studio based in Canggu, Bali. Specializing in fine line, realism, and custom designs.
                </p>
              </div>
              
              {/* Navigation Col */}
              <div className="md:col-span-2">
                <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase mb-6 text-[#1A1A1A]">Navigation</h4>
                <ul className="space-y-3 text-[11px] font-medium tracking-[0.1em] uppercase text-[#1A1A1A]/70">
                  <li><a href="#about" className="hover:text-[#1A1A1A] transition-colors">About</a></li>
                  <li><a href="#artists" className="hover:text-[#1A1A1A] transition-colors">Artists</a></li>
                  <li><a href="#portfolio" className="hover:text-[#1A1A1A] transition-colors">Portfolio</a></li>
                  <li><a href="#studio" className="hover:text-[#1A1A1A] transition-colors">Studio</a></li>
                  <li><a href="#faq" className="hover:text-[#1A1A1A] transition-colors">FAQ</a></li>
                </ul>
              </div>
              
              {/* Contact Details Col */}
              <div className="md:col-span-3">
                <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase mb-6 text-[#1A1A1A]">Contact Details</h4>
                <ul className="space-y-3 text-sm font-serif text-[#1A1A1A]/80">
                  <li><a href="mailto:hello@goldenyellowtattoo.com" className="hover:text-[#1A1A1A] transition-colors">hello@goldenyellowtattoo.com</a></li>
                  <li><a href="tel:+6282111445704" className="hover:text-[#1A1A1A] transition-colors">+62 821-1144-5704</a></li>
                  <li className="pt-2 text-[10px] uppercase tracking-widest text-[#1A1A1A]/50 font-sans font-bold">Opening Hours</li>
                  <li>Mon - Sun : 10:00 AM - 08:00 PM</li>
                </ul>
              </div>

              {/* Connect Col */}
              <div className="md:col-span-3">
                <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase mb-6 text-[#1A1A1A]">Connect</h4>
                <ul className="space-y-3 text-[11px] font-medium tracking-[0.1em] uppercase text-[#1A1A1A]/70">
                  <li>
                    <a href="https://www.instagram.com/goldenyellow_bali/" target="_blank" rel="noopener noreferrer" className="hover:text-[#1A1A1A] transition-colors">
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a href="https://wa.me/6282111445704" target="_blank" rel="noopener noreferrer" className="hover:text-[#1A1A1A] transition-colors">
                      WhatsApp
                    </a>
                  </li>
                  <li>
                    <a href="https://maps.app.goo.gl/yZRBE7sDM9UhReRq8" target="_blank" rel="noopener noreferrer" className="hover:text-[#1A1A1A] transition-colors">
                      Google Maps
                    </a>
                  </li>
                </ul>
              </div>

            </div>
            
            {/* Copyright */}
            <div className="pt-8 border-t border-[#C4BCB3]/50 flex flex-col md:flex-row justify-between items-center text-[10px] font-medium tracking-[0.1em] uppercase text-[#1A1A1A]/60">
              <p>© {new Date().getFullYear()} Golden Yellow Tattoo. All Rights Reserved.</p>
              <div className="mt-4 md:mt-0 space-x-6">
                <a href="#" className="hover:text-[#1A1A1A] transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-[#1A1A1A] transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}
