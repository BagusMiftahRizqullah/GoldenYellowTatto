import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy | Golden Yellow Tattoo",
  description: "How Golden Yellow Tattoo collects, uses, protects, and retains information submitted through our website and booking services.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-[#f4efed] px-4 py-28 text-[#1a1512]">
      <article className="mx-auto max-w-3xl space-y-8">
        <header><p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#ba8426]">Legal</p><h1 className="font-serif text-5xl font-bold">Privacy Policy</h1><p className="mt-4 text-sm text-[#6b625c]">Last updated: 30 July 2026</p></header>
        <section className="space-y-3"><h2 className="font-serif text-2xl font-bold">Information we collect</h2><p>We may collect contact details, appointment preferences, tattoo references, and payment confirmation information that you choose to submit through our booking or contact forms.</p></section>
        <section className="space-y-3"><h2 className="font-serif text-2xl font-bold">How we use information</h2><p>We use submitted information to respond to enquiries, plan and manage appointments, process deposits, provide aftercare support, prevent misuse, and improve our services.</p></section>
        <section className="space-y-3"><h2 className="font-serif text-2xl font-bold">Sharing and retention</h2><p>We share information only with service providers needed to operate bookings, storage, communications, and payments, or when required by law. We retain it only as long as reasonably necessary for these purposes.</p></section>
        <section className="space-y-3"><h2 className="font-serif text-2xl font-bold">Your choices</h2><p>You may ask us to access, correct, or delete your personal information, subject to legal and operational retention requirements.</p></section>
        <section className="space-y-3"><h2 className="font-serif text-2xl font-bold">Contact</h2><p>For privacy questions, email <a className="text-[#8f641d] underline" href="mailto:hello@goldenyellowtattoo.com">hello@goldenyellowtattoo.com</a>.</p></section>
      </article>
    </main>
  );
}
