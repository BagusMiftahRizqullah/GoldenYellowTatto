import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tattoo Canggu | Artists Serving Canggu - Golden Yellow",
  description:
    "Visit our Seminyak studio for custom tattoos by artists serving Canggu, including fine line, realism, blackwork, Japanese, and minimalist styles.",
  alternates: { canonical: "/tattoo-canggu" },
  keywords: [
    "tattoo canggu",
    "tattoo studio canggu",
    "best tattoo canggu",
    "canggu tattoo",
    "tattoo artist canggu",
    "golden yellow tattoo canggu",
    "tattoo near canggu",
    "custom tattoo canggu",
    "bali tattoo canggu",
    "canggu bali tattoo",
  ],
  openGraph: {
    title: "Tattoo Canggu — Creative Tattoo Studio in Canggu Bali",
    description: "Custom tattoo art in Canggu, Bali. Expert artists serving Bali's trendiest coastal community.",
    url: "https://goldenyellowtattoo.com/tattoo-canggu",
    type: "website",
    images: ["/5tatoexample.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tattoo Canggu — Golden Yellow Tattoo",
    description: "Custom tattoo art in Canggu, Bali. Book your session now.",
    images: ["/5tatoexample.webp"],
  },
};

export default function TattooCangguPage() {
  return (
    <>
      <section className="relative w-full min-h-[70vh] max-h-[800px] flex items-center justify-center overflow-hidden bg-[#0f0b0a]">
        <div className="absolute inset-0">
          <Image src="/5tatoexample.webp" alt="Tattoo Canggu Bali at Golden Yellow Tattoo" fill className="object-cover opacity-45" priority sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f0b0a]/85 via-[#0f0b0a]/70 to-[#1a1512]/80" />
        </div>
        <div className="relative z-10 container mx-auto px-4 lg:px-14 text-center py-16 md:py-20">
          <span className="inline-block text-[#c9a84c] tracking-[0.25em] uppercase text-xs md:text-sm font-medium mb-4 md:mb-6 font-sans">Creative Ink in Bali's Coolest Village</span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black text-white uppercase tracking-tighter leading-[0.9] font-sans">Tattoo Artists<br/>Serving Canggu</h1>
          <p className="max-w-2xl mx-auto text-sm md:text-base text-[#d5cfc9] leading-relaxed mt-6 md:mt-8 font-light font-sans">
            Canggu is Bali's creative heartbeat — and Golden Yellow Tattoo is proud to serve this vibrant community. Custom tattoos that capture the spirit of Bali's most dynamic coastal village.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 md:mt-10">
            <Link href="/booking" className="inline-flex items-center gap-2 bg-[#c9a84c] hover:bg-[#d4b45a] text-[#0f0b0a] font-semibold px-8 py-3.5 rounded text-sm uppercase tracking-wider transition-colors">Book Your Session</Link>
            <Link href="/portfolio" className="inline-flex items-center gap-2 border border-[#c9a84c]/40 hover:border-[#c9a84c] text-[#c9a84c] px-8 py-3.5 rounded text-sm uppercase tracking-wider transition-colors">View Portfolio</Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12 max-w-4xl">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-[#c9a84c] tracking-[0.2em] uppercase text-xs font-medium">Bali's Creative Hub</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0f0b0a] mt-3 font-sans">Why Canggu Is Bali's Tattoo Hotspot</h2>
          </div>
          <div className="space-y-8 text-[#3a3532] leading-relaxed font-sans">
            <p>
              Canggu has transformed from a sleepy coastal village into Bali's most
              exciting neighborhood. It's where surfers, digital nomads, yogis,
              artists, and entrepreneurs converge — creating a uniquely creative
              and open-minded community. This energy has made Canggu one of the
              most tattoo-friendly destinations in the world, where body art is
              celebrated as a form of personal expression and artistic exploration.
            </p>
            <p>
              Golden Yellow Tattoo is the premier tattoo destination for the Canggu
              community. We understand Canggu's aesthetic — a blend of laid-back
              coastal vibes and sophisticated creativity. Our designs reflect this:
              from surfer-inspired blackwork to sunset-hued botanical fine line
              pieces, from geometric mandalas to micro-realism that captures the
              essence of Bali's natural beauty.
            </p>
            <p>
              Canggu's lifestyle is inherently compatible with the tattoo experience.
              The abundance of healthy cafes means proper pre-session nutrition is
              easy. Co-working spaces and villas offer comfortable environments
              for remote work while your tattoo heals. Yoga studios provide gentle
              movement during recovery. And the beach — while off-limits for
              swimming with fresh ink — provides stunning sunset views that make
              the healing period feel like a vacation.
            </p>
            <p>
              The Canggu crowd tends to value authenticity, creativity, and quality
              craftsmanship — values that align perfectly with Golden Yellow Tattoo's
              philosophy. Every tattoo we create for our Canggu clients is a
              collaboration between artist and individual, resulting in work that
              is meaningful, original, and executed to the highest standard.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#0f0b0a]">
        <div className="container mx-auto px-4 lg:px-12 max-w-4xl">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-[#c9a84c] tracking-[0.2em] uppercase text-xs font-medium">What We Create</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mt-3 font-sans">Popular Tattoo Styles in Canggu</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Link href="/fine-line-tattoo-bali" className="group bg-[#1a1512] border border-[#2a2522] rounded-2xl p-6 hover:border-[#c9a84c]/40 transition-colors">
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#c9a84c] transition-colors font-sans">Fine Line & Botanical</h3>
              <p className="text-sm text-[#b0a9a3] leading-relaxed font-sans">Subtle, elegant designs inspired by Bali's lush tropical landscape — palm fronds, monstera leaves, and native florals.</p>
            </Link>
            <Link href="/realism-tattoo-bali" className="group bg-[#1a1512] border border-[#2a2522] rounded-2xl p-6 hover:border-[#c9a84c]/40 transition-colors">
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#c9a84c] transition-colors font-sans">Micro-Realism</h3>
              <p className="text-sm text-[#b0a9a3] leading-relaxed font-sans">Tiny, hyper-detailed tattoos that capture meaningful moments in minimal space — a Canggu favorite.</p>
            </Link>
            <div className="bg-[#1a1512] border border-[#2a2522] rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-2 font-sans">Geometric & Dot Work</h3>
              <p className="text-sm text-[#b0a9a3] leading-relaxed font-sans">Sacred geometry, mandalas, and precise dot shading — popular among Canggu's spiritually-minded community.</p>
            </div>
            <div className="bg-[#1a1512] border border-[#2a2522] rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-2 font-sans">Blackwork & Illustrative</h3>
              <p className="text-sm text-[#b0a9a3] leading-relaxed font-sans">Bold, graphic pieces that make a statement — versatile, striking, and timeless.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12 max-w-4xl">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-[#c9a84c] tracking-[0.2em] uppercase text-xs font-medium">Live the Canggu Life</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0f0b0a] mt-3 font-sans">Canggu Must-Dos During Your Visit</h2>
          </div>
          <div className="space-y-8 text-[#3a3532] leading-relaxed font-sans">
            <p>Many clients combine their tattoo appointment with exploring Canggu's highlights. Here's what we recommend — keeping in mind aftercare needs:</p>
            <ul className="list-disc pl-6 space-y-3">
              <li><strong>Pre-tattoo surf</strong> at Batu Bolong or Berawa — get your ocean time before your session.</li>
              <li><strong>Healthy cafes</strong> like Crate, Shady Shack, or Peloton for the perfect pre-session meal.</li>
              <li><strong>Sunset at Echo Beach</strong> — no swimming needed, just stunning views and good vibes.</li>
              <li><strong>Rice field walks</strong> — gentle exercise that won't stress your healing tattoo.</li>
              <li><strong>Local markets</strong> like Love Anchor or Samadi for unique Balinese goods.</li>
            </ul>
            <p>We're deeply connected to the Canggu community and love helping clients craft the perfect Bali experience around their tattoo. Don't hesitate to ask for recommendations!</p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#0f0b0a]">
        <div className="container mx-auto px-4 lg:px-12 max-w-3xl">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-[#c9a84c] tracking-[0.2em] uppercase text-xs font-medium">Common Questions</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mt-3 font-sans">Canggu Tattoo FAQ</h2>
          </div>
          <div className="space-y-4">
            {[
              { q: "How far is Golden Yellow Tattoo from Canggu?", a: "Our studio is conveniently located within easy reach of all Canggu areas — Batu Bolong, Berawa, Pererenan, and Echo Beach are all within 15-20 minutes. We'll provide precise directions upon booking." },
              { q: "Can I surf after getting a tattoo?", a: "We recommend waiting at least 2 weeks before surfing. Ocean water contains bacteria that can infect a fresh tattoo, and the friction from your board and wax can damage healing skin. Plan your surf sessions before your tattoo appointment, not after." },
              { q: "What's the best time of day for a tattoo session?", a: "Morning sessions (starting at 10 AM) are popular in Canggu — you can enjoy a pre-session breakfast at a local cafe and finish with time to enjoy sunset views. For larger pieces, we can split sessions across multiple days." },
              { q: "Is Canggu tattoo-friendly?", a: "Extremely. Canggu has one of the highest concentrations of tattooed individuals in Bali. Body art is celebrated here, and you'll see everything from subtle fine line to full sleeves walking down Batu Bolong." },
              { q: "Do you work with digital nomads and long-term visitors?", a: "Absolutely. Many Canggu residents are here for weeks or months, which is ideal for multi-session projects. We can schedule sessions around your work calendar and provide consistent care throughout your Bali stay." },
              { q: "What style is most popular in Canggu?", a: "Fine line botanical tattoos are hugely popular, reflecting Canggu's love of nature and understated style. Micro-realism, geometric, and custom illustrative pieces are also in high demand. Whatever your style, we have an artist who specializes in it." },
            ].map((faq, i) => (
              <details key={i} className="group bg-[#1a1512] border border-[#2a2522] rounded-xl overflow-hidden">
                <summary className="flex items-center justify-between cursor-pointer p-5 md:p-6 text-white font-semibold font-sans list-none">
                  {faq.q}
                  <svg className="w-5 h-5 text-[#c9a84c] flex-shrink-0 ml-3 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-5 md:px-6 pb-5 md:pb-6 text-[#b0a9a3] leading-relaxed font-sans">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-b from-[#f4efed] to-white">
        <div className="container mx-auto px-4 lg:px-12 max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0f0b0a] mb-6 font-sans">Create Your Canggu Tattoo Story</h2>
          <p className="text-[#6a6561] leading-relaxed mb-10 max-w-xl mx-auto font-sans">In Bali's most creative village, your tattoo becomes part of a larger story — of art, expression, and unforgettable moments. Let Golden Yellow Tattoo create the piece you've been dreaming of.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/booking" className="inline-flex items-center gap-2 bg-[#c9a84c] hover:bg-[#d4b45a] text-[#0f0b0a] font-semibold px-8 py-3.5 rounded text-sm uppercase tracking-wider transition-colors">Book Your Session</Link>
            <Link href="/" className="inline-flex items-center gap-2 text-[#0f0b0a] hover:text-[#c9a84c] font-medium text-sm transition-colors font-sans">← Back to Homepage</Link>
          </div>
        </div>
      </section>
    </>
  );
}
