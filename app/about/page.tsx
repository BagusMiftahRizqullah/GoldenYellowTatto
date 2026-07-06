import React from 'react';
import Navbar from '@/components/Navbar';

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#ede8e1] pt-20 md:pt-24">
        {/* Hero Section */}
        <section className="py-20 md:py-28 bg-[#E4DED7] border-b border-[#C4BCB3]/30">
          <div className="container mx-auto px-4 lg:px-12 text-center">
            <p className="text-[10px] font-extrabold tracking-[0.3em] uppercase text-[#1A1A1A]/50 mb-6 font-sans">
              Since 2015 • Canggu, Bali
            </p>
            <h1 className="text-[3rem] md:text-[4.5rem] lg:text-[5.5rem] font-serif font-bold text-[#1A1A1A] tracking-tight leading-none">
              ABOUT <span className="italic font-normal">us</span>
            </h1>
            <p className="text-xl md:text-2xl font-serif font-medium text-[#1A1A1A]/70 mt-8 max-w-2xl mx-auto leading-relaxed">
              Every tattoo begins with a conversation. Every line carries intention. Every design exists only once.
            </p>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4 lg:px-12">
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
              {/* Left: Image */}
              <div className="w-full lg:w-1/2">
                <div className="aspect-[4/5] bg-[#D9D2C8] shadow-sm relative overflow-hidden">
                  <div
                    role="img"
                    aria-label="Golden Yellow Tattoo studio interior"
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('/about-us.webp')" }}
                  />
                </div>
              </div>

              {/* Right: Text */}
              <div className="w-full lg:w-1/2">
                <p className="text-[10px] font-extrabold tracking-[0.3em] uppercase text-[#1A1A1A]/50 mb-4 font-sans">
                  Our Story
                </p>
                <h2 className="text-[2rem] md:text-[2.5rem] font-serif font-bold text-[#1A1A1A] tracking-tight mb-8">
                  A decade of <span className="italic font-normal">dedication</span> to the art of tattooing.
                </h2>
                <div className="space-y-4 text-sm md:text-base font-sans text-[#1A1A1A]/70 leading-relaxed">
                  <p>
                    Golden Yellow Tattoo was founded in 2015 with a single belief: that every tattoo should be 
                    as unique as the person wearing it. Nestled in the creative heart of Canggu, Bali, our studio 
                    has grown from a small two-artist space into one of the island's most sought-after tattoo destinations.
                  </p>
                  <p>
                    We specialize in fine line, realism, traditional, and custom illustrative styles. But beyond 
                    technique, what sets us apart is our approach. We don't just ink skin — we translate stories, 
                    memories, and emotions into permanent works of art.
                  </p>
                  <p>
                    Over the past decade, we've had the privilege of tattooing thousands of clients from over 
                    60 countries. Each one leaves with more than a tattoo — they leave with a piece of Bali, 
                    a memory, and a mark that tells their story.
                  </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-[#C4BCB3]/30">
                  <div className="text-center">
                    <div className="text-[2rem] md:text-[2.5rem] font-serif font-bold text-[#1A1A1A]">10+</div>
                    <p className="text-[10px] font-extrabold tracking-[0.2em] uppercase text-[#1A1A1A]/50 mt-2 font-sans">Years</p>
                  </div>
                  <div className="text-center">
                    <div className="text-[2rem] md:text-[2.5rem] font-serif font-bold text-[#1A1A1A]">5000+</div>
                    <p className="text-[10px] font-extrabold tracking-[0.2em] uppercase text-[#1A1A1A]/50 mt-2 font-sans">Clients</p>
                  </div>
                  <div className="text-center">
                    <div className="text-[2rem] md:text-[2.5rem] font-serif font-bold text-[#1A1A1A]">8</div>
                    <p className="text-[10px] font-extrabold tracking-[0.2em] uppercase text-[#1A1A1A]/50 mt-2 font-sans">Artists</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Philosophy / Values Section */}
        <section className="py-20 md:py-28 bg-[#E4DED7] border-y border-[#C4BCB3]/30">
          <div className="container mx-auto px-4 lg:px-12">
            <div className="text-center mb-16">
              <p className="text-[10px] font-extrabold tracking-[0.3em] uppercase text-[#1A1A1A]/50 mb-4 font-sans">
                What We Stand For
              </p>
              <h2 className="text-[2rem] md:text-[2.5rem] font-serif font-bold text-[#1A1A1A] tracking-tight">
                Our <span className="italic font-normal">philosophy</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              {/* Value 1 */}
              <div className="text-center md:text-left">
                <div className="text-[3rem] font-serif font-bold text-[#1A1A1A] opacity-20 mb-4">01</div>
                <h3 className="text-lg md:text-xl font-serif font-bold text-[#1A1A1A] tracking-wide mb-3">
                  Artistry First
                </h3>
                <p className="text-sm font-sans text-[#1A1A1A]/70 leading-relaxed">
                  We believe tattooing is one of the highest forms of self-expression. Every design is treated 
                  as a custom artwork — never mass-produced, never repeated.
                </p>
              </div>

              {/* Value 2 */}
              <div className="text-center md:text-left">
                <div className="text-[3rem] font-serif font-bold text-[#1A1A1A] opacity-20 mb-4">02</div>
                <h3 className="text-lg md:text-xl font-serif font-bold text-[#1A1A1A] tracking-wide mb-3">
                  Safety & Hygiene
                </h3>
                <p className="text-sm font-sans text-[#1A1A1A]/70 leading-relaxed">
                  We maintain the highest standards of sterilization and hygiene. All equipment is single-use or 
                  medical-grade autoclave sterilized. Your safety is non-negotiable.
                </p>
              </div>

              {/* Value 3 */}
              <div className="text-center md:text-left">
                <div className="text-[3rem] font-serif font-bold text-[#1A1A1A] opacity-20 mb-4">03</div>
                <h3 className="text-lg md:text-xl font-serif font-bold text-[#1A1A1A] tracking-wide mb-3">
                  Collaborative Process
                </h3>
                <p className="text-sm font-sans text-[#1A1A1A]/70 leading-relaxed">
                  Your ideas matter. We work closely with you from consultation to final ink, ensuring the final 
                  result exceeds your expectations and reflects your vision.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Studio Section */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4 lg:px-12">
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
              {/* Left: Text */}
              <div className="w-full lg:w-1/2 order-2 lg:order-1">
                <p className="text-[10px] font-extrabold tracking-[0.3em] uppercase text-[#1A1A1A]/50 mb-4 font-sans">
                  The Studio
                </p>
                <h2 className="text-[2rem] md:text-[2.5rem] font-serif font-bold text-[#1A1A1A] tracking-tight mb-8">
                  A space designed for <span className="italic font-normal">creativity</span>.
                </h2>
                <div className="space-y-4 text-sm md:text-base font-sans text-[#1A1A1A]/70 leading-relaxed">
                  <p>
                    Our studio in Canggu was designed to be more than just a tattoo parlor — it's a creative 
                    sanctuary. With floor-to-ceiling windows, natural light floods the space, creating an atmosphere 
                    that's both calming and inspiring.
                  </p>
                  <p>
                    We've curated every detail: from the custom-built artist stations to the carefully 
                    selected playlist, to the private consultation rooms where ideas come to life. This is a 
                    space where both artists and clients feel at ease.
                  </p>
                  <p>
                    Located just minutes from Batu Bolong Beach, our studio is easily accessible and surrounded 
                    by Canggu's best cafes, shops, and surf spots. Make a day of it.
                  </p>
                </div>

                <a
                  href="https://maps.app.goo.gl/yZRBE7sDM9UhReRq8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-8 text-[12px] font-extrabold tracking-[0.2em] uppercase text-[#1A1A1A] hover:text-gray-500 transition-colors font-sans"
                >
                  Get Directions <span>→</span>
                </a>
              </div>

              {/* Right: Image Placeholder */}
              <div className="w-full lg:w-1/2 order-1 lg:order-2">
                <div className="aspect-[4/5] bg-[#D9D2C8] shadow-sm relative overflow-hidden">
                  <div
                    role="img"
                    aria-label="Golden Yellow Tattoo studio interior"
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('/about-us.webp')" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-16 md:py-20 bg-[#DFD8CF] border-t border-[#C4BCB3]/30">
          <div className="container mx-auto px-4 lg:px-12 text-center">
            <h2 className="text-[1.8rem] md:text-[2.5rem] font-serif font-bold text-[#1A1A1A] tracking-tight mb-4">
              Ready to start your <span className="italic font-normal">story</span>?
            </h2>
            <p className="text-sm md:text-base font-sans text-[#1A1A1A]/70 mb-8 max-w-md mx-auto">
              Book a consultation with one of our artists and let's create something timeless together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/booking"
                className="bg-[#1A1A1A] hover:bg-black text-white text-[11px] font-extrabold uppercase tracking-[0.2em] py-4 px-10 transition-colors font-sans inline-block"
              >
                Book Consultation
              </a>
              <a
                href="#portfolio"
                className="border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white text-[11px] font-extrabold uppercase tracking-[0.2em] py-4 px-10 transition-colors font-sans inline-block"
              >
                View Portfolio
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}