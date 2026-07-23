import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Fine Line Tattoo Bali — Minimalist & Detailed Fine Line Art | Golden Yellow Tattoo",
  description:
    "Discover the finest fine line tattoo artists in Bali. Golden Yellow Tattoo specializes in delicate, precise fine line tattoos — from micro-realism to minimalist botanical designs. Book a consultation today.",
  keywords: [
    "fine line tattoo bali",
    "minimalist tattoo bali",
    "micro realism tattoo bali",
    "delicate tattoo bali",
    "fine line artist bali",
    "golden yellow tattoo",
    "small tattoo bali",
    "line art tattoo bali",
    "botanical tattoo bali",
    "precise tattoo bali",
  ],
  openGraph: {
    title: "Fine Line Tattoo Bali — Minimalist & Detailed Fine Line Art",
    description:
      "Expert fine line tattoo artists in Bali. Delicate, precise, and stunning custom designs by Golden Yellow Tattoo.",
    url: "https://goldenyellowtattoo.com/fine-line-tattoo-bali",
    type: "website",
    images: ["/1tatoexample.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fine Line Tattoo Bali — Golden Yellow Tattoo",
    description:
      "Expert fine line tattoo artists in Bali. Delicate and precise custom designs.",
    images: ["/1tatoexample.webp"],
  },
};

export default function FineLineTattooBaliPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative w-full min-h-[70vh] max-h-[800px] flex items-center justify-center overflow-hidden bg-[#0f0b0a]">
        <div className="absolute inset-0">
          <Image
            src="/1tatoexample.webp"
            alt="Fine line tattoo Bali by Golden Yellow Tattoo"
            fill
            className="object-cover opacity-45"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f0b0a]/85 via-[#0f0b0a]/70 to-[#1a1512]/80" />
        </div>

        <div className="relative z-10 container mx-auto px-4 lg:px-14 text-center py-16 md:py-20">
          <span className="inline-block text-[#c9a84c] tracking-[0.25em] uppercase text-xs md:text-sm font-medium mb-4 md:mb-6 font-sans">
            Precision & Artistry in Bali
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black text-white uppercase tracking-tighter leading-[0.9] font-sans">
            Fine Line
            <br />
            Tattoo Bali
          </h1>
          <p className="max-w-2xl mx-auto text-sm md:text-base text-[#d5cfc9] leading-relaxed mt-6 md:mt-8 font-light font-sans">
            Experience the art of subtlety with Bali's premier fine line tattoo
            specialists. Every stroke is intentional, every detail refined —
            transforming delicate lines into timeless body art.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 md:mt-10">
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 bg-[#c9a84c] hover:bg-[#d4b45a] text-[#0f0b0a] font-semibold px-8 py-3.5 rounded text-sm uppercase tracking-wider transition-colors"
            >
              Book a Consultation
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 border border-[#c9a84c]/40 hover:border-[#c9a84c] text-[#c9a84c] px-8 py-3.5 rounded text-sm uppercase tracking-wider transition-colors"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* What is Fine Line */}
      <section className="py-16 md:py-24 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12 max-w-4xl">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-[#c9a84c] tracking-[0.2em] uppercase text-xs font-medium">
              The Art of Subtlety
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0f0b0a] mt-3 font-sans">
              What Is Fine Line Tattooing?
            </h2>
          </div>
          <div className="space-y-8 text-[#3a3532] leading-relaxed font-sans">
            <p>
              Fine line tattooing is an art form defined by its precision and
              delicacy. Using ultra-fine needles — often single-needle configurations
              — fine line artists create intricate designs with exceptionally thin,
              clean lines. Unlike traditional tattooing, which typically uses
              bolder, thicker outlines, fine line tattooing demands an extraordinary
              level of technical skill and a steady hand. Every millimeter matters.
            </p>
            <p>
              At Golden Yellow Tattoo, fine line tattooing is one of our core
              specialties. Our artists have dedicated years to mastering the
              techniques that make this style possible: precise needle depth control,
              smooth consistent strokes, and an intimate understanding of how fine
              line work ages over time. The result is tattoo art that feels
              effortless and elegant — pieces that enhance your body rather than
              overwhelm it.
            </p>
            <p>
              Fine line tattoos are particularly popular for botanical illustrations,
              minimalist geometric designs, delicate script and lettering, micro-
              portraits, and subtle symbolic pieces. The style appeals to
              individuals who value understated beauty and want body art that
              integrates seamlessly with their personal aesthetic. In Bali, the
              demand for fine line tattoos has grown exponentially as more visitors
              seek refined, elegant ink in a world-class destination.
            </p>
            <p>
              The longevity of fine line tattoos is a common concern, and it's
              one we address with complete honesty. When executed by a skilled
              artist using quality materials and when properly cared for during
              healing, fine line tattoos can last a lifetime. They may require
              occasional touch-up over decades, but this is true of all tattoo
              styles. Our commitment is to create fine line work that ages
              gracefully and remains beautiful.
            </p>
          </div>
        </div>
      </section>

      {/* Fine Line Sub-Styles */}
      <section className="py-16 md:py-24 bg-[#0f0b0a]">
        <div className="container mx-auto px-4 lg:px-12 max-w-5xl">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-[#c9a84c] tracking-[0.2em] uppercase text-xs font-medium">
              Explore the Possibilities
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mt-3 font-sans">
              Fine Line Styles We Offer
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#1a1512] border border-[#2a2522] rounded-xl p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-[#c9a84c]/10 mx-auto mb-4 flex items-center justify-center text-2xl text-[#c9a84c]">🌿</div>
              <h3 className="text-lg font-bold text-white mb-2 font-sans">Botanical & Floral</h3>
              <p className="text-sm text-[#b0a9a3] leading-relaxed font-sans">
                Delicate leaves, flowers, and botanical illustrations. Perfect for
                those who find beauty in nature's finest details.
              </p>
            </div>
            <div className="bg-[#1a1512] border border-[#2a2522] rounded-xl p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-[#c9a84c]/10 mx-auto mb-4 flex items-center justify-center text-2xl text-[#c9a84c]">✒️</div>
              <h3 className="text-lg font-bold text-white mb-2 font-sans">Script & Lettering</h3>
              <p className="text-sm text-[#b0a9a3] leading-relaxed font-sans">
                Elegant cursive, modern calligraphy, and meaningful phrases
                rendered in impossibly fine, smooth lines.
              </p>
            </div>
            <div className="bg-[#1a1512] border border-[#2a2522] rounded-xl p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-[#c9a84c]/10 mx-auto mb-4 flex items-center justify-center text-2xl text-[#c9a84c]">🔬</div>
              <h3 className="text-lg font-bold text-white mb-2 font-sans">Micro-Realism</h3>
              <p className="text-sm text-[#b0a9a3] leading-relaxed font-sans">
                Tiny, hyper-detailed portraits and scenes — a testament to the
                artist's precision and mastery.
              </p>
            </div>
            <div className="bg-[#1a1512] border border-[#2a2522] rounded-xl p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-[#c9a84c]/10 mx-auto mb-4 flex items-center justify-center text-2xl text-[#c9a84c]">⬡</div>
              <h3 className="text-lg font-bold text-white mb-2 font-sans">Geometric & Mandala</h3>
              <p className="text-sm text-[#b0a9a3] leading-relaxed font-sans">
                Sacred geometry and intricate mandalas that rely on flawless
                line work and mathematical precision.
              </p>
            </div>
            <div className="bg-[#1a1512] border border-[#2a2522] rounded-xl p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-[#c9a84c]/10 mx-auto mb-4 flex items-center justify-center text-2xl text-[#c9a84c]">🐾</div>
              <h3 className="text-lg font-bold text-white mb-2 font-sans">Pet Portraits</h3>
              <p className="text-sm text-[#b0a9a3] leading-relaxed font-sans">
                Minimalist yet expressive pet portraits that capture your furry
                friend's personality in clean, elegant lines.
              </p>
            </div>
            <div className="bg-[#1a1512] border border-[#2a2522] rounded-xl p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-[#c9a84c]/10 mx-auto mb-4 flex items-center justify-center text-2xl text-[#c9a84c]">✨</div>
              <h3 className="text-lg font-bold text-white mb-2 font-sans">Abstract & Minimalist</h3>
              <p className="text-sm text-[#b0a9a3] leading-relaxed font-sans">
                Pure expression through line — abstract compositions that are as
                personal as they are visually captivating.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Bali for Fine Line */}
      <section className="py-16 md:py-24 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12 max-w-4xl">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-[#c9a84c] tracking-[0.2em] uppercase text-xs font-medium">
              Location & Artistry Combined
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0f0b0a] mt-3 font-sans">
              Why Get Fine Line Tattoo in Bali?
            </h2>
          </div>
          <div className="space-y-8 text-[#3a3532] leading-relaxed font-sans">
            <p>
              Bali has emerged as one of the world's leading destinations for fine
              line tattooing. The island has attracted a concentration of world-class
              artists specializing in this technically demanding style. At Golden
              Yellow Tattoo, our fine line artists bring international training
              and years of focused experience, ensuring you receive work that
              matches or exceeds the quality you'd find in any major global studio.
            </p>
            <p>
              The value proposition is undeniable. In Europe, North America, or
              Australia, premium fine line work comes with extremely high price
              tags. In Bali, you access the same level of artistry — often from
              artists with global clientele — at significantly more accessible
              rates. This allows you to invest in larger pieces or multiple
              sessions while staying within budget.
            </p>
            <p>
              The healing environment in Bali offers an advantage too. The warm,
              tropical climate means you don't need to bundle up in heavy clothing
              that can irritate a fresh tattoo. The relaxed vacation atmosphere
              reduces stress, which supports better healing outcomes. Many clients
              design their entire Bali trip around their tattoo appointment —
              arriving a few days early to relax, getting inked, and then enjoying
              the island while their tattoo heals.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-[#0f0b0a]">
        <div className="container mx-auto px-4 lg:px-12 max-w-3xl">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-[#c9a84c] tracking-[0.2em] uppercase text-xs font-medium">
              Common Questions
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mt-3 font-sans">
              Fine Line Tattoo FAQ
            </h2>
          </div>

          <div className="space-y-4">
            <details className="group bg-[#1a1512] border border-[#2a2522] rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer p-5 md:p-6 text-white font-semibold font-sans list-none">
                Do fine line tattoos hurt less?
                <svg className="w-5 h-5 text-[#c9a84c] flex-shrink-0 ml-3 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 md:px-6 pb-5 md:pb-6 text-[#b0a9a3] leading-relaxed font-sans">
                Generally, yes — fine line tattoos tend to be less painful than
                traditional tattoos because the needles are smaller and there's
                less trauma to the skin. However, pain tolerance is highly
                individual and depends on placement. Areas with thin skin, like
                the ribs or inner arm, will be more sensitive regardless of style.
              </div>
            </details>

            <details className="group bg-[#1a1512] border border-[#2a2522] rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer p-5 md:p-6 text-white font-semibold font-sans list-none">
                How long do fine line tattoos last?
                <svg className="w-5 h-5 text-[#c9a84c] flex-shrink-0 ml-3 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 md:px-6 pb-5 md:pb-6 text-[#b0a9a3] leading-relaxed font-sans">
                When done by an experienced artist and properly cared for, fine
                line tattoos can last a lifetime. They may fade or spread slightly
                more over decades compared to bold traditional tattoos, but this
                can be managed with proper skincare and occasional touch-ups. Our
                technique is designed to maximize longevity while preserving
                delicate aesthetics.
              </div>
            </details>

            <details className="group bg-[#1a1512] border border-[#2a2522] rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer p-5 md:p-6 text-white font-semibold font-sans list-none">
                Can fine line tattoos be covered up later?
                <svg className="w-5 h-5 text-[#c9a84c] flex-shrink-0 ml-3 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 md:px-6 pb-5 md:pb-6 text-[#b0a9a3] leading-relaxed font-sans">
                Yes, fine line tattoos are generally easier to cover up than bold,
                dark tattoos because there's less ink density. If you ever decide
                to transform your tattoo, our artists can design a cover-up that
                works with and disguises the existing piece. However, we encourage
                choosing a design you'll love long-term — or working with our
                artists to create something truly meaningful.
              </div>
            </details>

            <details className="group bg-[#1a1512] border border-[#2a2522] rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer p-5 md:p-6 text-white font-semibold font-sans list-none">
                What's the minimum size for fine line tattoos?
                <svg className="w-5 h-5 text-[#c9a84c] flex-shrink-0 ml-3 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 md:px-6 pb-5 md:pb-6 text-[#b0a9a3] leading-relaxed font-sans">
                There's no absolute minimum, but we recommend designs at least
                3-5 cm in size for the best aesthetic and longevity. Extremely
                tiny tattoos can become unrecognizable as they age. During your
                consultation, our artists will provide honest guidance on optimal
                sizing based on your chosen design complexity and the level of
                detail required.
              </div>
            </details>

            <details className="group bg-[#1a1512] border border-[#2a2522] rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer p-5 md:p-6 text-white font-semibold font-sans list-none">
                How much does a fine line tattoo cost in Bali?
                <svg className="w-5 h-5 text-[#c9a84c] flex-shrink-0 ml-3 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 md:px-6 pb-5 md:pb-6 text-[#b0a9a3] leading-relaxed font-sans">
                Fine line tattoos at Golden Yellow Tattoo start from IDR 1,200,000
                for small, simple designs. Medium complexity pieces range from
                IDR 3,000,000–6,000,000, and larger custom projects are quoted on
                a case-by-case basis. You'll receive a transparent, detailed quote
                during your consultation — no surprises, no hidden costs.
              </div>
            </details>

            <details className="group bg-[#1a1512] border border-[#2a2522] rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer p-5 md:p-6 text-white font-semibold font-sans list-none">
                Can I see the design before my appointment?
                <svg className="w-5 h-5 text-[#c9a84c] flex-shrink-0 ml-3 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 md:px-6 pb-5 md:pb-6 text-[#b0a9a3] leading-relaxed font-sans">
                Absolutely. For fine line tattoos especially, we believe in full
                transparency. Your artist will present the custom design prior to
                your session, and you'll have the opportunity to review, provide
                feedback, and request adjustments. We don't start until you're
                completely happy with the design.
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#f4efed] to-white">
        <div className="container mx-auto px-4 lg:px-12 max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0f0b0a] mb-6 font-sans">
            Ready to Create Something Delicate and Meaningful?
          </h2>
          <p className="text-[#6a6561] leading-relaxed mb-10 max-w-xl mx-auto font-sans">
            Fine line tattooing is an art of intention. Let Golden Yellow Tattoo's
            skilled artists translate your vision into a beautifully precise,
            lasting piece of body art. Schedule your consultation now.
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