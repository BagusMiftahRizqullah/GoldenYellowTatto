"use client";

import { useState, useEffect } from "react";
import { Save, RotateCcw, Loader2, ArrowLeft, Plus, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import ColorPicker from "@/components/admin/ColorPicker";
import FontSelector from "@/components/admin/FontSelector";

interface LegacyStep { title: string; desc: string; }
interface WhyCard { icon: string; title: string; desc: string; }
interface FAQ { question: string; answer: string; }

interface Data {
  // Process page hero
  heroLabel: string; heroLabelColor: string; heroLabelFont: string;
  heroHeadingLine1: string; heroHeadingLine2: string; heroHeadingColor: string; heroHeadingFont: string;
  heroDescription: string; heroDescriptionColor: string; heroDescriptionFont: string;
  // Legacy / How we work
  legacyLabel: string;
  legacyTitleLine1: string; legacyTitleLine2: string; legacyTitleColor: string; legacyTitleFont: string;
  legacySteps: LegacyStep[];
  // Why choose us
  whyLabel: string;
  whyTitleLine1: string; whyTitleLine2: string; whyTitleColor: string; whyTitleFont: string;
  whyDescription: string; whyDescriptionColor: string; whyDescriptionFont: string;
  whyCards: WhyCard[];
  // FAQ
  faqTitle: string; faqTitleColor: string; faqTitleFont: string;
  faqDescription: string; faqDescriptionColor: string; faqDescriptionFont: string;
  faqs: FAQ[];
  // CTA
  ctaTitle: string; ctaTitleColor: string; ctaTitleFont: string;
  ctaDescription: string; ctaDescriptionColor: string; ctaDescriptionFont: string;
  ctaButtonText: string; ctaButtonLink: string;
  ctaBackgroundImage: string; ctaBackgroundColor: string;
}

const defaults: Data = {
  heroLabel: "THE JOURNEY", heroLabelColor: "#ba8426", heroLabelFont: "font-serif",
  heroHeadingLine1: "From Idea", heroHeadingLine2: "to Timeless Art.", heroHeadingColor: "#F5EFE6", heroHeadingFont: "font-serif",
  heroDescription: "Every tattoo begins long before the needle meets the skin. Here's our carefully crafted process designed to make your experience smooth, safe, and unforgettable.",
  heroDescriptionColor: "#A89F91", heroDescriptionFont: "font-sans",
  legacyLabel: "How We Work",
  legacyTitleLine1: "A Proven Approach to", legacyTitleLine2: "Tattoo Artistry", legacyTitleColor: "#1a1512", legacyTitleFont: "font-serif",
  legacySteps: [
    { title: "Your Idea & Consultation", desc: "We start by understanding your vision, style preferences, and the story behind your tattoo." },
    { title: "Design & Concept", desc: "Your artist creates a custom design, refining every detail until it's perfect." },
    { title: "Preparation & Comfort", desc: "We prepare the workspace with hospital-grade sterilization and ensure your comfort." },
    { title: "Tattoo Session", desc: "Detailed craftsmanship with premium equipment, hygiene standards, and focused artistry." },
    { title: "Aftercare & Healing", desc: "We guide you through every step of the healing process to protect your new artwork." },
  ],
  whyLabel: "Why Choose Us",
  whyTitleLine1: "Experience That", whyTitleLine2: "Sets Us Apart", whyTitleColor: "#F5EFE6", whyTitleFont: "font-serif",
  whyDescription: "Our commitment to excellence goes beyond the finished tattoo. It's about the entire journey.",
  whyDescriptionColor: "#A89F91", whyDescriptionFont: "font-sans",
  whyCards: [
    { icon: "sparkles", title: "Custom Design", desc: "Every piece is drawn from scratch. No templates, no repeats — only original artwork." },
    { icon: "shield", title: "Certified Hygiene", desc: "Hospital-grade sterilization, single-use needles, and strict sanitization protocols." },
    { icon: "users", title: "Experienced Artists", desc: "Over 10 years of collective experience across diverse tattoo styles and techniques." },
    { icon: "heart", title: "Aftercare Support", desc: "Comprehensive guidance and follow-up to ensure your tattoo heals beautifully." },
  ],
  faqTitle: "Frequently Asked Questions", faqTitleColor: "#1a1a1a", faqTitleFont: "font-serif",
  faqDescription: "Everything you need to know about our process.",
  faqDescriptionColor: "#666666", faqDescriptionFont: "font-sans",
  faqs: [
    { question: "How long does the design process take?", answer: "Design time varies based on complexity. Simple designs may take 1-2 days, while larger custom pieces can take a week or more. Your artist will give you a timeline during consultation." },
    { question: "Can I see the design before the appointment?", answer: "We typically share the design 1-2 days before your session for review and feedback, ensuring you're completely happy with the artwork." },
    { question: "Do I need to prepare anything before my session?", answer: "Get a good night's sleep, eat a full meal, stay hydrated, and avoid alcohol for 24 hours. Wear comfortable clothing that allows easy access to the tattoo area." },
    { question: "What if I want changes to the design?", answer: "Minor adjustments can be made on the day of your appointment. Significant changes may require rescheduling to allow adequate design time." },
  ],
  ctaTitle: "Ready to Start Your Journey?", ctaTitleColor: "#ede8e1", ctaTitleFont: "font-serif",
  ctaDescription: "Let's create something timeless together.", ctaDescriptionColor: "#9ca3af", ctaDescriptionFont: "font-sans",
  ctaButtonText: "BOOK CONSULTATION", ctaButtonLink: "/booking",
  ctaBackgroundImage: "/about-us.webp", ctaBackgroundColor: "#2a2a2a",
};

// ── Collapsible Section ─────────────────────────────
function CollapsibleSection({ title, defaultOpen = false, children }: { title: string; defaultOpen?: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-[#0f0b0a]/10 rounded-lg overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-4 py-3 bg-[#f4efed]/50 hover:bg-[#f4efed] transition-colors text-left">
        <span className="text-sm font-bold text-[#0f0b0a]">{title}</span>
        {open ? <ChevronUp size={16} className="text-[#0f0b0a]/40" /> : <ChevronDown size={16} className="text-[#0f0b0a]/40" />}
      </button>
      {open && <div className="p-4 space-y-4 border-t border-[#0f0b0a]/5">{children}</div>}
    </div>
  );
}

// ── Input helper ────────────────────────────────────
function InputGroup({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div className="space-y-1.5">
      <label className="text-[10px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">{label}</label>
      <input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
    </div>
  );
}

function TextareaGroup({ label, value, onChange, placeholder, rows = 3 }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; rows?: number }) {
  return (
    <div className="space-y-1.5">
      <label className="text-[10px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">{label}</label>
      <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={rows} placeholder={placeholder} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426] resize-y" />
    </div>
  );
}

// ── Main Component ──────────────────────────────────
interface Props { onBack?: () => void; }

export default function ProcessSectionEditor({ onBack }: Props) {
  const [data, setData] = useState<Data>(defaults);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/admin/landing-page/process")
      .then((r) => r.json()).then((j) => setData({ ...defaults, ...j }))
      .catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true); setMessage("");
    try {
      const res = await fetch("/api/admin/landing-page/process", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      setMessage(res.ok ? "✅ Process berhasil disimpan" : "❌ Gagal menyimpan");
    } catch { setMessage("❌ Gagal menyimpan"); }
    finally { setSaving(false); setTimeout(() => setMessage(""), 3000); }
  };

  if (loading) return <div className="flex items-center justify-center py-20"><Loader2 size={24} className="animate-spin text-[#ba8426]" /></div>;

  return (
    <div className="max-w-3xl mx-auto">
      {onBack && <button onClick={onBack} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50 hover:text-[#ba8426] mb-6 transition-colors"><ArrowLeft size={14} />Kembali ke Menu Appearance</button>}

      <div className="bg-white rounded-xl border border-[#ba8426]/10 p-6 space-y-6">
        <h2 className="text-lg font-bold text-[#0f0b0a]">Process Section</h2>
        <p className="text-xs text-[#0f0b0a]/50 -mt-4">Mengatur tampilan halaman /process</p>

        {/* ═══════════════════════════════════════════════
            1. PROCESS PAGE — HERO
           ═══════════════════════════════════════════════ */}
        <CollapsibleSection title="🦸 Process Page - Hero" defaultOpen>
          <InputGroup label="Label" value={data.heroLabel} onChange={(v) => setData({ ...data, heroLabel: v })} />
          <div className="flex gap-4">
            <ColorPicker value={data.heroLabelColor} onChange={(v) => setData({ ...data, heroLabelColor: v })} label="Warna Label" />
            <FontSelector value={data.heroLabelFont} onChange={(v) => setData({ ...data, heroLabelFont: v })} label="Font Label" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <InputGroup label="Heading Baris 1" value={data.heroHeadingLine1} onChange={(v) => setData({ ...data, heroHeadingLine1: v })} />
            <InputGroup label="Heading Baris 2" value={data.heroHeadingLine2} onChange={(v) => setData({ ...data, heroHeadingLine2: v })} />
          </div>
          <div className="flex gap-4">
            <ColorPicker value={data.heroHeadingColor} onChange={(v) => setData({ ...data, heroHeadingColor: v })} label="Warna Heading" />
            <FontSelector value={data.heroHeadingFont} onChange={(v) => setData({ ...data, heroHeadingFont: v })} label="Font Heading" />
          </div>
          <TextareaGroup label="Deskripsi" value={data.heroDescription} onChange={(v) => setData({ ...data, heroDescription: v })} rows={2} />
          <div className="flex gap-4">
            <ColorPicker value={data.heroDescriptionColor} onChange={(v) => setData({ ...data, heroDescriptionColor: v })} label="Warna Deskripsi" />
            <FontSelector value={data.heroDescriptionFont} onChange={(v) => setData({ ...data, heroDescriptionFont: v })} label="Font Deskripsi" />
          </div>
        </CollapsibleSection>

        {/* ═══════════════════════════════════════════════
            2. PROCESS PAGE — LEGACY / HOW WE WORK
           ═══════════════════════════════════════════════ */}
        <CollapsibleSection title="📜 Process Page - How We Work">
          <InputGroup label="Label" value={data.legacyLabel} onChange={(v) => setData({ ...data, legacyLabel: v })} />
          <div className="grid grid-cols-2 gap-3">
            <InputGroup label="Judul Baris 1" value={data.legacyTitleLine1} onChange={(v) => setData({ ...data, legacyTitleLine1: v })} />
            <InputGroup label="Judul Baris 2" value={data.legacyTitleLine2} onChange={(v) => setData({ ...data, legacyTitleLine2: v })} />
          </div>
          <div className="flex gap-4">
            <ColorPicker value={data.legacyTitleColor} onChange={(v) => setData({ ...data, legacyTitleColor: v })} label="Warna Judul" />
            <FontSelector value={data.legacyTitleFont} onChange={(v) => setData({ ...data, legacyTitleFont: v })} label="Font Judul" />
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Langkah Legacy</label>
            {data.legacySteps.map((step, i) => (
              <div key={i} className="border border-[#0f0b0a]/10 rounded-lg p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#0f0b0a]/40">Langkah #{i + 1}</span>
                  <button onClick={() => setData({ ...data, legacySteps: data.legacySteps.filter((_, idx) => idx !== i) })} className="text-red-400 hover:text-red-600"><Trash2 size={14} /></button>
                </div>
                <input type="text" value={step.title} onChange={(e) => { const s = [...data.legacySteps]; s[i] = { ...s[i], title: e.target.value }; setData({ ...data, legacySteps: s }); }} placeholder="Judul" className="w-full px-3 py-1.5 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                <textarea value={step.desc} onChange={(e) => { const s = [...data.legacySteps]; s[i] = { ...s[i], desc: e.target.value }; setData({ ...data, legacySteps: s }); }} rows={2} placeholder="Deskripsi" className="w-full px-3 py-1.5 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426] resize-y" />
              </div>
            ))}
            <button onClick={() => setData({ ...data, legacySteps: [...data.legacySteps, { title: "", desc: "" }] })} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#ba8426] hover:text-[#d4a03c]"><Plus size={14} />Tambah Langkah</button>
          </div>
        </CollapsibleSection>

        {/* ═══════════════════════════════════════════════
            3. PROCESS PAGE — WHY CHOOSE US
           ═══════════════════════════════════════════════ */}
        <CollapsibleSection title="💎 Process Page - Why Choose Us">
          <InputGroup label="Label" value={data.whyLabel} onChange={(v) => setData({ ...data, whyLabel: v })} />
          <div className="grid grid-cols-2 gap-3">
            <InputGroup label="Judul Baris 1" value={data.whyTitleLine1} onChange={(v) => setData({ ...data, whyTitleLine1: v })} />
            <InputGroup label="Judul Baris 2" value={data.whyTitleLine2} onChange={(v) => setData({ ...data, whyTitleLine2: v })} />
          </div>
          <div className="flex gap-4">
            <ColorPicker value={data.whyTitleColor} onChange={(v) => setData({ ...data, whyTitleColor: v })} label="Warna Judul" />
            <FontSelector value={data.whyTitleFont} onChange={(v) => setData({ ...data, whyTitleFont: v })} label="Font Judul" />
          </div>
          <TextareaGroup label="Deskripsi" value={data.whyDescription} onChange={(v) => setData({ ...data, whyDescription: v })} rows={2} />
          <div className="flex gap-4">
            <ColorPicker value={data.whyDescriptionColor} onChange={(v) => setData({ ...data, whyDescriptionColor: v })} label="Warna Deskripsi" />
            <FontSelector value={data.whyDescriptionFont} onChange={(v) => setData({ ...data, whyDescriptionFont: v })} label="Font Deskripsi" />
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Why Cards</label>
            {data.whyCards.map((card, i) => (
              <div key={i} className="border border-[#0f0b0a]/10 rounded-lg p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#0f0b0a]/40">Card #{i + 1}</span>
                  <button onClick={() => setData({ ...data, whyCards: data.whyCards.filter((_, idx) => idx !== i) })} className="text-red-400 hover:text-red-600"><Trash2 size={14} /></button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input type="text" value={card.icon} onChange={(e) => { const c = [...data.whyCards]; c[i] = { ...c[i], icon: e.target.value }; setData({ ...data, whyCards: c }); }} placeholder="Icon (sparkles, shield, users, heart)" className="px-3 py-1.5 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                  <input type="text" value={card.title} onChange={(e) => { const c = [...data.whyCards]; c[i] = { ...c[i], title: e.target.value }; setData({ ...data, whyCards: c }); }} placeholder="Judul" className="px-3 py-1.5 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                </div>
                <textarea value={card.desc} onChange={(e) => { const c = [...data.whyCards]; c[i] = { ...c[i], desc: e.target.value }; setData({ ...data, whyCards: c }); }} rows={2} placeholder="Deskripsi" className="w-full px-3 py-1.5 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426] resize-y" />
              </div>
            ))}
            <button onClick={() => setData({ ...data, whyCards: [...data.whyCards, { icon: "", title: "", desc: "" }] })} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#ba8426] hover:text-[#d4a03c]"><Plus size={14} />Tambah Card</button>
          </div>
        </CollapsibleSection>

        {/* ═══════════════════════════════════════════════
            4. PROCESS PAGE — FAQ
           ═══════════════════════════════════════════════ */}
        <CollapsibleSection title="❓ Process Page - FAQ">
          <div className="grid grid-cols-2 gap-3">
            <InputGroup label="Judul FAQ" value={data.faqTitle} onChange={(v) => setData({ ...data, faqTitle: v })} />
          </div>
          <div className="flex gap-4">
            <ColorPicker value={data.faqTitleColor} onChange={(v) => setData({ ...data, faqTitleColor: v })} label="Warna Judul" />
            <FontSelector value={data.faqTitleFont} onChange={(v) => setData({ ...data, faqTitleFont: v })} label="Font Judul" />
          </div>
          <InputGroup label="Deskripsi FAQ" value={data.faqDescription} onChange={(v) => setData({ ...data, faqDescription: v })} />
          <div className="flex gap-4">
            <ColorPicker value={data.faqDescriptionColor} onChange={(v) => setData({ ...data, faqDescriptionColor: v })} label="Warna Deskripsi" />
            <FontSelector value={data.faqDescriptionFont} onChange={(v) => setData({ ...data, faqDescriptionFont: v })} label="Font Deskripsi" />
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Pertanyaan</label>
            {data.faqs.map((faq, i) => (
              <div key={i} className="border border-[#0f0b0a]/10 rounded-lg p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#0f0b0a]/40">FAQ #{i + 1}</span>
                  <button onClick={() => setData({ ...data, faqs: data.faqs.filter((_, idx) => idx !== i) })} className="text-red-400 hover:text-red-600"><Trash2 size={14} /></button>
                </div>
                <input type="text" value={faq.question} onChange={(e) => { const f = [...data.faqs]; f[i] = { ...f[i], question: e.target.value }; setData({ ...data, faqs: f }); }} placeholder="Pertanyaan" className="w-full px-3 py-1.5 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                <textarea value={faq.answer} onChange={(e) => { const f = [...data.faqs]; f[i] = { ...f[i], answer: e.target.value }; setData({ ...data, faqs: f }); }} rows={3} placeholder="Jawaban" className="w-full px-3 py-1.5 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426] resize-y" />
              </div>
            ))}
            <button onClick={() => setData({ ...data, faqs: [...data.faqs, { question: "", answer: "" }] })} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#ba8426] hover:text-[#d4a03c]"><Plus size={14} />Tambah FAQ</button>
          </div>
        </CollapsibleSection>

        {/* ═══════════════════════════════════════════════
            5. PROCESS PAGE — CTA
           ═══════════════════════════════════════════════ */}
        <CollapsibleSection title="📢 Process Page - CTA">
          <div className="grid grid-cols-2 gap-3">
            <InputGroup label="Judul CTA" value={data.ctaTitle} onChange={(v) => setData({ ...data, ctaTitle: v })} />
            <InputGroup label="Tombol Text" value={data.ctaButtonText} onChange={(v) => setData({ ...data, ctaButtonText: v })} />
          </div>
          <div className="flex gap-4">
            <ColorPicker value={data.ctaTitleColor} onChange={(v) => setData({ ...data, ctaTitleColor: v })} label="Warna Judul CTA" />
            <FontSelector value={data.ctaTitleFont} onChange={(v) => setData({ ...data, ctaTitleFont: v })} label="Font Judul CTA" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <InputGroup label="Deskripsi CTA" value={data.ctaDescription} onChange={(v) => setData({ ...data, ctaDescription: v })} />
            <InputGroup label="Link Tombol" value={data.ctaButtonLink} onChange={(v) => setData({ ...data, ctaButtonLink: v })} />
          </div>
          <div className="flex gap-4">
            <ColorPicker value={data.ctaDescriptionColor} onChange={(v) => setData({ ...data, ctaDescriptionColor: v })} label="Warna Deskripsi CTA" />
            <FontSelector value={data.ctaDescriptionFont} onChange={(v) => setData({ ...data, ctaDescriptionFont: v })} label="Font Deskripsi CTA" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <InputGroup label="Background Image" value={data.ctaBackgroundImage} onChange={(v) => setData({ ...data, ctaBackgroundImage: v })} />
            <ColorPicker value={data.ctaBackgroundColor} onChange={(v) => setData({ ...data, ctaBackgroundColor: v })} label="Background Color" />
          </div>
        </CollapsibleSection>

        {/* ── Actions ──────────────────────────────── */}
        <div className="flex items-center justify-between pt-4 border-t border-[#0f0b0a]/5">
          <button onClick={() => setData(defaults)} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/40 hover:text-[#ba8426] transition-colors"><RotateCcw size={14} />Reset ke Default</button>
          <div className="flex items-center gap-4">
            {message && <span className="text-xs text-[#0f0b0a]/60">{message}</span>}
            <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 bg-[#ba8426] hover:bg-[#d4a03c] text-white text-[11px] font-bold tracking-[0.1em] uppercase py-2.5 px-6 rounded-lg transition-all duration-300 disabled:opacity-50">{saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}Simpan</button>
          </div>
        </div>
      </div>
    </div>
  );
}