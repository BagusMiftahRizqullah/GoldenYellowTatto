'use client';
import React, { useEffect, useRef } from 'react';

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Paksa atribut untuk memastikan kompatibilitas iOS/Safari
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;

    const attemptPlay = () => {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log("Autoplay diblokir (mungkin karena Low Power Mode). Menunggu interaksi user...", error);
        });
      }
    };

    // Coba play langsung
    attemptPlay();

    // Jika gagal karena Low Power Mode, paksa play saat user melakukan interaksi apapun (scroll, sentuh, klik)
    const playOnInteraction = () => {
      attemptPlay();
      document.removeEventListener('touchstart', playOnInteraction);
      document.removeEventListener('scroll', playOnInteraction);
      document.removeEventListener('click', playOnInteraction);
    };

    document.addEventListener('touchstart', playOnInteraction, { passive: true });
    document.addEventListener('scroll', playOnInteraction, { passive: true });
    document.addEventListener('click', playOnInteraction, { passive: true });

    return () => {
      document.removeEventListener('touchstart', playOnInteraction);
      document.removeEventListener('scroll', playOnInteraction);
      document.removeEventListener('click', playOnInteraction);
    };
  }, []);

  return (
    <section id="home" className="w-full relative min-h-screen flex items-center bg-[#EBE6E0] pt-24 pb-16 overflow-hidden">
      
      {/* Full Screen Video Background */}
      <div className="absolute inset-0 w-full h-full z-0">
        <video 
          ref={videoRef}
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-multiply"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        
        {/* Radial/Linear Gradients to mask the video edges and create focus on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#EBE6E0] via-[#EBE6E0]/80 to-transparent w-full md:w-[60%]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#EBE6E0] via-transparent to-transparent h-48 bottom-0 top-auto"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#EBE6E0] via-transparent to-transparent h-32 top-0 bottom-auto"></div>
        <div className="absolute inset-0 bg-gradient-to-l from-[#EBE6E0] via-transparent to-transparent w-32 right-0 left-auto hidden md:block"></div>
      </div>

      {/* Content Container */}
      <div className="container mx-auto px-4 lg:px-12 flex flex-col items-start relative z-20 h-full w-full">
        {/* Left Text Content */}
        <div className="w-full md:w-1/2 lg:w-[45%] pt-12 md:pt-0">
          <p className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase text-[#1A1A1A] mb-6">
            More than ink —
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-[#1A1A1A] leading-[1.1] mb-8">
            A TIMELESS<br />
            MASTERPIECE.
          </h1>
          <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#1A1A1A] mb-6">
            Original. Luxury. Crafted for life.
          </p>
          <p className="text-sm md:text-base text-[#1A1A1A] font-medium mb-10 max-w-md font-sans leading-relaxed">
            Every tattoo we create is original, intentional, and crafted with the highest standard. For those who value art, quality, and meaning.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8">
            <a href="#booking" className="bg-[#1A1A1A] hover:bg-black text-white text-[10px] font-bold uppercase tracking-[0.15em] py-4 px-8 transition-colors">
              Book Consultation
            </a>
            <a href="#portfolio" className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#1A1A1A] hover:text-gray-600 flex items-center gap-2">
              View Portfolio <span className="text-lg leading-none">→</span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20">
        <div className="w-[1px] h-6 bg-[#1A1A1A]"></div>
        <span className="text-[8px] font-bold tracking-[0.2em] uppercase text-[#1A1A1A]">Scroll to discover</span>
      </div>
    </section>
  );
}
