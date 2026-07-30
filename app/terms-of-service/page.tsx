import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of Service | Golden Yellow Tattoo",
  description: "Terms governing website use, tattoo consultations, appointment bookings, deposits, rescheduling, and studio services.",
  path: "/terms-of-service",
});

export default function TermsOfServicePage() {
  return (
    <main className="bg-[#f4efed] px-4 py-28 text-[#1a1512]">
      <article className="mx-auto max-w-3xl space-y-8">
        <header><p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#ba8426]">Legal</p><h1 className="font-serif text-5xl font-bold">Terms of Service</h1><p className="mt-4 text-sm text-[#6b625c]">Last updated: 30 July 2026</p></header>
        <section className="space-y-3"><h2 className="font-serif text-2xl font-bold">Consultations and bookings</h2><p>Appointment requests remain subject to artist availability and studio confirmation. Please provide accurate contact, placement, sizing, health, and design information so we can assess your request.</p></section>
        <section className="space-y-3"><h2 className="font-serif text-2xl font-bold">Deposits and changes</h2><p>A booking is secured only after any required deposit is received and confirmed. The deposit, rescheduling, cancellation, and refund conditions shown during booking or confirmed by our team apply to your appointment.</p></section>
        <section className="space-y-3"><h2 className="font-serif text-2xl font-bold">Eligibility and safety</h2><p>Clients must meet applicable age and identification requirements and disclose information relevant to safe tattooing. An artist may decline or postpone work when it would be unsafe or unsuitable.</p></section>
        <section className="space-y-3"><h2 className="font-serif text-2xl font-bold">Artwork and website content</h2><p>Studio artwork, photographs, branding, and website content may not be reproduced commercially without permission. Tattoo outcomes and healing vary by design, placement, skin, and aftercare.</p></section>
        <section className="space-y-3"><h2 className="font-serif text-2xl font-bold">Contact</h2><p>Questions about these terms can be sent to <a className="text-[#8f641d] underline" href="mailto:hello@goldenyellowtattoo.com">hello@goldenyellowtattoo.com</a>.</p></section>
      </article>
    </main>
  );
}
