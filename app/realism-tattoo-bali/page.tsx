import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Realism Tattoo Bali — Photorealistic & Micro-Realism Tattoos | Golden Yellow Tattoo",
  description:
    "World-class realism and micro-realism tattoo artists in Bali. Golden Yellow Tattoo creates stunning photorealistic portraits, nature scenes, and hyper-detailed custom tattoos. Book a consultation.",
  keywords: [
    "realism tattoo bali",
    "micro realism tattoo bali",
    "photorealistic tattoo bali",
    "portrait tattoo bali",
    "realistic tattoo artist bali",
    "golden yellow tattoo",
    "3d tattoo bali",
    "hyper realistic tattoo bali",
    "realism tattoo artist",
    "best realism tattoo bali",
  ],
  openGraph: {
    title: "Realism Tattoo Bali — Photorealistic Tattoos by Golden Yellow Tattoo",
    description:
      "Stunning photorealistic and micro-realism tattoos in Bali. Expert artists specializing in portraits and realistic custom designs.",
    url: "https://goldenyellowtattoo.com/realism-tattoo-bali",
    type: "website",
    images: ["/3tatoexample.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Realism Tattoo Bali — Golden Yellow Tattoo",
    description: "Stunning photorealistic tattoos in Bali. Book your session now.",
    images: ["/3tatoexample.webp"],
  },
};

export default function RealismTattooBaliPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative w-full min-h-[70vh] max-h-[800px] flex items-center justify-center overflow-hidden bg-[#0f0b0a]">
        <div className="absolute inset-0">
          <Image
            src="/3tatoexample.webp"
            alt="Realism tattoo Bali by Golden Yellow Tattoo"
            fill
            className="object-cover opacity-45"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f0b0a]/85 via-[#0f0b0a]/70 to-[#1a1512]/80" />
        </div>

        <div className="relative z-10 container mx-auto px-4 lg:px-14 text-center py-16 md:py-20">
          <span className="inline-block text-[#c9a84c] tracking-[0.25em] uppercase text-xs md:text-sm font-medium mb-4 md:mb-6 font-sans">
            Life-Like Art in Bali
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black text-white uppercase tracking-tighter leading-[0.9] font-sans">
            Realism
            <br />
            Tattoo Bali
          </h1>
          <p className="max-w-2xl mx-auto text-sm md:text-base text-[#d5cfc9] leading-relaxed mt-6 md:mt-8 font-light font-sans">
            Transform your skin into a canvas of breathtaking realism. Our
            specialized artists bring photographs to life with shading
            techniques that capture every shadow, highlight, and subtle detail.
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
              View Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* What is Realism Tattoo */}
      <section className="py-16 md:py-24 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12 max-w-4xl">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-[#c9a84c] tracking-[0.2em] uppercase text-xs font-medium">
              The Art of Reality
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0f0b0a] mt-3 font-sans">
              What Is Realism Tattooing?
            </h2>
          </div>
          <div className="space-y-8 text-[#3a3532] leading-relaxed font-sans">
            <p>
              Realism tattooing is the art of replicating reality on skin — creating
              images so detailed and lifelike that they appear three-dimensional.
              Unlike traditional or illustrative styles that stylize their subjects,
              realism aims to capture the subject exactly as it appears in life
              or in a photograph, with precise attention to lighting, texture,
              depth, and proportion.
            </p>
            <p>
              At Golden Yellow Tattoo, our realism artists have dedicated their
              careers to mastering this demanding craft. Realism requires an
              intimate understanding of light and shadow, exceptional control over
              needle depth and speed, and the patience to spend many hours building
              up layer upon layer of subtle tonal variation. The result is a
              tattoo that doesn't just represent your subject — it recreates it
              with jaw-dropping accuracy.
            </p>
            <p>
              Realism encompasses several sub-styles. Portrait realism focuses on
              capturing human faces with emotional depth. Wildlife realism brings
              animals to life with extraordinary texture — you can almost feel the
              fur or feathers. Micro-realism shrinks highly detailed scenes into
              small spaces, requiring extreme precision. Whatever subject you
              choose, our artists have the technical ability to render it faithfully.
            </p>
            <p>
              One of the most rewarding aspects of realism tattooing is the
              emotional impact it carries. A photorealistic portrait of a loved
              one, a departed pet, or a meaningful moment becomes more than art —
              it becomes a permanent, living memory. Our artists approach every
              realism piece with the reverence and dedication these subjects deserve.
            </p>
          </div>
        </div>
      </section>

      {/* Realism Sub-Styles */}
      <section className="py-16 md:py-24 bg-[#0f0b0a]">
        <div className="container mx-auto px-4 lg:px-12 max-w-5xl">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-[#c9a84c] tracking-[0.2em] uppercase text-xs font-medium">
              Endless Possibilities
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mt-3 font-sans">
              Realism Styles We Create
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#1a1512] border border-[#2a2522] rounded-xl p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-[#c9a84c]/10 mx-auto mb-4 flex items-center justify-center text-2xl">👤</div>
              <h3 className="text-lg font-bold text-white mb-2 font-sans">Portrait Realism</h3>
              <p className="text-sm text-[#b0a9a3] leading-relaxed font-sans">
                Capturing the soul in every shade — lifelike family portraits,
                celebrity tributes, and meaningful faces.
              </p>
            </div>
            <div className="bg-[#1a1512] border border-[#2a2522] rounded-xl p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-[#c9a84c]/10 mx-auto mb-4 flex items-center justify-center text-2xl">🦁</div>
              <h3 className="text-lg font-bold text-white mb-2 font-sans">Wildlife Realism</h3>
              <p className="text-sm text-[#b0a9a3] leading-relaxed font-sans">
                Lions, wolves, eagles, and more — animals rendered with stunning
                detail, texture, and a sense of life.
              </p>
            </div>
            <div className="bg-[#1a1512] border border-[#2a2522] rounded-xl p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-[#c9a84c]/10 mx-auto mb-4 flex items-center justify-center text-2xl">🔬</div>
              <h3 className="text-lg font-bold text-white mb-2 font-sans">Micro-Realism</h3>
              <p className="text-sm text-[#b0a9a3] leading-relaxed font-sans">
                Highly detailed scenes compressed into small spaces — a
                testament to extreme precision and control.
              </p>
            </div>
            <div className="bg-[#1a1512] border border-[#2a2522] rounded-xl p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-[#c9a84c]/10 mx-auto mb-4 flex items-center justify-center text-2xl">🌹</div>
              <h3 className="text-lg font-bold text-white mb-2 font-sans">Floral Realism</h3>
              <p className="text-sm text-[#b0a9a3] leading-relaxed font-sans">
                Roses, peonies, and orchids that look fresh-picked — every petal
                shaded to perfection.
              </p>
            </div>
            <div className="bg-[#1a1512] border border-[#2a2522] rounded-xl p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-[#c9a84c]/10 mx-auto mb-4 flex items-center justify-center text-2xl">🎬</div>
              <h3 className="text-lg font-bold text-white mb-2 font-sans">Pop Culture Realism</h3>
              <p className="text-sm text-[#b0a9a3] leading-relaxed font-sans">
                Movie scenes, iconic characters, and cultural moments rendered
                with cinematic photo-quality.
              </p>
            </div>
            <div className="bg-[#1a1512] border border-[#2a2522] rounded-xl p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-[#c9a84c]/10 mx-auto mb-4 flex items-center justify-center text-2xl">🖤</div>
              <h3 className="text-lg font-bold text-white mb-2 font-sans">Black & Grey Realism</h3>
              <p className="text-sm text-[#b0a9a3] leading-relaxed font-sans">
                The classic realism approach — using only black ink to create
                depth, dimension, and dramatic contrast.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Process of Realism */}
      <section className="py-16 md:py-24 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12 max-w-4xl">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-[#c9a84c] tracking-[0.2em] uppercase text-xs font-medium">
              Behind the Art
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0f0b0a] mt-3 font-sans">
              The Journey of a Realism Tattoo
            </h2>
          </div>
          <div className="space-y-8 text-[#3a3532] leading-relaxed font-sans">
            <p>
              Creating a realism tattoo is a collaborative journey that begins long
              before the needle touches skin. It starts with your vision — a
              photograph, a memory, an idea. During your consultation at Golden
              Yellow Tattoo, we discuss the subject matter in depth: the lighting
              conditions, the emotional tone you want to convey, and the placement
              on your body. Good reference material is essential for realism, and
              we'll guide you on what makes a strong reference image.
            </p>
            <p>
              The design phase involves translating a 2D photograph into a tattoo
              that works on the 3D contours of your body. Our artists consider how
              the tattoo will flow with your anatomy, how the skin's natural texture
              will affect the final appearance, and what size is optimal for the
              level of detail required. Realism tattoos generally need to be larger
              than other styles — detail shrinks over time, and larger pieces
              preserve clarity for longer.
            </p>
            <p>
              During the session, realism tattooing is methodical and layered.
              The artist typically works from dark to light, establishing shadows
              first before building mid-tones and highlights. Multiple sessions may
              be required for larger pieces, with each session adding depth and
              refinement. The process requires patience from both artist and client,
              but the result — a hyper-realistic image permanently etched into skin —
              is worth every minute.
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
              Realism Tattoo FAQ
            </h2>
          </div>

          <div className="space-y-4">
            <details className="group bg-[#1a1512] border border-[#2a2522] rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer p-5 md:p-6 text-white font-semibold font-sans list-none">
                How long does a realism tattoo take?
                <svg className="w-5 h-5 text-[#c9a84c] flex-shrink-0 ml-3 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 md:px-6 pb-5 md:pb-6 text-[#b0a9a3] leading-relaxed font-sans">
                Realism tattoos require more time than most styles due to the
                layering and blending involved. A small micro-realism piece might
                take 3–5 hours. A medium portrait typically requires 5–8 hours,
                potentially split across multiple sessions. Large-scale realism
                pieces (full forearm, calf, etc.) can span 10–20+ hours over
                several sessions. We'll provide an accurate time estimate during
                your consultation.
              </div>
            </details>

            <details className="group bg-[#1a1512] border border-[#2a2522] rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer p-5 md:p-6 text-white font-semibold font-sans list-none">
                What reference photo quality do I need?
                <svg className="w-5 h-5 text-[#c9a84c] flex-shrink-0 ml-3 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 md:px-6 pb-5 md:pb-6 text-[#b0a9a3] leading-relaxed font-sans">
                High-resolution, well-lit photos are essential. The photo should
                be sharp, show clear facial features, and have good contrast with
                visible shadows and highlights. Avoid blurry, overly filtered, or
                heavily compressed images. If you're unsure about your reference,
                bring multiple photos to the consultation — we'll help you choose
                the best one.
              </div>
            </details>

            <details className="group bg-[#1a1512] border border-[#2a2522] rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer p-5 md:p-6 text-white font-semibold font-sans list-none">
                Do realism tattoos age well?
                <svg className="w-5 h-5 text-[#c9a84c] flex-shrink-0 ml-3 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 md:px-6 pb-5 md:pb-6 text-[#b0a9a3] leading-relaxed font-sans">
                Yes, high-quality realism tattoos can age beautifully — but they
                do require proper care. Over decades, subtle details may soften and
                blacks may lighten, which is normal for any tattoo. To maximize
                longevity, choose a size large enough for the detail level,
                protect your tattoo from sun exposure with SPF 50+, moisturize
                regularly, and consider touch-ups every 5–10 years if needed.
              </div>
            </details>

            <details className="group bg-[#1a1512] border border-[#2a2522] rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer p-5 md:p-6 text-white font-semibold font-sans list-none">
                How much does a realism tattoo cost in Bali?
                <svg className="w-5 h-5 text-[#c9a84c] flex-shrink-0 ml-3 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 md:px-6 pb-5 md:pb-6 text-[#b0a9a3] leading-relaxed font-sans">
                Realism tattoos at Golden Yellow Tattoo start from IDR 4,000,000
                for small micro-realism pieces. Medium portraits range from
                IDR 8,000,000–15,000,000. Large-scale realism projects are quoted
                individually. Compared to Western countries where equivalent work
                costs 3–5× more, Bali offers exceptional value for premium realism.
              </div>
            </details>

            <details className="group bg-[#1a1512] border border-[#2a2522] rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer p-5 md:p-6 text-white font-semibold font-sans list-none">
                Can you do color realism tattoos?
                <svg className="w-5 h-5 text-[#c9a84c] flex-shrink-0 ml-3 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 md:px-6 pb-5 md:pb-6 text-[#b0a9a3] leading-relaxed font-sans">
                Yes. While black and grey realism is the most popular and classic
                approach, our artists are equally skilled in color realism. Color
                realism demands a deep understanding of color theory, skin tone
                interaction, and how pigments heal over time. Whether you want a
                vibrant wildlife piece or a subtle color portrait, we can
                accommodate your vision.
              </div>
            </details>

            <details className="group bg-[#1a1512] border border-[#2a2522] rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer p-5 md:p-6 text-white font-semibold font-sans list-none">
                Is realism more painful than other styles?
                <svg className="w-5 h-5 text-[#c9a84c] flex-shrink-0 ml-3 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 md:px-6 pb-5 md:pb-6 text-[#b0a9a3] leading-relaxed font-sans">
                Realism tattooing involves extensive shading and blending which
                can be more irritating to the skin than simple line work, especially
                during longer sessions. However, our artists use techniques that
                minimize unnecessary trauma, and we pace sessions to ensure your
                comfort. Pain levels depend more on placement than on style.
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#f4efed] to-white">
        <div className="container mx-auto px-4 lg:px-12 max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0f0b0a] mb-6 font-sans">
            Bring Your Memory to Life
          </h2>
          <p className="text-[#6a6561] leading-relaxed mb-10 max-w-xl mx-auto font-sans">
            A realism tattoo is more than art — it's a permanent tribute to
            someone or something you hold dear. Let Golden Yellow Tattoo create
            a masterpiece worthy of that meaning. Book your consultation today.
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