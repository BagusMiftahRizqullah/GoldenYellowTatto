import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Best Tattoo Bali — Expert Tattoo Artists in Bali | Golden Yellow Tattoo",
  description:
    "Looking for the best tattoo in Bali? Golden Yellow Tattoo offers world-class tattoo artistry in Bali with custom designs, sterile environment, and professional artists. Book your session today.",
  keywords: [
    "tattoo bali",
    "best tattoo bali",
    "tattoo studio bali",
    "tattoo artist bali",
    "custom tattoo bali",
    "golden yellow tattoo",
    "tattoo parlour bali",
    "bali tattoo",
    "professional tattoo bali",
    "tattoo shop bali",
  ],
  openGraph: {
    title: "Best Tattoo Bali — Expert Tattoo Artists at Golden Yellow Tattoo",
    description:
      "World-class custom tattoos in Bali by professional artists. Sterile, safe, and stunning artwork. Book your session now.",
    url: "https://goldenyellowtattoo.com/tattoo-bali",
    type: "website",
    images: ["/hero-bg.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Tattoo Bali — Golden Yellow Tattoo",
    description:
      "World-class custom tattoos in Bali by professional artists. Book your session now.",
    images: ["/hero-bg.webp"],
  },
};

export default function TattooBaliPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full min-h-[70vh] max-h-[800px] flex items-center justify-center overflow-hidden bg-[#0f0b0a]">
        <div className="absolute inset-0">
          <Image
            src="/hero-bg.webp"
            alt="Best tattoo Bali at Golden Yellow Tattoo studio"
            fill
            className="object-cover opacity-50"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f0b0a]/85 via-[#0f0b0a]/70 to-[#1a1512]/80" />
        </div>

        <div className="relative z-10 container mx-auto px-4 lg:px-14 text-center py-16 md:py-20">
          <span className="inline-block text-[#c9a84c] tracking-[0.25em] uppercase text-xs md:text-sm font-medium mb-4 md:mb-6 font-sans">
            Premium Tattoo Studio in Bali
          </span>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black text-white uppercase tracking-tighter leading-[0.9] font-sans">
            Tattoo
            <br />
            Bali
          </h1>

          <p className="max-w-2xl mx-auto text-sm md:text-base text-[#d5cfc9] leading-relaxed mt-6 md:mt-8 font-light font-sans">
            Experience the finest tattoo artistry on the Island of the Gods.
            Golden Yellow Tattoo brings world-class custom tattoos to Bali
            with uncompromising quality, strict hygiene standards, and the
            most talented artists in the region.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 md:mt-10">
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 bg-[#c9a84c] hover:bg-[#d4b45a] text-[#0f0b0a] font-semibold px-8 py-3.5 rounded text-sm uppercase tracking-wider transition-colors"
            >
              Book Your Session
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 border border-[#c9a84c]/40 hover:border-[#c9a84c] text-[#c9a84c] px-8 py-3.5 rounded text-sm uppercase tracking-wider transition-colors"
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Why Bali for Tattoos */}
      <section className="py-16 md:py-24 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12 max-w-4xl">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-[#c9a84c] tracking-[0.2em] uppercase text-xs font-medium">
              The Island's Premier Destination
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0f0b0a] mt-3 font-sans">
              Why Get a Tattoo in Bali?
            </h2>
          </div>

          <div className="space-y-8 text-[#3a3532] leading-relaxed font-sans">
            <p>
              Bali has earned its reputation as one of the world's most sought-after
              destinations for tattoos. The island's unique blend of artistic
              heritage, international influence, and tropical paradise setting
              creates an unparalleled environment for getting inked. At Golden
              Yellow Tattoo, we've harnessed everything that makes tattooing in
              Bali special and elevated it to world-class standards.
            </p>
            <p>
              What sets Bali apart is not just the stunning locations or the
              affordable luxury — it's the concentration of extraordinary talent.
              Over the past decade, Bali has attracted some of the finest tattoo
              artists from across the globe, creating a vibrant community where
              techniques, styles, and artistic visions constantly evolve. When you
              choose to get tattooed in Bali, you're tapping into a global hub of
              tattoo excellence.
            </p>
            <p>
              Golden Yellow Tattoo stands at the forefront of this movement. Our
              studio was founded with a singular mission: to provide the highest
              quality tattoo experience in Bali, combining technical mastery with
              genuine artistic expression. Every artist on our team brings years
              of specialized experience, whether in fine line, realism, traditional,
              neo-traditional, or contemporary styles.
            </p>
            <p>
              Beyond the artistry, Bali offers a healing environment that's
              genuinely conducive to tattoo aftercare. The warm climate, relaxed
              atmosphere, and access to quality skincare products make the healing
              process smoother. Many of our international clients plan their
              tattoo sessions as part of a broader Bali experience — getting inked
              in the morning and watching the sunset over rice terraces in the
              evening.
            </p>
          </div>
        </div>
      </section>

      {/* The Golden Yellow Tattoo Experience */}
      <section className="py-16 md:py-24 bg-[#0f0b0a]">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-[#c9a84c] tracking-[0.2em] uppercase text-xs font-medium">
              What Makes Us Different
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mt-3 font-sans">
              The Golden Yellow Experience
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            <div className="bg-[#1a1512] border border-[#2a2522]/50 rounded-2xl p-8 hover:border-[#c9a84c]/30 transition-colors">
              <div className="w-12 h-12 bg-[#c9a84c]/10 rounded-full flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-[#c9a84c]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 font-sans">
                Sterile & Safe Environment
              </h3>
              <p className="text-[#b0a9a3] leading-relaxed font-sans">
                We maintain hospital-grade sterilization protocols. All needles are
                single-use, all equipment is autoclave-sterilized, and our studio
                exceeds international health and safety standards. Your safety is
                our absolute priority.
              </p>
            </div>

            <div className="bg-[#1a1512] border border-[#2a2522]/50 rounded-2xl p-8 hover:border-[#c9a84c]/30 transition-colors">
              <div className="w-12 h-12 bg-[#c9a84c]/10 rounded-full flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-[#c9a84c]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 font-sans">
                Custom Design Approach
              </h3>
              <p className="text-[#b0a9a3] leading-relaxed font-sans">
                Every tattoo we create is custom-designed for the individual. We
                collaborate closely with each client to understand their vision,
                story, and aesthetic preferences, translating ideas into artwork
                that's uniquely yours.
              </p>
            </div>

            <div className="bg-[#1a1512] border border-[#2a2522]/50 rounded-2xl p-8 hover:border-[#c9a84c]/30 transition-colors">
              <div className="w-12 h-12 bg-[#c9a84c]/10 rounded-full flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-[#c9a84c]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 font-sans">
                Multi-Style Expertise
              </h3>
              <p className="text-[#b0a9a3] leading-relaxed font-sans">
                From micro-realism and fine line to Japanese traditional and
                neo-traditional, our team covers a comprehensive range of styles.
                Each artist specializes in their craft, ensuring you get an expert
                for your chosen style.
              </p>
            </div>

            <div className="bg-[#1a1512] border border-[#2a2522]/50 rounded-2xl p-8 hover:border-[#c9a84c]/30 transition-colors">
              <div className="w-12 h-12 bg-[#c9a84c]/10 rounded-full flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-[#c9a84c]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 font-sans">
                Premium Studio Atmosphere
              </h3>
              <p className="text-[#b0a9a3] leading-relaxed font-sans">
                Our studio is designed for comfort and inspiration. With private
                tattooing rooms, curated music, climate control, and a welcoming
                ambiance, we ensure your hours in the chair are as enjoyable as
                the result on your skin.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tattoo Styles Available */}
      <section className="py-16 md:py-24 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12 max-w-4xl">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-[#c9a84c] tracking-[0.2em] uppercase text-xs font-medium">
              Find Your Style
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0f0b0a] mt-3 font-sans">
              Tattoo Styles We Specialize In
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Link
              href="/fine-line-tattoo-bali"
              className="group bg-white border border-[#d5cfc9] rounded-2xl p-6 hover:border-[#c9a84c] hover:shadow-lg transition-all"
            >
              <h3 className="text-lg font-bold text-[#0f0b0a] mb-2 group-hover:text-[#c9a84c] transition-colors font-sans">
                Fine Line Tattoo
              </h3>
              <p className="text-sm text-[#6a6561] leading-relaxed font-sans">
                Delicate, precise lines creating elegant and subtle artwork. Perfect
                for minimalist designs, script, botanical illustrations, and
                micro-realism pieces with exceptional detail.
              </p>
            </Link>

            <Link
              href="/realism-tattoo-bali"
              className="group bg-white border border-[#d5cfc9] rounded-2xl p-6 hover:border-[#c9a84c] hover:shadow-lg transition-all"
            >
              <h3 className="text-lg font-bold text-[#0f0b0a] mb-2 group-hover:text-[#c9a84c] transition-colors font-sans">
                Realism & Micro-Realism
              </h3>
              <p className="text-sm text-[#6a6561] leading-relaxed font-sans">
                Photorealistic portraits, nature scenes, and detailed imagery that
                captures every subtle nuance. Our realism artists bring your
                vision to life with stunning accuracy.
              </p>
            </Link>

            <div className="bg-white border border-[#d5cfc9] rounded-2xl p-6">
              <h3 className="text-lg font-bold text-[#0f0b0a] mb-2 font-sans">
                Traditional & Neo-Traditional
              </h3>
              <p className="text-sm text-[#6a6561] leading-relaxed font-sans">
                Bold lines, vibrant colors, and timeless designs inspired by
                classic American and Japanese traditions, updated with modern
                techniques and artistic sensibilities.
              </p>
            </div>

            <div className="bg-white border border-[#d5cfc9] rounded-2xl p-6">
              <h3 className="text-lg font-bold text-[#0f0b0a] mb-2 font-sans">
                Geometric & Mandala
              </h3>
              <p className="text-sm text-[#6a6561] leading-relaxed font-sans">
                Sacred geometry, intricate mandalas, and dot work that showcase
                mathematical precision combined with spiritual symbolism. Each
                pattern is custom-calculated and perfectly executed.
              </p>
            </div>

            <div className="bg-white border border-[#d5cfc9] rounded-2xl p-6">
              <h3 className="text-lg font-bold text-[#0f0b0a] mb-2 font-sans">
                Blackwork & Illustrative
              </h3>
              <p className="text-sm text-[#6a6561] leading-relaxed font-sans">
                Bold black compositions ranging from abstract patterns to detailed
                illustrative work. Versatile and striking, blackwork tattoos age
                beautifully and make powerful statements.
              </p>
            </div>

            <div className="bg-white border border-[#d5cfc9] rounded-2xl p-6">
              <h3 className="text-lg font-bold text-[#0f0b0a] mb-2 font-sans">
                Cover-Up & Rework
              </h3>
              <p className="text-sm text-[#6a6561] leading-relaxed font-sans">
                Transform unwanted tattoos into masterpieces. Our artists are
                skilled in creative cover-ups and reworks, breathing new life
                into old or poorly executed tattoos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Process */}
      <section className="py-16 md:py-24 bg-[#0f0b0a]">
        <div className="container mx-auto px-4 lg:px-12 max-w-4xl">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-[#c9a84c] tracking-[0.2em] uppercase text-xs font-medium">
              Your Journey
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mt-3 font-sans">
              From Concept to Masterpiece
            </h2>
          </div>

          <div className="space-y-12">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-shrink-0 w-14 h-14 bg-[#c9a84c]/10 rounded-full flex items-center justify-center text-[#c9a84c] text-2xl font-black font-sans">
                1
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-3 font-sans">
                  Consultation & Design
                </h3>
                <p className="text-[#b0a9a3] leading-relaxed font-sans">
                  Your journey begins with a thorough consultation. We discuss your
                  ideas, examine reference images, and explore the story you want
                  to tell through your tattoo. Our artists provide professional
                  input on placement, sizing, and style to ensure the best possible
                  outcome. A custom design is then created specifically for you.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-shrink-0 w-14 h-14 bg-[#c9a84c]/10 rounded-full flex items-center justify-center text-[#c9a84c] text-2xl font-black font-sans">
                2
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-3 font-sans">
                  Preparation
                </h3>
                <p className="text-[#b0a9a3] leading-relaxed font-sans">
                  We provide complete pre-session guidance including skincare
                  recommendations, nutrition advice, and what to wear on the day.
                  Our studio is prepared to the highest hygiene standards, and
                  we walk you through every step before the needle touches skin.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-shrink-0 w-14 h-14 bg-[#c9a84c]/10 rounded-full flex items-center justify-center text-[#c9a84c] text-2xl font-black font-sans">
                3
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-3 font-sans">
                  The Session
                </h3>
                <p className="text-[#b0a9a3] leading-relaxed font-sans">
                  Your tattoo session is conducted in a private, comfortable room
                  with your dedicated artist. We use premium inks, single-use
                  needles, and state-of-the-art equipment. Throughout the process,
                  we prioritize your comfort — taking breaks as needed and
                  maintaining clear communication.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-shrink-0 w-14 h-14 bg-[#c9a84c]/10 rounded-full flex items-center justify-center text-[#c9a84c] text-2xl font-black font-sans">
                4
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-3 font-sans">
                  Aftercare & Follow-Up
                </h3>
                <p className="text-[#b0a9a3] leading-relaxed font-sans">
                  We provide detailed aftercare instructions and a complimentary
                  aftercare kit. Our relationship doesn't end when you leave the
                  studio — we schedule follow-up check-ins, offer free touch-ups
                  within a specified period, and are always available to answer
                  your questions during the healing process.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 bg-[#c9a84c] hover:bg-[#d4b45a] text-[#0f0b0a] font-semibold px-8 py-3.5 rounded text-sm uppercase tracking-wider transition-colors"
            >
              Start Your Journey
            </Link>
          </div>
        </div>
      </section>

      {/* Tattoo Destinations in Bali */}
      <section className="py-16 md:py-24 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12 max-w-4xl">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-[#c9a84c] tracking-[0.2em] uppercase text-xs font-medium">
              Our Locations
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0f0b0a] mt-3 font-sans">
              Tattoo Destinations in Bali
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link
              href="/tattoo-seminyak"
              className="group relative rounded-2xl overflow-hidden aspect-[4/3]"
            >
              <Image
                src="/1tatoexample.webp"
                alt="Tattoo Seminyak Bali"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f0b0a]/90 via-[#0f0b0a]/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-black text-white mb-2 font-sans">
                  Tattoo Seminyak
                </h3>
                <p className="text-sm text-[#d5cfc9]">
                  Premium tattooing in Bali's most sophisticated neighborhood
                </p>
              </div>
            </Link>

            <Link
              href="/tattoo-canggu"
              className="group relative rounded-2xl overflow-hidden aspect-[4/3]"
            >
              <Image
                src="/2tatoexample.webp"
                alt="Tattoo Canggu Bali"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f0b0a]/90 via-[#0f0b0a]/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-black text-white mb-2 font-sans">
                  Tattoo Canggu
                </h3>
                <p className="text-sm text-[#d5cfc9]">
                  Creative ink in Bali's trendiest coastal village
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-[#0f0b0a]">
        <div className="container mx-auto px-4 lg:px-12 max-w-3xl">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-[#c9a84c] tracking-[0.2em] uppercase text-xs font-medium">
              Common Questions
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mt-3 font-sans">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            <details className="group bg-[#1a1512] border border-[#2a2522] rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer p-5 md:p-6 text-white font-semibold font-sans list-none">
                How much does a tattoo cost in Bali?
                <svg className="w-5 h-5 text-[#c9a84c] flex-shrink-0 ml-3 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 md:px-6 pb-5 md:pb-6 text-[#b0a9a3] leading-relaxed font-sans">
                Tattoo pricing at Golden Yellow Tattoo is based on size, complexity,
                placement, and the artist's specialization. Small minimalist pieces
                start from IDR 1,500,000, while large custom pieces are quoted on a
                session or project basis. During your consultation, we'll provide a
                transparent, detailed quote with no hidden costs. Compared to Western
                countries, Bali offers exceptional value without sacrificing quality
                — you get world-class artistry at competitive local prices.
              </div>
            </details>

            <details className="group bg-[#1a1512] border border-[#2a2522] rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer p-5 md:p-6 text-white font-semibold font-sans list-none">
                Is it safe to get a tattoo in Bali?
                <svg className="w-5 h-5 text-[#c9a84c] flex-shrink-0 ml-3 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 md:px-6 pb-5 md:pb-6 text-[#b0a9a3] leading-relaxed font-sans">
                Absolutely — when you choose a reputable, professional studio like
                Golden Yellow Tattoo. We maintain hospital-grade sterilization,
                use single-use needles exclusively, and follow international health
                protocols that meet or exceed Australian, European, and American
                standards. Every artist is certified in bloodborne pathogen
                prevention. We encourage all clients to tour our facility before
                booking — transparency is fundamental to our practice.
              </div>
            </details>

            <details className="group bg-[#1a1512] border border-[#2a2522] rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer p-5 md:p-6 text-white font-semibold font-sans list-none">
                How do I book a tattoo session?
                <svg className="w-5 h-5 text-[#c9a84c] flex-shrink-0 ml-3 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 md:px-6 pb-5 md:pb-6 text-[#b0a9a3] leading-relaxed font-sans">
                You can book directly through our website's booking page
                or contact us via WhatsApp. We recommend booking 1-3 weeks in
                advance, especially during Bali's peak tourist seasons. For larger
                projects, earlier consultation is advisable. A deposit is required
                to secure your appointment, which is deducted from the final cost
                of your tattoo.
              </div>
            </details>

            <details className="group bg-[#1a1512] border border-[#2a2522] rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer p-5 md:p-6 text-white font-semibold font-sans list-none">
                Can I swim after getting a tattoo?
                <svg className="w-5 h-5 text-[#c9a84c] flex-shrink-0 ml-3 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 md:px-6 pb-5 md:pb-6 text-[#b0a9a3] leading-relaxed font-sans">
                We strongly advise against swimming for at least 2-4 weeks after
                getting your tattoo. Submerging a fresh tattoo in pools, oceans,
                or bathtubs increases the risk of infection and can compromise
                healing. This is especially important in Bali where many visitors
                are tempted by pools and beaches. We recommend scheduling your
                tattoo toward the end of your Bali trip so you can enjoy water
                activities first.
              </div>
            </details>

            <details className="group bg-[#1a1512] border border-[#2a2522] rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer p-5 md:p-6 text-white font-semibold font-sans list-none">
                What should I do to prepare for my tattoo session?
                <svg className="w-5 h-5 text-[#c9a84c] flex-shrink-0 ml-3 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 md:px-6 pb-5 md:pb-6 text-[#b0a9a3] leading-relaxed font-sans">
                Get a good night's sleep, eat a nutritious meal beforehand, and
                stay well-hydrated. Avoid alcohol for at least 24 hours before your
                session (it thins your blood). Wear comfortable clothing that
                allows easy access to the tattoo area. Bring snacks and water for
                longer sessions. Most importantly, arrive with a relaxed mindset —
                our team will take care of everything else.
              </div>
            </details>

            <details className="group bg-[#1a1512] border border-[#2a2522] rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer p-5 md:p-6 text-white font-semibold font-sans list-none">
                Do you offer touch-ups?
                <svg className="w-5 h-5 text-[#c9a84c] flex-shrink-0 ml-3 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 md:px-6 pb-5 md:pb-6 text-[#b0a9a3] leading-relaxed font-sans">
                Yes. We include one complimentary touch-up session within 6 months
                of your tattoo appointment. Tattoos naturally settle during healing
                and occasionally small areas may need refreshing — we're happy to
                ensure your tattoo looks its absolute best. Simply contact us to
                schedule your touch-up.
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#f4efed] to-white">
        <div className="container mx-auto px-4 lg:px-12 max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0f0b0a] mb-6 font-sans">
            Ready to Create Your Next Masterpiece?
          </h2>
          <p className="text-[#6a6561] leading-relaxed mb-10 max-w-xl mx-auto font-sans">
            Whether you're a first-timer or a seasoned collector, Golden Yellow
            Tattoo is Bali's premier destination for extraordinary tattoo art.
            Book your consultation today and let's bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 bg-[#c9a84c] hover:bg-[#d4b45a] text-[#0f0b0a] font-semibold px-8 py-3.5 rounded text-sm uppercase tracking-wider transition-colors"
            >
              Book Your Session
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[#0f0b0a] hover:text-[#c9a84c] font-medium text-sm transition-colors font-sans"
            >
              ← Back to Homepage
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}