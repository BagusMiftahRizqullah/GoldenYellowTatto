'use client';

import React, { useEffect, useRef } from 'react';

export default function Home() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let scrollInterval: NodeJS.Timeout;
    
    const startScrolling = () => {
      scrollInterval = setInterval(() => {
        if (container) {
          const maxScroll = container.scrollWidth - container.clientWidth;
          if (container.scrollLeft >= maxScroll - 1) {
            // Reset to start when reaching the end
            container.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            // Scroll right by one item width (approx 192px + gap)
            container.scrollBy({ left: 250, behavior: 'smooth' });
          }
        }
      }, 3000); // Scroll every 3 seconds
    };

    startScrolling();

    // Pause on hover
    const handleMouseEnter = () => clearInterval(scrollInterval);
    const handleMouseLeave = () => startScrolling();

    container.addEventListener('mouseenter', handleMouseEnter);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      clearInterval(scrollInterval);
      if (container) {
        container.removeEventListener('mouseenter', handleMouseEnter);
        container.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <div className="flex flex-col w-full text-[#1A1A1A]">
      {/* 1. HERO SECTION */}
      <section id="home" className="w-full relative min-h-screen flex items-center bg-[#EBE6E0] pt-24 pb-16 overflow-hidden">
        
        {/* Full Screen Video Background */}
        <div className="absolute inset-0 w-full h-full z-0">
          <video 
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

      {/* 2. ACHIEVEMENTS SECTION */}
      <section className="py-20 bg-[#EBE6E0] border-t border-[#C4BCB3]/30 overflow-hidden">
        <div className="container mx-auto px-4 lg:px-12 text-center">
          <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#1A1A1A] mb-12">Achievements</h3>
          
          {/* Horizontal Scrollable Container */}
          <div 
            ref={scrollContainerRef}
            className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-8 -mx-4 px-4 lg:mx-0 lg:px-0"
          >
            <div className="flex gap-10 md:gap-16 min-w-max mx-auto">
              {[
                { year: "2018", title: "THE BEST STUDIO", subtitle: "Local Tattoo Expo" },
                { year: "2019", title: "BEST OF SHOW", subtitle: "International Convention" },
                { year: "2020", title: "FIRST BEST TATTOO", subtitle: "Asian Ink Festival" },
                { year: "2021", title: "BEST OF DAY", subtitle: "Thailand Tattoo Expo" },
                { year: "2022", title: "AND MORE", subtitle: "Multiple Awards" },
                { year: "2023", title: "MASTER CRAFT", subtitle: "European Tattoo Show" },
                { year: "2024", title: "BEST REALISM", subtitle: "Global Ink Masters" }
              ].map((award, i) => (
                <div key={i} className="flex items-center justify-center relative w-48 h-32 snap-center shrink-0">
                  {/* Left Laurel Wreath SVG */}
                  <svg className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-28 text-[#C4BCB3]" viewBox="0 0 45 100" fill="currentColor" opacity="0.6">
                    <path d="M43.7,11.2C35.5,14.6,29,21.5,25.5,29.9c-0.6,1.4-1.2,3-1.4,4.5c2.1-3.6,5.3-6.5,9.2-8.3c1.4-0.6,3-1.1,4.5-1.4 C36.2,19.9,38.8,15,43.7,11.2z"/>
                    <path d="M37.8,24.3c-7.3,1.9-13.3,7.2-16.1,14.7c-0.5,1.4-1,3-1.1,4.6c1.7-3.7,4.6-6.8,8.2-8.8c1.3-0.7,2.8-1.3,4.4-1.6 C31.7,31,33.7,26.7,37.8,24.3z"/>
                    <path d="M31.9,37.4c-6.8,0.2-12.7,4.3-16,10.6c-0.6,1.2-1,2.6-1.3,4.1c1.2-3.8,3.5-7.1,6.8-9.3c1.2-0.8,2.6-1.5,4-1.9 C27,39.3,28.7,37.8,31.9,37.4z"/>
                    <path d="M26.4,50.7c-5.8-1.5-11.5,1.2-15.5,6.5c-0.7,1-1.3,2.2-1.7,3.5c0.7-3.8,2.3-7.2,5.2-9.8c1.1-1,2.4-1.8,3.8-2.3 C19.9,47.8,21.8,48,26.4,50.7z"/>
                    <path d="M22.5,64.2c-4.4-3.1-9.9-1.9-14.5,2.4c-0.8,0.8-1.5,1.7-2.1,2.8c0.2-3.8,1.2-7.4,3.5-10.2c1-1.1,2.1-2,3.4-2.7 C14.3,56.1,16.5,58,22.5,64.2z"/>
                    <path d="M20.2,77.9c-2.9-4.5-7.9-4.9-13.1-1.6c-0.9,0.6-1.7,1.2-2.4,2.1c-0.3-3.6,0.2-7.3,1.9-10.4c0.8-1.1,1.8-2.1,3-2.9 C10.9,64.6,13.4,68.4,20.2,77.9z"/>
                    <path d="M19.7,91.8c-1.2-5.1-5.6-7.5-11.3-5.5c-1,0.3-1.9,0.7-2.7,1.3c-0.9-3.4-0.8-6.9,0.3-10.1c0.7-1.1,1.5-2.2,2.5-3 C9.6,74.2,12.5,80.1,19.7,91.8z"/>
                    <path d="M18.8,100c1.1-11.7,4.5-23,10.2-33.1c1.5-2.6,3.2-5.1,5-7.4c-1.3,4.4-2,9-2,13.7c0,13,4.1,25.3,11.5,35.6c0.5,0.7,0.1,1.8-0.8,1.8 c-8-0.2-15.9-2.1-23.2-5.7C19,104.7,18.7,103.5,18.8,100z"/>
                  </svg>
  
                  {/* Text Content */}
                  <div className="flex flex-col items-center justify-center text-center px-10">
                    <span className="text-[9px] font-bold tracking-[0.1em] uppercase text-[#1A1A1A]">{award.title}</span>
                    <span className="text-[14px] font-serif font-bold my-1.5 text-[#1A1A1A]">{award.year}</span>
                    <span className="text-[8px] font-bold tracking-widest uppercase text-gray-500">{award.subtitle}</span>
                  </div>
  
                  {/* Right Laurel Wreath SVG (Flipped) */}
                  <svg className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-28 text-[#C4BCB3] scale-x-[-1]" viewBox="0 0 45 100" fill="currentColor" opacity="0.6">
                    <path d="M43.7,11.2C35.5,14.6,29,21.5,25.5,29.9c-0.6,1.4-1.2,3-1.4,4.5c2.1-3.6,5.3-6.5,9.2-8.3c1.4-0.6,3-1.1,4.5-1.4 C36.2,19.9,38.8,15,43.7,11.2z"/>
                    <path d="M37.8,24.3c-7.3,1.9-13.3,7.2-16.1,14.7c-0.5,1.4-1,3-1.1,4.6c1.7-3.7,4.6-6.8,8.2-8.8c1.3-0.7,2.8-1.3,4.4-1.6 C31.7,31,33.7,26.7,37.8,24.3z"/>
                    <path d="M31.9,37.4c-6.8,0.2-12.7,4.3-16,10.6c-0.6,1.2-1,2.6-1.3,4.1c1.2-3.8,3.5-7.1,6.8-9.3c1.2-0.8,2.6-1.5,4-1.9 C27,39.3,28.7,37.8,31.9,37.4z"/>
                    <path d="M26.4,50.7c-5.8-1.5-11.5,1.2-15.5,6.5c-0.7,1-1.3,2.2-1.7,3.5c0.7-3.8,2.3-7.2,5.2-9.8c1.1-1,2.4-1.8,3.8-2.3 C19.9,47.8,21.8,48,26.4,50.7z"/>
                    <path d="M22.5,64.2c-4.4-3.1-9.9-1.9-14.5,2.4c-0.8,0.8-1.5,1.7-2.1,2.8c0.2-3.8,1.2-7.4,3.5-10.2c1-1.1,2.1-2,3.4-2.7 C14.3,56.1,16.5,58,22.5,64.2z"/>
                    <path d="M20.2,77.9c-2.9-4.5-7.9-4.9-13.1-1.6c-0.9,0.6-1.7,1.2-2.4,2.1c-0.3-3.6,0.2-7.3,1.9-10.4c0.8-1.1,1.8-2.1,3-2.9 C10.9,64.6,13.4,68.4,20.2,77.9z"/>
                    <path d="M19.7,91.8c-1.2-5.1-5.6-7.5-11.3-5.5c-1,0.3-1.9,0.7-2.7,1.3c-0.9-3.4-0.8-6.9,0.3-10.1c0.7-1.1,1.5-2.2,2.5-3 C9.6,74.2,12.5,80.1,19.7,91.8z"/>
                    <path d="M18.8,100c1.1-11.7,4.5-23,10.2-33.1c1.5-2.6,3.2-5.1,5-7.4c-1.3,4.4-2,9-2,13.7c0,13,4.1,25.3,11.5,35.6c0.5,0.7,0.1,1.8-0.8,1.8 c-8-0.2-15.9-2.1-23.2-5.7C19,104.7,18.7,103.5,18.8,100z"/>
                  </svg>
                </div>
              ))}
            </div>
          </div>
          
          {/* Pagination Dots */}
          <div className="flex justify-center gap-2 mt-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#1A1A1A]"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-[#C4BCB3]"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-[#C4BCB3]"></div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT US SECTION */}
      <section id="about" className="py-24 bg-[#E4DED7] shadow-[inset_0_15px_20px_-15px_rgba(0,0,0,0.1)] border-t border-[#C4BCB3]/40">
        <div className="container mx-auto px-4 lg:px-12 flex flex-col md:flex-row items-start justify-between gap-12 lg:gap-0">
          
          {/* Column 1: Title */}
          <div className="w-full md:w-1/4">
            <h2 className="text-4xl md:text-5xl font-serif text-[#1A1A1A]">
              ABOUT <span className="italic">us</span>
            </h2>
          </div>
          
          {/* Column 2: Text & Link */}
          <div className="w-full md:w-1/3 flex flex-col justify-start">
            <div className="text-lg md:text-xl font-serif leading-relaxed text-[#1A1A1A] mb-8">
              Every tattoo begins<br/>with a conversation.<br/>Every line carries intention.<br/>Every design exists only once.
            </div>
            <a href="#legacy" className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#1A1A1A] hover:text-gray-500 flex items-center gap-2">
              Read Our Story <span className="text-lg leading-none">→</span>
            </a>
          </div>
          
          {/* Column 3: Single Landscape Image */}
          <div className="w-full md:w-[35%] xl:w-1/3">
            <div className="w-full aspect-[16/9] shadow-sm relative overflow-hidden">
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('/about-us.png')" }}
              ></div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. STATS BANNER */}
      <section className="py-16 bg-[#4A453F] text-[#EBE6E0]">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-[#EBE6E0]/20">
            <div className="flex flex-col items-center justify-center">
              <span className="text-3xl font-serif mb-2">15+</span>
              <span className="text-[9px] font-bold tracking-[0.15em] uppercase">Years<br/>Experience</span>
            </div>
            <div className="flex flex-col items-center justify-center">
              <span className="text-3xl font-serif mb-2">9K</span>
              <span className="text-[9px] font-bold tracking-[0.15em] uppercase">Tattoos<br/>Completed</span>
            </div>
            <div className="flex flex-col items-center justify-center">
              <span className="text-3xl font-serif mb-2">2018</span>
              <span className="text-[9px] font-bold tracking-[0.15em] uppercase">First International<br/>Award</span>
            </div>
            <div className="flex flex-col items-center justify-center">
              <span className="text-3xl font-serif mb-2">100%</span>
              <span className="text-[9px] font-bold tracking-[0.15em] uppercase">Satisfaction<br/>Rate</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PORTFOLIO SECTION */}
      <section id="portfolio" className="py-24 bg-[#EBE6E0]">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="flex justify-between items-end mb-12 border-b border-[#C4BCB3]/50 pb-6">
            <h2 className="text-3xl font-serif">PORTFOLIO</h2>
            <a href="#gallery" className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#1A1A1A] hover:text-gray-500 flex items-center gap-2">
              View All Work <span className="text-lg leading-none">→</span>
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[1,2,3,4].map((i) => (
              <div key={i} className="flex flex-col text-center">
                <div className="aspect-[3/4] bg-gray-300 mb-4"></div>
                <span className="text-[9px] font-bold tracking-[0.15em] uppercase text-gray-500">Tattoo Photo</span>
                <span className="text-[9px] font-bold tracking-[0.15em] uppercase text-gray-500">{i}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CONSULTATION BANNER */}
      <section className="py-20 bg-[#D5CEC4]">
        <div className="container mx-auto px-4 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h3 className="text-3xl font-serif mb-2">Ready to Wear<br/>Your Story?</h3>
            <p className="text-[10px] font-bold tracking-[0.1em] uppercase text-gray-600">Let's start something timeless.</p>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-center">LET'S DO CONSULTATION</h2>
          <a href="#booking" className="bg-[#1A1A1A] hover:bg-black text-white text-[10px] font-bold uppercase tracking-[0.15em] py-4 px-10 transition-colors">
            Book Now
          </a>
        </div>
      </section>

      {/* 7. OUR STUDIO */}
      <section id="studio" className="py-24 bg-[#EBE6E0]">
        <div className="container mx-auto px-4 lg:px-12 flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/3">
            <h2 className="text-4xl font-serif mb-8">
              <span className="italic">Our</span><br/>STUDIO
            </h2>
            <p className="text-lg font-serif mb-6 leading-relaxed">
              A Private Space.<br/>Designed for<br/>Comfort and Focus.
            </p>
            <p className="text-sm text-gray-600 mb-8 max-w-sm">
              Every detail of our studio is designed to give you the best experience—clean, comfortable, and professional.
            </p>
            <a href="#" className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#1A1A1A] hover:text-gray-500 flex items-center gap-2">
              Explore Studio <span className="text-lg leading-none">→</span>
            </a>
          </div>
          <div className="w-full md:w-2/3">
            <div className="w-full aspect-video bg-gray-300"></div>
          </div>
        </div>
      </section>

      {/* 8. THE PROCESS */}
      <section id="process" className="py-24 bg-[#EBE6E0] border-t border-[#C4BCB3]/30">
        <div className="container mx-auto px-4 lg:px-12">
          <h2 className="text-4xl font-serif mb-16">
            <span className="italic">The</span><br/>PROCESS
          </h2>
          <div className="flex flex-col md:flex-row justify-between items-start gap-8 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-6 left-12 right-12 h-[1px] bg-[#C4BCB3]"></div>
            
            {[
              { num: "01", title: "Consultation", desc: "We listen, sketch, and understand your ideas." },
              { num: "02", title: "Design", desc: "We create a custom design tailored exclusively for you." },
              { num: "03", title: "Appointment", desc: "We prepare everything for your best experience." },
              { num: "04", title: "Tattoo Session", desc: "Detailed craftsmanship, hygiene standard, and focus." },
              { num: "05", title: "Aftercare", desc: "We guide you through the healing process and beyond." }
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center relative z-10 w-full md:w-48">
                <div className="w-12 h-12 bg-[#EBE6E0] border border-[#C4BCB3] rounded-full flex items-center justify-center mb-6">
                  <span className="text-xs font-serif">{step.num}</span>
                </div>
                <h4 className="text-[11px] font-bold tracking-[0.15em] uppercase mb-4">{step.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ & LEGACY */}
      <section id="faq" className="py-24 bg-[#EBE6E0] border-t border-[#C4BCB3]/30">
        <div className="container mx-auto px-4 lg:px-12 flex flex-col md:flex-row gap-16">
          <div className="w-full md:w-1/3">
            <h2 className="text-4xl font-serif mb-8">FAQ</h2>
            <p className="text-sm text-gray-600 mb-6 font-bold">Experience that shapes every masterpiece.</p>
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              Golden Yellow Tattoo was founded in 2015, but our journey started long before that. Our founder has been dedicated to the art of tattooing since 2008.
            </p>
            <p className="text-sm text-gray-600 mb-8 leading-relaxed">
              We have earned numerous Best Tattoo Awards at local conventions and international events. Today, our artists continue to bring experience, passion, and discipline to every piece we create.
            </p>
            <a href="#" className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#1A1A1A] hover:text-gray-500 flex items-center gap-2">
              Read Our Full Story <span className="text-lg leading-none">→</span>
            </a>
          </div>
          
          {/* Legacy Timeline */}
          <div id="legacy" className="w-full md:w-2/3">
            <div className="border-l border-[#C4BCB3] pl-8 py-4 space-y-12 relative">
              {[
                { year: "2008", title: "The Journey Begins", desc: "The journey started with a passion for tattooing and a commitment to mastering the craft." },
                { year: "2015", title: "First Best Tattoo Award", desc: "Recognized as The Best at local tattoo conventions." },
                { year: "2018", title: "Golden Yellow Tattoo Founded", desc: "Golden Yellow Tattoo was established with one vision: to create timeless, original tattoos at the highest standard." },
                { year: "2019", title: "Australia Awards", desc: "Winner of multiple awards in Australian tattoo events." },
                { year: "2022", title: "Thailand Awards", desc: "Awarded in Thailand for our outstanding works." },
                { year: "Today", title: "Thousands of Stories. One Standard.", desc: "Continuing to create meaningful tattoos for clients around the world." }
              ].map((item, i) => (
                <div key={i} className="relative">
                  <div className="absolute -left-10 w-4 h-4 bg-[#EBE6E0] border-2 border-[#1A1A1A] rounded-full mt-1"></div>
                  <div className="flex flex-col md:flex-row gap-4 md:gap-12">
                    <span className="text-sm font-bold tracking-widest text-gray-500 md:w-24 shrink-0">{item.year}</span>
                    <div>
                      <h4 className="text-sm font-bold mb-2">{item.title}</h4>
                      <p className="text-xs text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. CTA BANNER */}
      <section className="py-24 bg-[#1A1A1A] text-[#EBE6E0]">
        <div className="container mx-auto px-4 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif mb-4">READY TO WEAR<br/>YOUR STORY?</h2>
            <p className="text-[10px] font-bold tracking-[0.1em] uppercase text-gray-400">Let's start something timeless.</p>
          </div>
          <a href="#booking" className="border border-[#EBE6E0] hover:bg-[#EBE6E0] hover:text-[#1A1A1A] text-[#EBE6E0] text-[10px] font-bold uppercase tracking-[0.15em] py-4 px-10 transition-colors">
            Book Consultation
          </a>
        </div>
      </section>

      {/* 11. TESTIMONIALS */}
      <section className="py-24 bg-[#EBE6E0]">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="flex justify-between items-end mb-12 border-b border-[#C4BCB3]/50 pb-6">
            <h2 className="text-[11px] font-bold tracking-[0.2em] uppercase">Testimonial</h2>
            <a href="#" className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#1A1A1A] hover:text-gray-500 flex items-center gap-2">
              View All Artists <span className="text-lg leading-none">→</span>
            </a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Yuda', 'Duke', 'Deva', 'Adit'].map((name, i) => (
              <div key={i} className="flex flex-col text-center">
                <div className="aspect-square bg-gray-300 mb-4"></div>
                <span className="text-[10px] font-bold tracking-[0.15em] uppercase">{name}</span>
                <span className="text-[9px] text-gray-500 uppercase tracking-widest mt-1">Japanese / Black & Grey</span>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}