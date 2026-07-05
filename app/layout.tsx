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
  title: "Golden Yellow Tattoo",
  description: "Modern. Creative. Professional. Since 2015.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${cormorant.variable} font-sans bg-[#EBE6E0] text-[#1A1A1A] antialiased`}>
        {/* Navigation Bar */}
        <header className="fixed top-0 z-50 w-full transition-all duration-300 bg-[#EBE6E0]/95 backdrop-blur-md border-b border-[#C4BCB3]/30">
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
        <footer className="bg-[#EBE6E0] pt-20 pb-10 border-t border-[#C4BCB3]/50">
          <div className="container mx-auto px-4 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
              {/* Logo Col */}
              <div className="flex flex-col items-start">
                <span className="text-base font-serif font-medium tracking-widest text-[#1A1A1A] uppercase leading-tight">Golden</span>
                <span className="text-base font-serif font-medium tracking-widest text-[#1A1A1A] uppercase leading-tight">Yellow</span>
                <span className="text-sm font-sans font-bold tracking-[0.2em] text-[#1A1A1A] uppercase mt-1 mb-6">Tattoo</span>
                <div className="flex gap-4 mt-4">
                  <a href="#" className="text-[#1A1A1A] hover:text-gray-500"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg></a>
                  <a href="#" className="text-[#1A1A1A] hover:text-gray-500"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 00-4.69-3.05 4.81 4.81 0 00-4.8 4.8v9a4.81 4.81 0 004.8 4.8 4.83 4.83 0 004.69-3.05h-2.12a2.83 2.83 0 01-2.57 1.05 2.81 2.81 0 01-2.8-2.8v-9a2.81 2.81 0 012.8-2.8 2.83 2.83 0 012.57 1.05zM12 12h9v2h-9zM12 8h9v2h-9zM12 16h9v2h-9z"/></svg></a>
                </div>
              </div>
              
              {/* Navigation Col */}
              <div>
                <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase mb-6 text-gray-500">Navigation</h4>
                <ul className="space-y-3 text-[11px] font-medium tracking-[0.1em] uppercase">
                  <li><a href="#about" className="hover:text-gray-500">About</a></li>
                  <li><a href="#artists" className="hover:text-gray-500">Artists</a></li>
                  <li><a href="#portfolio" className="hover:text-gray-500">Portfolio</a></li>
                  <li><a href="#faq" className="hover:text-gray-500">FAQ</a></li>
                </ul>
              </div>
              
              {/* Studio Col */}
              <div>
                <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase mb-6 text-gray-500">Studio</h4>
                <ul className="space-y-3 text-sm font-serif">
                  <li>Canggu, Bali</li>
                  <li>Indonesia</li>
                  <li className="pt-2">Mon - Sun : 10AM - 8PM</li>
                </ul>
              </div>

              {/* Contact Col */}
              <div>
                <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase mb-6 text-gray-500">Contact</h4>
                <ul className="space-y-3 text-sm font-serif">
                  <li>+62 812 3456 7890</li>
                  <li>@goldenyellowtattoo</li>
                  <li>hello@goldenyellowtattoo.com</li>
                </ul>
              </div>
            </div>
            
            <div className="pt-8 border-t border-[#C4BCB3]/50 flex flex-col md:flex-row justify-between items-center text-[10px] font-medium tracking-[0.1em] uppercase text-gray-500">
              <p>© 2026 Golden Yellow Tattoo. All Rights Reserved.</p>
              <div className="mt-4 md:mt-0 space-x-6">
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
              </div>
            </div>
          </div>
        </footer>

        {/* Floating WhatsApp Button */}
        <a 
          href="https://wa.me/6281234567890" 
          target="_blank" 
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:bg-[#128C7E] transition-colors z-50 flex items-center justify-center"
        >
          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12.031 0C5.383 0 0 5.383 0 12.031c0 2.124.552 4.195 1.602 6.015L.231 23.77l5.882-1.536A11.97 11.97 0 0012.031 24c6.648 0 12.031-5.383 12.031-12.031C24.062 5.383 18.679 0 12.031 0zm3.626 17.273c-.156.44-1.53.864-2.123.94-.593.076-1.393.204-4.52-1.096-3.766-1.564-6.195-5.398-6.38-5.644-.185-.246-1.53-2.038-1.53-3.882 0-1.844.96-2.753 1.303-3.132.343-.38.746-.475.992-.475.246 0 .493.003.708.014.215.011.52-.086.812.614.292.707.992 2.428 1.084 2.613.092.185.154.402.03.648-.123.246-.185.402-.37.648-.185.246-.39.54-.564.733-.185.215-.382.448-.168.825.215.377.96 1.59 2.072 2.585 1.436 1.285 2.628 1.684 3.008 1.868.38.185.6.154.825-.092.225-.246.96-1.12 1.218-1.505.258-.385.516-.32.855-.196.34.123 2.146 1.01 2.515 1.194.37.185.615.277.708.43.092.154.092.894-.064 1.334z"/>
          </svg>
        </a>
      </body>
    </html>
  );
}
