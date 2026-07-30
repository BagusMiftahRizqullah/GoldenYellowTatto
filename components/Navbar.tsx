'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import OptimizedImage from '@/components/ui/OptimizedImage';
import Link from 'next/link';
import { resolveImageUrl } from '@/lib/media-utils';
import { useSettings } from '@/hooks/usePublicQueries';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/artists', label: 'Artists' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/studio', label: 'Studio' },
  { href: '/process', label: 'Process' },
  { href: '/blogs', label: 'Blogs' },
  { href: '/contact', label: 'Contact Us' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);
  const { data } = useSettings();
  const defaultLogo = "/icon.webp";
  const navbarLogo = useMemo(() => {
    // Hanya gunakan data settings setelah client mount untuk menghindari hydration mismatch
    if (hasMounted && data && typeof data === 'object' && 'navbar_logo' in data && data.navbar_logo) {
      return resolveImageUrl(data.navbar_logo as string);
    }
    return defaultLogo;
  }, [hasMounted, data]);
  // Tandai bahwa komponen sudah dimount di client, untuk menghindari hydration mismatch
  useEffect(() => {
    setHasMounted(true);
  }, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    setTimeout(() => setVisible(false), 400); // match transition duration
  }, []);

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when menu open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleToggle = () => {
    if (!isOpen) {
      setVisible(true);
      // tiny delay so the 'visible' state applies before animation starts
      requestAnimationFrame(() => setIsOpen(true));
    } else {
      setIsOpen(false);
      setTimeout(() => setVisible(false), 400);
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // For non-anchor links (like /about), navigate normally
    if (!href.startsWith('#')) {
      closeMenu();
      window.location.href = href;
      return;
    }

    e.preventDefault();
    closeMenu();
    // Smooth scroll to section
    const id = href.replace('#', '');
    if (id === '') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Navigation Bar */}
      <header className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'bg-[#0f0b0a]/95 backdrop-blur-md' : 'bg-transparent'}`}>
        <div className="container mx-auto px-4 lg:px-12 h-20 md:h-24 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center cursor-pointer">
            <OptimizedImage
              src={navbarLogo}
              alt="Golden Yellow Tattoo"
              width={72}
              height={72}
              sizes="72px"
              responsiveWidths={[72, 144]}
              quality={80}
              className="object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation & Right Action */}
          <div className="hidden xl:flex items-center space-x-8">
            <nav className="flex items-center space-x-6 text-[11px] font-extrabold tracking-[0.15em] uppercase text-[#ba8426]">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-[#d4a03c] transition-colors"
                  onClick={(e) => handleLinkClick(e, link.href)}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <a
              href="/booking"
              className="bg-[#ba8426] hover:bg-[#d4a03c] text-[#0f0b0a] text-[11px] font-extrabold uppercase tracking-[0.15em] py-3.5 px-6 rounded-md transition-colors"
            >
              Book Consultation
            </a>
          </div>

          {/* Hamburger Button (mobile & tablet) */}
          <div className="xl:hidden flex items-center">
            <button
              onClick={handleToggle}
              className="relative w-8 h-8 flex items-center justify-center focus:outline-none group"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {/* Top line */}
              <span
                className={`absolute h-[2px] w-6 bg-[#ba8426] rounded transition-all duration-300 ease-out ${
                  isOpen ? 'rotate-45 top-4' : 'top-[10px]'
                }`}
              />
              {/* Middle line */}
              <span
                className={`absolute h-[2px] w-6 bg-[#ba8426] rounded transition-all duration-300 ease-out ${
                  isOpen ? 'opacity-0 scale-x-0' : 'opacity-100 scale-x-100 top-4'
                }`}
              />
              {/* Bottom line */}
              <span
                className={`absolute h-[2px] w-6 bg-[#ba8426] rounded transition-all duration-300 ease-out ${
                  isOpen ? '-rotate-45 top-4' : 'top-[22px]'
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Menu Drawer */}
      {visible && (
        <>
          {/* Backdrop */}
          <div
            className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-400 xl:hidden ${
              isOpen ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={closeMenu}
          />

          {/* Drawer Panel */}
          <div
            className={`fixed top-0 right-0 z-50 h-full w-80 max-w-[85vw] bg-black/90 backdrop-blur-md shadow-2xl xl:hidden flex flex-col transition-transform duration-400 ease-out ${
              isOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-6 h-20 md:h-24">
              <span className="text-sm font-serif font-medium tracking-widest text-[#ba8426] uppercase">Menu</span>
              <button
                onClick={handleToggle}
                className="relative w-8 h-8 flex items-center justify-center focus:outline-none"
                aria-label="Close menu"
              >
                <span className={`absolute h-[2px] w-6 bg-[#ba8426] rounded transition-all duration-300 ease-out ${isOpen ? 'rotate-45' : ''}`} />
                <span className={`absolute h-[2px] w-6 bg-[#ba8426] rounded transition-all duration-300 ease-out ${isOpen ? '-rotate-45' : ''}`} />
              </button>
            </div>

            {/* Nav Links */}
            <nav className="flex-1 overflow-y-auto px-6 py-8">
              <ul className="space-y-1">
                {navLinks.map((link, index) => (
                  <li
                    key={link.href}
                    className="overflow-hidden"
                    style={{
                      transitionDelay: `${index * 60}ms`,
                    }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className={`block py-4 text-[13px] font-extrabold tracking-[0.15em] uppercase text-[#ba8426] hover:text-[#d4a03c] transition-all duration-400 ease-out ${
                        isOpen ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
                      }`}
                      style={{
                        transitionDelay: `${index * 60}ms`,
                        transitionProperty: 'transform, opacity, color',
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Drawer Footer CTA */}
            <div className={`px-6 py-6 transition-all duration-400 ease-out delay-500 ${
              isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}>
              <a
                href="/booking"
                onClick={(e) => handleLinkClick(e, '/booking')}
                className="block w-full bg-[#ba8426] hover:bg-[#d4a03c] text-[#0f0b0a] text-[12px] font-extrabold uppercase tracking-[0.15em] py-4 text-center rounded-md transition-colors"
              >
                Book Consultation
              </a>
            </div>
          </div>
        </>
      )}
    </>
  );
}
