import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tattoo Seminyak — Premium Tattoo Studio in Seminyak Bali | Golden Yellow Tattoo",
  description:
    "Visit Golden Yellow Tattoo in Seminyak, Bali's most sophisticated neighborhood. Custom tattoos, fine line, realism, and more by expert artists in a luxury studio setting. Book now.",
  keywords: [
    "tattoo seminyak",
    "tattoo studio seminyak",
    "best tattoo seminyak",
    "seminyak tattoo",
    "tattoo artist seminyak",
    "golden yellow tattoo seminyak",
    "tattoo near seminyak",
    "custom tattoo seminyak",
    "bali tattoo seminyak",
  ],
  openGraph: {
    title: "Tattoo Seminyak — Premium Tattoo Studio in Seminyak Bali",
    description: "Premium custom tattoos in Seminyak, Bali. Expert artists in a luxury studio setting.",
    url: "https://goldenyellowtattoo.com/tattoo-seminyak",
    type: "website",
    images: ["/4tatoexample.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tattoo Seminyak — Golden Yellow Tattoo",
    description: "Premium custom tattoos in Seminyak, Bali. Book your session now.",
    images: ["/4tatoexample.webp"],
  },
};

export default function TattooSeminyakPage() {
  return (
    <>
      <section className="relative w-full min-h-[70vh] max-h-[800px] flex items-center justify-center overflow-hidden bg-[#0f0b0a]">
        <div className="absolute inset-0">
          <Image src="/4tatoexample.webp" alt="Tattoo Seminyak Bali at Golden Yellow Tattoo" fill className="object-cover opacity-45" priority sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f0b0a]/85 via-[#0f0b0a]/70 to-[#1a1512]/80" />
        </div>
        <div className="relative z-10 container mx-auto px-4 lg:px-14 text-center py-16 md:py-20">
          <span className="inline-block text-[#c9a84c] tracking-[0.25em] uppercase text-xs md:text-sm font-medium mb-4 md:mb-6 font-sans">Sophisticated Ink in Bali</span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black text-white uppercase tracking-tighter leading-[0.9] font-sans">Tattoo<br/>Seminyak</h1>
          <p className="max-w-2xl mx-auto text-sm md:text-base text-[#d5cfc9] leading-relaxed mt-6 md:mt-8 font-light font-sans">
            Seminyak is Bali's epicenter of style and sophistication — and Golden Yellow Tattoo brings that same ethos to body art. World-class tattooing in a premium studio environment.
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
            <span className="text-[#c9a84c] tracking-[0.2em] uppercase text-xs font-medium">Bali's Style Capital</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0f0b0a] mt-3 font-sans">Why Get Tattooed in Seminyak?</h2>
          </div>
          <div className="space-y-8 text-[#3a3532] leading-relaxed font-sans">
            <p>
              Seminyak needs little introduction — it's Bali's most cosmopolitan enclave, known for its world-class dining, designer boutiques, luxury spas, and vibrant beach club scene. Visitors and residents alike are drawn to Seminyak's perfect blend of Balinese charm and international sophistication. It's a neighborhood where quality is expected, and mediocrity has no place.
            </p>
            <p>
              Golden Yellow Tattoo chose Seminyak as its home for precisely these reasons. Our studio reflects the neighborhood's character: refined, polished, and uncompromising. Every aspect of our space — from the private tattooing suites to the curated art on the walls — is designed to deliver a premium experience that matches the Seminyak standard.
            </p>
            <p>
              Getting tattooed in Seminyak also means your session fits seamlessly into a luxury Bali holiday. Before your appointment, enjoy brunch at one of the area's acclaimed cafes. Afterward, relax at a nearby day spa or catch sunset cocktails at a beach club — all within minutes of our studio. Your tattoo experience becomes a highlight of a larger, unforgettable Bali itinerary.
            </p>
            <p>
              Beyond lifestyle, Seminyak's central location makes it accessible. It's roughly 30 minutes from Ngurah Rai International Airport, and well-connected to Canggu, Kuta, and Legian. Whether you're staying in Seminyak itself or day-tripping from another part of Bali, reaching our studio is straightforward and convenient.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#0f0b0a]">
        <div className="container mx-auto px-4 lg:px-12 max-w-4xl">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-[#c9a84c] tracking-[0.2em] uppercase text-xs font-medium">What We Offer</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mt-3 font-sans">Tattoo Styles at Our Seminyak Studio</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Link href="/fine-line-tattoo-bali" className="group bg-[#1a1512] border border-[#2a2522] rounded-2xl p-6 hover:border-[#c9a84c]/40 transition-colors">
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#c9a84c] transition-colors font-sans">Fine Line & Micro-Realism</h3>
              <p className="text-sm text-[#b0a9a3] leading-relaxed font-sans">Delicate, precise, and elegant — the signature style for discerning Seminyak clientele who value refinement.</p>
            </Link>
            <Link href="/realism-tattoo-bali" className="group bg-[#1a1512] border border-[#2a2522] rounded-2xl p-6 hover:border-[#c9a84c]/40 transition-colors">
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#c9a84c] transition-colors font-sans">Realism & Portraits</h3>
              <p className="text-sm text-[#b0a9a3] leading-relaxed font-sans">Photorealistic masterpieces that capture life's most meaningful moments with breathtaking accuracy.</p>
            </Link>
            <div className="bg-[#1a1512] border border-[#2a2522] rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-2 font-sans">Traditional & Neo-Traditional</h3>
              <p className="text-sm text-[#b0a9a3] leading-relaxed font-sans">Bold, timeless designs with deep roots in tattoo history — updated with modern color palettes and techniques.</p>
            </div>
            <div className="bg-[#1a1512] border border-[#2a2522] rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-2 font-sans">Custom & Bespoke</h3>
              <p className="text-sm text-[#b0a9a3] leading-relaxed font-sans">Collaborative design process creating one-of-a-kind tattoos that tell your unique story.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12 max-w-4xl">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-[#c9a84c] tracking-[0.2em] uppercase text-xs font-medium">Plan Your Visit</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0f0b0a] mt-3 font-sans">What to Do Around Seminyak</h2>
          </div>
          <div className="space-y-8 text-[#3a3532] leading-relaxed font-sans">
            <p>Seminyak offers an extraordinary array of experiences within a compact area. Many of our clients build their tattoo session into a perfect day in Seminyak:</p>
            <ul className="list-disc pl-6 space-y-3">
              <li><strong>Morning coffee</strong> at one of Seminyak's specialty cafes before your appointment.</li>
              <li><strong>Beach time</strong> — but before your tattoo! Plan beach days before the session, not after.</li>
              <li><strong>Shopping</strong> at Seminyak's boutiques and designer stores along Jalan Kayu Aya.</li>
              <li><strong>Post-tattoo relaxation</strong> at a luxury spa with treatments that won't irritate fresh ink.</li>
              <li><strong>Sunset dining</strong> at one of the area's acclaimed restaurants.</li>
            </ul>
            <p>Our team is happy to provide personalized recommendations based on your interests and your tattoo's aftercare needs. We know Seminyak inside and out — consider us your local guides as well as your tattoo artists.</p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#0f0b0a]">
        <div className="container mx-auto px-4 lg:px-12 max-w-3xl">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-[#c9a84c] tracking-[0.2em] uppercase text-xs font-medium">Common Questions</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mt-3 font-sans">Seminyak Tattoo FAQ</h2>
          </div>
          <div className="space-y-4">
            {[
              { q: "How do I get to Golden Yellow Tattoo in Seminyak?", a: "Our studio is centrally located in Seminyak, easily reachable by taxi, ride-hailing app, or scooter. We're approximately 30 minutes from the airport and 15-20 minutes from Canggu. Exact address and directions are provided upon booking confirmation." },
              { q: "Is there parking available?", a: "Yes, we have dedicated scooter parking and there's ample car parking nearby. If you're using a ride-hailing service, simply drop off directly at our entrance." },
              { q: "Can I walk in without an appointment?", a: "We strongly recommend booking in advance, as our Seminyak studio is frequently fully booked. Walk-ins are occasionally accommodated depending on artist availability, but advance booking guarantees your preferred artist and time slot." },
              { q: "How far in advance should I book?", a: "For our Seminyak studio, we recommend booking at least 1-2 weeks ahead for standard sessions and 2-4 weeks for larger custom projects. During peak seasons (June-September, December-January), earlier booking is advised." },
              { q: "Do you speak English?", a: "Yes. All our artists and staff are fluent in English, and several team members speak additional languages including Indonesian, Japanese, and some European languages. Communication will be clear and comfortable throughout your experience." },
              { q: "What are your studio hours?", a: "We're open daily from 10:00 AM to 8:00 PM. Sessions can begin as early as 10:00 AM, with last appointments starting at 4:00 PM to ensure adequate time. Contact us for specific scheduling inquiries." },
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
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0f0b0a] mb-6 font-sans">Experience Seminyak's Finest Tattoo Studio</h2>
          <p className="text-[#6a6561] leading-relaxed mb-10 max-w-xl mx-auto font-sans">In Bali's most stylish neighborhood, Golden Yellow Tattoo sets the standard for premium tattoo artistry. Book your session and discover why clients travel from across the globe for our Seminyak studio.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/booking" className="inline-flex items-center gap-2 bg-[#c9a84c] hover:bg-[#d4b45a] text-[#0f0b0a] font-semibold px-8 py-3.5 rounded text-sm uppercase tracking-wider transition-colors">Book Your Session</Link>
            <Link href="/" className="inline-flex items-center gap-2 text-[#0f0b0a] hover:text-[#c9a84c] font-medium text-sm transition-colors font-sans">← Back to Homepage</Link>
          </div>
        </div>
      </section>
    </>
  );
}