"use client";

import { useState, useEffect } from "react";
import { Save, RotateCcw, Loader2, ArrowLeft, ImageIcon, ChevronDown, ChevronUp } from "lucide-react";
import ColorPicker from "@/components/admin/ColorPicker";
import FontSelector from "@/components/admin/FontSelector";
import MediaLibrary from "@/components/admin/MediaLibrary";

// ── Types ──────────────────────────────────────────────

interface PortfolioPageData {
  // Hero
  heroLabel: string;
  heroLabelColor: string;
  heroLabelFont: string;
  heroTitle: string;
  heroTitleColor: string;
  heroTitleFont: string;
  heroDescription: string;
  heroDescriptionColor: string;
  heroDescriptionFont: string;
  heroBackgroundImage: string;

  // Featured
  featuredLabel: string;
  featuredTitle: string;
  featuredTitleColor: string;
  featuredTitleFont: string;
  featuredDescription: string;
  featuredDescriptionColor: string;
  featuredDescriptionFont: string;

  // CTA
  ctaLabel: string;
  ctaTitle: string;
  ctaTitleColor: string;
  ctaTitleFont: string;
  ctaItalicText: string;
  ctaItalicTextColor: string;
  ctaDescription: string;
  ctaDescriptionColor: string;
  ctaDescriptionFont: string;
  ctaPrimaryButtonText: string;
  ctaPrimaryButtonLink: string;
  ctaSecondaryButtonText: string;
  ctaSecondaryButtonLink: string;
}

// ── Defaults ───────────────────────────────────────────

const defaultPortfolioData: PortfolioPageData = {
  heroLabel: "Curated Collection",
  heroLabelColor: "#ba8426",
  heroLabelFont: "font-sans",
  heroTitle: "PORTFOLIO",
  heroTitleColor: "#F5EFE6",
  heroTitleFont: "font-serif",
  heroDescription: "Where ink transcends art — explore our finest masterpieces, each a testament to precision, passion, and timeless elegance.",
  heroDescriptionColor: "#A89F91",
  heroDescriptionFont: "font-sans",
  heroBackgroundImage: "/hero-bg.webp",

  featuredLabel: "Curated Excellence",
  featuredTitle: "The Masterpieces",
  featuredTitleColor: "#1a1512",
  featuredTitleFont: "font-serif",
  featuredDescription: "A handpicked selection of our most exceptional works.",
  featuredDescriptionColor: "#1a1512",
  featuredDescriptionFont: "font-serif",

  ctaLabel: "Begin Your Journey",
  ctaTitle: "Ready to Create",
  ctaTitleColor: "#1a1512",
  ctaTitleFont: "font-serif",
  ctaItalicText: "Your Next Masterpiece?",
  ctaItalicTextColor: "#c9a84c",
  ctaDescription: "Every great tattoo begins with a conversation. Share your vision with our artists, and together we will craft something truly extraordinary.",
  ctaDescriptionColor: "#1a1512",
  ctaDescriptionFont: "font-serif",
  ctaPrimaryButtonText: "Book Your Session",
  ctaPrimaryButtonLink: "/booking",
  ctaSecondaryButtonText: "Contact Us",
  ctaSecondaryButtonLink: "/contact",
};

// ── Component ───────────────────────────────────────────

interface Props { onBack?: () => void; }

export default function PortfolioPageEditor({ onBack }: Props) {
  const [data, setData] = useState<PortfolioPageData>(defaultPortfolioData);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // Collapsible sections state
  const [sections, setSections] = useState({
    hero: true,
    featured: false,
    cta: false,
  });

  const toggleSection = (key: keyof typeof sections) => {
    setSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Media Library states
  const [mediaOpenFor, setMediaOpenFor] = useState<string>("");

  useEffect(() => {
    fetch("/api/admin/landing-page/page_portfolio")
      .then((r) => r.json())
      .then((j) => setData({ ...defaultPortfolioData, ...j }))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch("/api/admin/landing-page/page_portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setMessage(res.ok ? "✅ Portfolio Page berhasil disimpan" : "❌ Gagal menyimpan");
    } catch {
      setMessage("❌ Gagal menyimpan");
    } finally {
      setSaving(false);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  if (loading)
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 size={24} className="animate-spin text-[#ba8426]" />
      </div>
    );

  const SectionHeader = ({ title, sectionKey, label }: { title: string; sectionKey: keyof typeof sections; label: string }) => (
    <button
      onClick={() => toggleSection(sectionKey)}
      className="flex items-center justify-between w-full py-3 border-b border-[#0f0b0a]/10"
    >
      <div className="flex items-center gap-3">
        <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#ba8426]">{label}</span>
        <span className="text-sm font-semibold text-[#0f0b0a]">{title}</span>
      </div>
      {sections[sectionKey] ? <ChevronUp size={16} className="text-[#0f0b0a]/40" /> : <ChevronDown size={16} className="text-[#0f0b0a]/40" />}
    </button>
  );

  const ColorFontRow = ({ color, font, onColorChange, onFontChange }: { color: string; font: string; onColorChange: (v: string) => void; onFontChange: (v: string) => void }) => (
    <div className="flex gap-4">
      <ColorPicker value={color} onChange={onColorChange} label="Warna" />
      <FontSelector value={font} onChange={onFontChange} label="Font" />
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto">
      {onBack && (
        <button onClick={onBack} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50 hover:text-[#ba8426] mb-6 transition-colors">
          <ArrowLeft size={14} />
          Kembali ke Menu Appearance
        </button>
      )}

      <div className="bg-white rounded-xl border border-[#ba8426]/10 p-6 space-y-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[#0f0b0a]">Portfolio Page Editor</h2>
          <span className="text-[10px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/30">/portfolio</span>
        </div>

        {/* ── Section: Hero ─────────────────────────── */}
        <SectionHeader title="Hero Section" sectionKey="hero" label="Section 1" />
        {sections.hero && (
          <div className="space-y-4 p-4 bg-[#f4efed]/30 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Label</label>
                <input type="text" value={data.heroLabel} onChange={(e) => setData({ ...data, heroLabel: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                <ColorFontRow color={data.heroLabelColor} font={data.heroLabelFont} onColorChange={(v) => setData({ ...data, heroLabelColor: v })} onFontChange={(v) => setData({ ...data, heroLabelFont: v })} />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Judul</label>
                <input type="text" value={data.heroTitle} onChange={(e) => setData({ ...data, heroTitle: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                <ColorFontRow color={data.heroTitleColor} font={data.heroTitleFont} onColorChange={(v) => setData({ ...data, heroTitleColor: v })} onFontChange={(v) => setData({ ...data, heroTitleFont: v })} />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Deskripsi</label>
              <textarea value={data.heroDescription} onChange={(e) => setData({ ...data, heroDescription: e.target.value })} rows={2} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
              <ColorFontRow color={data.heroDescriptionColor} font={data.heroDescriptionFont} onColorChange={(v) => setData({ ...data, heroDescriptionColor: v })} onFontChange={(v) => setData({ ...data, heroDescriptionFont: v })} />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Background Image</label>
              <div className="flex gap-2">
                <input type="text" value={data.heroBackgroundImage} onChange={(e) => setData({ ...data, heroBackgroundImage: e.target.value })} className="flex-1 px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                <button type="button" onClick={() => setMediaOpenFor("heroBg")} className="flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-[11px] font-bold text-[#0f0b0a]/60 hover:text-[#ba8426] hover:border-[#ba8426]/40 transition-all shrink-0">
                  <ImageIcon size={14} /> Browse
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── Section: Featured ─────────────────────── */}
        <SectionHeader title="Featured Masterpiece Section" sectionKey="featured" label="Section 2" />
        {sections.featured && (
          <div className="space-y-4 p-4 bg-[#f4efed]/30 rounded-lg">
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Label</label>
              <input type="text" value={data.featuredLabel} onChange={(e) => setData({ ...data, featuredLabel: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Judul</label>
              <input type="text" value={data.featuredTitle} onChange={(e) => setData({ ...data, featuredTitle: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
              <ColorFontRow color={data.featuredTitleColor} font={data.featuredTitleFont} onColorChange={(v) => setData({ ...data, featuredTitleColor: v })} onFontChange={(v) => setData({ ...data, featuredTitleFont: v })} />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Deskripsi</label>
              <textarea value={data.featuredDescription} onChange={(e) => setData({ ...data, featuredDescription: e.target.value })} rows={2} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
              <ColorFontRow color={data.featuredDescriptionColor} font={data.featuredDescriptionFont} onColorChange={(v) => setData({ ...data, featuredDescriptionColor: v })} onFontChange={(v) => setData({ ...data, featuredDescriptionFont: v })} />
            </div>
          </div>
        )}

        {/* ── Section: CTA ──────────────────────────── */}
        <SectionHeader title="CTA Section" sectionKey="cta" label="Section 3" />
        {sections.cta && (
          <div className="space-y-4 p-4 bg-[#f4efed]/30 rounded-lg">
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Label</label>
              <input type="text" value={data.ctaLabel} onChange={(e) => setData({ ...data, ctaLabel: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Judul (bold)</label>
                <input type="text" value={data.ctaTitle} onChange={(e) => setData({ ...data, ctaTitle: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                <ColorFontRow color={data.ctaTitleColor} font={data.ctaTitleFont} onColorChange={(v) => setData({ ...data, ctaTitleColor: v })} onFontChange={(v) => setData({ ...data, ctaTitleFont: v })} />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Judul (italic gold)</label>
                <input type="text" value={data.ctaItalicText} onChange={(e) => setData({ ...data, ctaItalicText: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                <ColorPicker value={data.ctaItalicTextColor} onChange={(v) => setData({ ...data, ctaItalicTextColor: v })} label="Warna Italic" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Deskripsi</label>
              <textarea value={data.ctaDescription} onChange={(e) => setData({ ...data, ctaDescription: e.target.value })} rows={2} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
              <ColorFontRow color={data.ctaDescriptionColor} font={data.ctaDescriptionFont} onColorChange={(v) => setData({ ...data, ctaDescriptionColor: v })} onFontChange={(v) => setData({ ...data, ctaDescriptionFont: v })} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Primary Button</label>
                <input type="text" value={data.ctaPrimaryButtonText} onChange={(e) => setData({ ...data, ctaPrimaryButtonText: e.target.value })} placeholder="Teks Tombol" className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                <input type="text" value={data.ctaPrimaryButtonLink} onChange={(e) => setData({ ...data, ctaPrimaryButtonLink: e.target.value })} placeholder="Link Tombol" className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Secondary Button</label>
                <input type="text" value={data.ctaSecondaryButtonText} onChange={(e) => setData({ ...data, ctaSecondaryButtonText: e.target.value })} placeholder="Teks Tombol" className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                <input type="text" value={data.ctaSecondaryButtonLink} onChange={(e) => setData({ ...data, ctaSecondaryButtonLink: e.target.value })} placeholder="Link Tombol" className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
              </div>
            </div>
          </div>
        )}

        {/* ── Actions ───────────────────────────────── */}
        <div className="flex items-center justify-between pt-4 border-t border-[#0f0b0a]/5 mt-4">
          <button onClick={() => setData(defaultPortfolioData)} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/40 hover:text-[#ba8426] transition-colors">
            <RotateCcw size={14} />Reset ke Default
          </button>
          <div className="flex items-center gap-4">
            {message && <span className="text-xs text-[#0f0b0a]/60">{message}</span>}
            <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 bg-[#ba8426] hover:bg-[#d4a03c] text-white text-[11px] font-bold tracking-[0.1em] uppercase py-2.5 px-6 rounded-lg transition-all duration-300 disabled:opacity-50">
              {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}Simpan
            </button>
          </div>
        </div>
      </div>

      {/* Media Library */}
      <MediaLibrary
        open={mediaOpenFor === "heroBg"}
        onClose={() => setMediaOpenFor("")}
        onSelect={(url) => { setData({ ...data, heroBackgroundImage: url }); setMediaOpenFor(""); }}
        title="Pilih Background Image Hero"
        prefix="portfolio/"
      />
    </div>
  );
}