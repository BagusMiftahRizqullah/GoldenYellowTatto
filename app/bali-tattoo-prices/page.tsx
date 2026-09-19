"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import SocialMediaModal from "@/components/ui/SocialMediaModal";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/seo";
import { useUIStore } from "@/stores/uiStore";

// Estimated price data in AUD
const priceComparison = [
  { size: "Small (5–8 cm)", description: "Minimalist, fine line, small symbols", sydney: "AUD 400–700", bali: "AUD 120–250" },
  { size: "Medium (10–15 cm)", description: "Medium detail, lettering, floral", sydney: "AUD 800–1,500", bali: "AUD 250–500" },
  { size: "Large (15–25 cm)", description: "Realism, geometric, Japanese", sydney: "AUD 1,500–3,000", bali: "AUD 500–1,200" },
  { size: "Half Sleeve", description: "Upper/lower arm, cover-up", sydney: "AUD 2,500–5,000", bali: "AUD 800–2,000" },
  { size: "Full Sleeve", description: "Full arm, complex details", sydney: "AUD 5,000–10,000+", bali: "AUD 2,000–4,500" },
  { size: "Back Piece", description: "Full back, large-scale art", sydney: "AUD 6,000–15,000+", bali: "AUD 2,500–6,000" },
];

const whyCheaper = [
  {
    icon: "🏠",
    title: "Lower Operational Costs",
    desc: "Studio rent, utilities, and living costs in Bali are far more affordable compared to major Australian cities. A tattoo studio in Sydney can spend AUD 8,000–15,000 per month on rent alone — in Bali, that amount covers the entire operation of a premium studio for 3–4 months.",
  },
  {
    icon: "👨‍🎨",
    title: "World-Class Local Talent",
    desc: "Bali is a melting pot of tattoo artists from around the world. Many artists here have showcased at international conventions, won awards, and hold portfolios that rival those of artists in Melbourne or Brisbane. You're paying for skill, not their cost of living.",
  },
  {
    icon: "🌏",
    title: "Global Tattoo Destination",
    desc: "Bali has been a global tattoo destination for over a decade. High client volume — especially from Australia, Europe, and America — allows studios to set competitive pricing without sacrificing quality. Economies of scale work in your favor.",
  },
  {
    icon: "💱",
    title: "Favorable Exchange Rate",
    desc: "With AUD 1 equal to approximately Rp 10,000–11,000, your purchasing power in Bali is immense. The money you'd spend on one small tattoo in Sydney can get you a large, premium-quality tattoo in Bali — plus flights and accommodation.",
  },
];

const faqs = [
  {
    q: "How much does a tattoo cost in Bali?",
    a: "At Golden Yellow Tattoo, a small tattoo (5–8 cm) typically costs AUD 120–250, a medium piece (10–15 cm) AUD 250–500, and a large piece (15–25 cm) AUD 500–1,200. A half sleeve runs AUD 800–2,000, a full sleeve AUD 2,000–4,500, and a back piece AUD 2,500–6,000. The final price depends on size, detail, placement, and the number of sessions, and we confirm it after a free consultation.",
  },
  {
    q: "Are tattoos cheap in Bali?",
    a: "Compared with Australia, yes — typically 50–70% less for the same quality of work, because studio and living costs in Bali are much lower. Cheap should never mean unsafe, though: always check the studio's portfolio, hygiene standards, and single-use needles before you book.",
  },
  {
    q: "Is the tattoo quality in Bali on par with Australia?",
    a: "Yes — at premium studios like Golden Yellow Tattoo, the quality matches the best studios in Sydney or Melbourne. We use high-quality imported inks (Eternal, Intenze, Dynamic), modern tattoo machines (rotary and coil), and internationally standardized sterilization procedures. The difference? You pay far less for the same outstanding results.",
  },
  {
    q: "Why are tattoos so expensive in Australia?",
    a: "The cost of living and operating in Australia is among the highest in the world. Commercial studio rent, insurance, minimum wages, taxes, and utility costs all contribute to high hourly rates — typically AUD 150–250/hour. In Bali, with lower operational costs, artists can focus on their craft without burdening clients.",
  },
  {
    q: "How long does a tattoo session usually last?",
    a: "It depends on size and complexity. Small to medium pieces typically take 1–3 hours. Large pieces can take 4–6 hours per session, sometimes requiring multiple sessions. We always prioritize your comfort — no need to rush.",
  },
  {
    q: "Are consultation and aftercare included in the price?",
    a: "Yes. Every booking at Golden Yellow Tattoo includes a consultation session to discuss design, size, and placement. You'll also receive a complete aftercare guide and care ointment. No hidden fees — the price we quote is the price you pay.",
  },
  {
    q: "How do I book from Australia?",
    a: "It's very easy. You can reach us via WhatsApp, email, or the booking form on this website. We'll help plan your tattoo session — including the best time recommendations, pre-session preparation, and even accommodation tips around Seminyak.",
  },
  {
    q: "Is it actually cheaper to fly to Bali just for a tattoo?",
    a: "For large tattoos (half sleeve and above), the answer is almost always yes. Example: A full sleeve in Sydney for AUD 7,000 vs in Bali for AUD 3,000. Round-trip flights Australia–Bali are around AUD 400–800, and 5–7 nights accommodation around AUD 300–600. You still save AUD 2,600–3,700 in total — and get a free Bali holiday.",
  },
];

const relatedLinks = [
  { href: "/tattoo-seminyak", label: "Tattoo Studio Seminyak" },
  { href: "/fine-line-tattoo-bali", label: "Fine Line Tattoo Bali" },
  { href: "/realism-tattoo-bali", label: "Realism Tattoo Bali" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/process", label: "Process & Aftercare" },
  { href: "/blogs/tattoo-prices-in-bali-what-to-expect-to-pay-in-2026", label: "Tattoo Prices in Bali 2026 Guide" },
];

const valuePoints = [
  {
    icon: "🎨",
    title: "Premium Quality, Rational Pricing",
    desc: "Imported inks, modern machines, sterile studio — the same standard as top Australian studios. The difference? You don't have to pay a premium for Sydney or Melbourne operational costs.",
  },
  {
    icon: "✈️",
    title: "Tattoo + Holiday = Win-Win",
    desc: "Combine your tattoo session with a Bali holiday. Many of our Australian clients schedule their tattoo at the start of their trip, then enjoy Bali's beaches, spas, and cuisine while healing.",
  },
  {
    icon: "🛡️",
    title: "Full Price Transparency",
    desc: "No hidden fees. The price we give you upfront is final — including custom design, consultation, and single-use equipment.",
  },
  {
    icon: "⭐",
    title: "Trusted by Hundreds of Australian Clients",
    desc: "The majority of our clients come from Australia. They return again and again because of consistent quality, transparent pricing, and an enjoyable experience. Reputation is everything to us.",
  },
];

export default function BaliTattooPricesPage() {
  const { openSocialMediaModal } = useUIStore();
  return (
    <>
      <Navbar />
      <JsonLd data={faqSchema(faqs)} />
      <main className="min-h-screen">
      {/* ========== HERO SECTION ========== */}
      <section className="relative w-full min-h-[80vh] flex items-center bg-[#0f0b0a] overflow-hidden">
        {/* Background texture */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1512] via-[#0f0b0a] to-[#0a0705]" />
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_30%_50%,#c4a35a_0%,transparent_50%),radial-gradient(circle_at_70%_20%,#c4a35a_0%,transparent_50%)]" />

        <div className="relative z-10 container mx-auto px-4 lg:px-14 py-16 md:py-24">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#c4a35a]/10 border border-[#c4a35a]/30 rounded-full px-4 py-1.5 mb-8">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c4a35a] animate-pulse" />
              <span className="text-[#c4a35a] text-[11px] font-semibold tracking-[0.15em] uppercase">
                Bali Tattoo Pricing Guide
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-[#ede8e1] leading-[1.05] mb-6">
              Bali Tattoo Prices,
              <br />
              <span className="text-[#c4a35a] italic">World-Class Ink</span>
            </h1>

            {/* Subheadline */}
            <p className="text-[#ede8e1]/60 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-4">
              Get tattoo quality on par with top Australian studios at{" "}
              <strong className="text-[#ede8e1]/80">50–70% savings</strong>. Why pay more for the same incredible results?
            </p>

            {/* Key stat */}
            <p className="text-[#c4a35a] text-sm tracking-wide mb-10">
              A tattoo costing <strong>AUD 2,000</strong> in Sydney may cost only{" "}
              <strong>AUD 700–900</strong> in Bali —{" "}
              <em>with the same quality.</em>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 bg-[#c4a35a] hover:bg-[#b89442] text-[#0f0b0a] text-[13px] font-extrabold uppercase tracking-[0.12em] py-3.5 px-8 transition-colors"
              >
                Get Your Quote
                <span className="text-base">→</span>
              </Link>
              <Link
                href="#price-table"
                className="inline-flex items-center gap-2 border border-[#ede8e1]/20 hover:border-[#ede8e1]/50 text-[#ede8e1] text-[13px] font-semibold uppercase tracking-[0.12em] py-3.5 px-8 transition-colors"
              >
                See Price Comparison
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-14 text-[#ede8e1]/40 text-[11px] tracking-widest uppercase">
              <span>✦ Premium Studio Seminyak</span>
              <span className="hidden sm:inline">|</span>
              <span>✦ International Sterilization Standards</span>
              <span className="hidden sm:inline">|</span>
              <span>✦ Premium Imported Inks</span>
            </div>
          </div>
        </div>
      </section>

      {/* ========== THE BIG NUMBER SECTION ========== */}
      <section className="py-16 md:py-24 bg-[#1a1512]">
        <div className="container mx-auto px-4 lg:px-14 max-w-4xl text-center">
          <p className="text-[#c4a35a] text-xs tracking-[0.2em] uppercase mb-4">The Bottom Line</p>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-light tracking-tight text-[#ede8e1] leading-tight mb-6">
            You Can Save{" "}
            <span className="text-[#c4a35a] italic">50–70%</span>
            <br />
            Compared to Getting Tattooed in Australia
          </h2>
          <p className="text-[#ede8e1]/60 text-base leading-relaxed max-w-2xl mx-auto">
            Not because the quality is lower. But because the cost of living in Bali allows talented artists to offer reasonable prices —{" "}
            <strong className="text-[#ede8e1]/80">without compromising</strong> on ink, technique, or sterilization.
          </p>
        </div>
      </section>

      {/* ========== PRICE COMPARISON TABLE ========== */}
      <section id="price-table" className="py-16 md:py-24 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-14">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-[#c4a35a] text-xs tracking-[0.2em] uppercase mb-3">
                Transparent Pricing
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-[#0f0b0a] leading-tight">
                Price Comparison: Australia vs Bali
              </h2>
              <p className="text-[#0f0b0a]/50 text-sm mt-4 max-w-xl mx-auto">
                Estimated prices in <strong>AUD</strong>. Actual prices depend on design complexity, detail, and session duration.
              </p>
            </div>

            {/* Table */}
            <div className="overflow-x-auto rounded-lg border border-[#d5cfc9]">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-[#0f0b0a] text-[#ede8e1]">
                    <th className="py-4 px-5 text-xs font-semibold tracking-widest uppercase">Size & Type</th>
                    <th className="py-4 px-5 text-xs font-semibold tracking-widest uppercase hidden sm:table-cell">Description</th>
                    <th className="py-4 px-5 text-xs font-semibold tracking-widest uppercase text-center">🇦🇺 Sydney/Melbourne</th>
                    <th className="py-4 px-5 text-xs font-semibold tracking-widest uppercase text-center bg-[#c4a35a]/20">
                      🌴 Bali
                    </th>
                    <th className="py-4 px-5 text-xs font-semibold tracking-widest uppercase text-center hidden md:table-cell">
                      You Save
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#d5cfc9]">
                  {priceComparison.map((row, i) => {
                    // Parse for savings calculation
                    const sydneyHigh = parseInt(row.sydney.match(/\d[\d,]*$/)?.[0]?.replace(",", "") || "0");
                    const baliHigh = parseInt(row.bali.match(/\d[\d,]*$/)?.[0]?.replace(",", "") || "0");
                    const savings = sydneyHigh && baliHigh ? Math.round((1 - baliHigh / sydneyHigh) * 100) : null;

                    return (
                      <tr
                        key={i}
                        className={`${
                          i % 2 === 0 ? "bg-white/60" : "bg-[#ede8e1]/60"
                        } hover:bg-[#c4a35a]/10 transition-colors`}
                      >
                        <td className="py-4 px-5 text-[#0f0b0a] font-semibold text-sm">
                          {row.size}
                        </td>
                        <td className="py-4 px-5 text-[#0f0b0a]/60 text-sm hidden sm:table-cell">
                          {row.description}
                        </td>
                        <td className="py-4 px-5 text-center text-[#0f0b0a]/70 text-sm font-mono">
                          {row.sydney}
                        </td>
                        <td className="py-4 px-5 text-center text-[#0f0b0a] text-sm font-bold font-mono bg-[#c4a35a]/10">
                          {row.bali}
                        </td>
                        <td className="py-4 px-5 text-center hidden md:table-cell">
                          {savings ? (
                            <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 text-xs font-bold px-2.5 py-1 rounded-full">
                              ↓ {savings}%
                            </span>
                          ) : (
                            <span className="text-[#0f0b0a]/30 text-xs">—</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Disclaimer */}
            <p className="text-[#0f0b0a]/40 text-xs mt-4 text-center">
              * Prices are estimates based on 2024–2025 market averages. Actual prices may vary depending on the artist and design complexity.
              Bali prices refer to premium studios such as Golden Yellow Tattoo.
            </p>
          </div>
        </div>
      </section>

      {/* ========== WHY CHEAPER ========== */}
      <section className="py-16 md:py-24 bg-[#0f0b0a]">
        <div className="container mx-auto px-4 lg:px-14">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-[#c4a35a] text-xs tracking-[0.2em] uppercase mb-3">
                Behind the Price Tag
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-[#ede8e1] leading-tight">
                Why Are Tattoos in Bali More Affordable?
              </h2>
              <p className="text-[#ede8e1]/50 text-sm mt-4 max-w-xl mx-auto">
                Lower prices don't mean lower quality. This is economics, not compromise.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {whyCheaper.map((item, i) => (
                <div
                  key={i}
                  className="bg-[#1a1512] border border-[#2a2522] rounded-lg p-6 hover:border-[#c4a35a]/30 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-2xl flex-shrink-0 mt-0.5">{item.icon}</span>
                    <div>
                      <h3 className="font-semibold text-[#ede8e1] text-base mb-2">
                        {item.title}
                      </h3>
                      <p className="text-[#ede8e1]/55 text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========== VALUE FOR MONEY ========== */}
      <section className="py-16 md:py-24 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-14">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-[#c4a35a] text-xs tracking-[0.2em] uppercase mb-3">
                More Than Just Savings
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-[#0f0b0a] leading-tight">
                Unmatched Value for Money
              </h2>
              <p className="text-[#0f0b0a]/50 text-sm mt-4 max-w-xl mx-auto">
                What you get far exceeds the price you pay.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {valuePoints.map((point, i) => (
                <div
                  key={i}
                  className="group bg-white rounded-lg p-6 border border-[#d5cfc9] hover:border-[#c4a35a]/40 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-3xl flex-shrink-0">{point.icon}</span>
                    <div>
                      <h3 className="font-semibold text-[#0f0b0a] text-base mb-2">
                        {point.title}
                      </h3>
                      <p className="text-[#0f0b0a]/55 text-sm leading-relaxed">
                        {point.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========== REAL EXAMPLE CALCULATION ========== */}
      <section className="py-16 md:py-24 bg-[#1a1512]">
        <div className="container mx-auto px-4 lg:px-14">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-[#c4a35a] text-xs tracking-[0.2em] uppercase mb-3">
                Real Numbers
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-[#ede8e1] leading-tight">
                Case Study: Half Sleeve Realism
              </h2>
              <p className="text-[#ede8e1]/50 text-sm mt-4 max-w-xl mx-auto">
                These aren't made-up figures — this is a real scenario our clients experience every day.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Australia Column */}
              <div className="bg-[#231d19] border border-[#3a302a] rounded-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">🇦🇺</span>
                  <h3 className="font-semibold text-[#ede8e1] text-lg">In Sydney</h3>
                </div>
                <ul className="space-y-3 text-[#ede8e1]/60 text-sm">
                  <li className="flex justify-between">
                    <span>Half sleeve realism (12–15 hours)</span>
                    <span className="font-mono text-[#ede8e1] font-semibold">AUD 3,500</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Consultation & design</span>
                    <span className="font-mono text-[#ede8e1]/40">Included</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Aftercare kit</span>
                    <span className="font-mono text-[#ede8e1] font-semibold">AUD 40</span>
                  </li>
                  <li className="border-t border-[#3a302a] pt-3 flex justify-between">
                    <span className="font-semibold text-[#ede8e1]">Total</span>
                    <span className="font-mono text-[#ede8e1] text-lg font-bold">AUD 3,540</span>
                  </li>
                </ul>
              </div>

              {/* Bali Column */}
              <div className="bg-[#1e1a12] border border-[#c4a35a]/30 rounded-lg p-6 relative overflow-hidden">
                <div className="absolute top-3 right-3 bg-[#c4a35a] text-[#0f0b0a] text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded">
                  Best Value
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">🌴</span>
                  <h3 className="font-semibold text-[#ede8e1] text-lg">In Bali (Golden Yellow)</h3>
                </div>
                <ul className="space-y-3 text-[#ede8e1]/60 text-sm">
                  <li className="flex justify-between">
                    <span>Half sleeve realism (12–15 hours)</span>
                    <span className="font-mono text-[#c4a35a] font-semibold">AUD 1,200</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Custom consultation & design</span>
                    <span className="font-mono text-[#ede8e1]/40">Included</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Aftercare kit + consultation</span>
                    <span className="font-mono text-[#ede8e1]/40">Included</span>
                  </li>
                  <li className="border-t border-[#3a302a] pt-3 flex justify-between">
                    <span className="font-semibold text-[#ede8e1]">Total</span>
                    <span className="font-mono text-[#c4a35a] text-lg font-bold">AUD 1,200</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Savings Banner */}
            <div className="mt-8 bg-gradient-to-r from-[#c4a35a]/10 to-transparent border border-[#c4a35a]/20 rounded-lg p-5 text-center">
              <p className="text-[#ede8e1] text-base sm:text-lg">
                💰 You save{" "}
                <strong className="text-[#c4a35a] text-xl">AUD 2,340</strong>{" "}
                — enough for round-trip flights + 7 nights accommodation in Bali
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FLIGHT + TATTOO MATH ========== */}
      <section className="py-16 md:py-24 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-14">
          <div className="max-w-4xl mx-auto bg-white rounded-lg border border-[#d5cfc9] p-8 md:p-10">
            <div className="text-center mb-8">
              <p className="text-[#c4a35a] text-xs tracking-[0.2em] uppercase mb-2">
                The Math Speaks for Itself
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-light tracking-tight text-[#0f0b0a]">
                Full Sleeve in Sydney vs Bali + Holiday
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="bg-[#f4efed] rounded-lg p-5">
                <p className="text-[#0f0b0a]/40 text-xs uppercase tracking-widest mb-2">Full Sleeve in Sydney</p>
                <p className="font-serif text-3xl font-light text-[#0f0b0a]">~AUD 7,000</p>
                <p className="text-[#0f0b0a]/40 text-xs mt-1">Just the tattoo</p>
              </div>
              <div className="flex items-center justify-center">
                <span className="text-3xl text-[#c4a35a]">vs</span>
              </div>
              <div className="bg-[#c4a35a]/10 border border-[#c4a35a]/30 rounded-lg p-5">
                <p className="text-[#0f0b0a]/40 text-xs uppercase tracking-widest mb-2">Full Sleeve in Bali</p>
                <p className="font-serif text-3xl font-light text-[#0f0b0a]">~AUD 3,000</p>
                <p className="text-[#0f0b0a]/40 text-xs mt-1">+ Flights + Hotel, still save AUD 2,500+</p>
              </div>
            </div>

            <p className="text-center text-[#0f0b0a]/50 text-sm mt-6 max-w-lg mx-auto">
              With a price difference of nearly <strong>AUD 4,000</strong>, you can fly to Bali, stay in a luxury villa for a week, enjoy the finest cuisine, and still take home a premium-quality full sleeve — plus an unforgettable holiday story.
            </p>
          </div>
        </div>
      </section>

      {/* ========== FAQ ========== */}
      <section className="py-16 md:py-24 bg-[#0f0b0a]">
        <div className="container mx-auto px-4 lg:px-14">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-[#c4a35a] text-xs tracking-[0.2em] uppercase mb-3">FAQ</p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-[#ede8e1] leading-tight">
                Questions About Tattoo Prices in Bali
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <details
                  key={i}
                  className="group bg-[#1a1512] border border-[#2a2522] rounded-lg overflow-hidden"
                >
                  <summary className="flex items-center justify-between cursor-pointer py-4 px-5 text-[#ede8e1] text-sm font-semibold hover:text-[#c4a35a] transition-colors list-none">
                    {faq.q}
                    <span className="text-[#c4a35a] text-lg group-open:rotate-45 transition-transform">
                      +
                    </span>
                  </summary>
                  <div className="px-5 pb-4 text-[#ede8e1]/60 text-sm leading-relaxed">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========== RELATED PAGES (internal links) ========== */}
      <section className="py-14 md:py-16 bg-[#ede8e1]">
        <div className="container mx-auto px-4 lg:px-14">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-2xl sm:text-3xl font-light tracking-tight text-[#0f0b0a] mb-8">
              Plan Your Bali Tattoo
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-[#0f0b0a]/15 hover:border-[#c4a35a] hover:text-[#8a6d1f] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#0f0b0a] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========== CTA SECTION ========== */}
      <section className="py-16 md:py-24 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-14">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-[#0f0b0a] leading-tight mb-6">
              Ready to Get Your Dream Tattoo
              <br />
              <span className="text-[#c4a35a] italic">Without Breaking the Bank?</span>
            </h2>
            <p className="text-[#0f0b0a]/55 text-sm mb-8 max-w-lg mx-auto">
              Free consultation, no commitment. Tell us your tattoo idea and get a price estimate from our artists — directly in AUD.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 bg-[#c4a35a] hover:bg-[#b89442] text-[#0f0b0a] text-[13px] font-extrabold uppercase tracking-[0.12em] py-3.5 px-8 transition-colors"
              >
                Book Now
                <span className="text-base">→</span>
              </Link>
              <button
                onClick={openSocialMediaModal}
                className="inline-flex items-center gap-2 border border-[#0f0b0a]/20 hover:border-[#0f0b0a]/50 text-[#0f0b0a] text-[13px] font-semibold uppercase tracking-[0.12em] py-3.5 px-8 transition-colors cursor-pointer"
              >
                Ask via WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>
      </main>
      <SocialMediaModal />
    </>
  );
}