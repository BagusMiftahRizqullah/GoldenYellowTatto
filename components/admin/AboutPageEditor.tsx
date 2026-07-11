"use client";

import { useState, useEffect } from "react";
import { Save, RotateCcw, Loader2, Upload, Plus, Trash2, GripVertical } from "lucide-react";
import ColorPicker from "@/components/admin/ColorPicker";
import FontSelector from "@/components/admin/FontSelector";
import MediaLibrary from "@/components/admin/MediaLibrary";

// ─── Types ──────────────────────────────────────────────────────────────────

interface AwardItem {
  id: string;
  title: string;
  year: string;
  location: string;
  category: string;
}

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

interface AboutPageData {
  // Hero
  heroBackgroundImage: string;
  heroLabel: string;
  heroLabelColor: string;
  heroLabelFont: string;
  heroHeading: string;
  heroHeadingColor: string;
  heroHeadingFont: string;
  heroSubtitle: string;
  heroSubtitleColor: string;
  heroSubtitleFont: string;

  // Frame Image
  frameImageUrl: string;

  // Story
  storyLabel: string;
  storyLabelColor: string;
  storyLabelFont: string;
  storyHeading1: string;
  storyHeading2: string;
  storyHeadingColor: string;
  storyHeadingFont: string;
  storyParagraphs: string[];
  storyQuote: string;
  storyQuoteColor: string;
  storyQuoteFont: string;

  // Awards
  awardsLabel: string;
  awardsLabelColor: string;
  awardsLabelFont: string;
  awardsHeading1: string;
  awardsHeading2: string;
  awardsHeadingColor: string;
  awardsHeadingFont: string;
  awardsDescription: string;
  awardsDescriptionColor: string;
  awardsDescriptionFont: string;
  stats: StatItem[];
  awards: AwardItem[];
}

// ─── Defaults ───────────────────────────────────────────────────────────────

const defaults: AboutPageData = {
  heroBackgroundImage: "/hero-bg.webp",
  heroLabel: "The Story Behind the Ink",
  heroLabelColor: "#ba8426",
  heroLabelFont: "font-sans",
  heroHeading: "ABOUT US",
  heroHeadingColor: "#F5EFE6",
  heroHeadingFont: "font-serif",
  heroSubtitle:
    "Where passion, precision, and artistry converge to create timeless tattoos that tell your unique story.",
  heroSubtitleColor: "#A89F91",
  heroSubtitleFont: "font-sans",

  frameImageUrl: "/about-us.webp",

  storyLabel: "Our Journey",
  storyLabelColor: "#ba8426",
  storyLabelFont: "font-sans",
  storyHeading1: "More Than a Tattoo.",
  storyHeading2: "A Place Where Stories Become Art.",
  storyHeadingColor: "#1a1512",
  storyHeadingFont: "font-serif",
  storyParagraphs: [
    "Golden Yellow Tattoo began in the middle of 2018, born from the meeting of three tattoo artists who had already spent more than a decade perfecting their craft.",
    "What brought us together wasn't just a shared profession —it was a shared belief.",
    "From that belief, Golden Yellow was built as a creative studio where artistry, individuality, and human connection come before everything else. A place where every client is welcomed like a friend, every conversation matters, and every tattoo is treated as a one-of-a-kind piece of art.",
    "As time passed, our team naturally evolved into a more flexible collective of artists, each bringing their own unique style and perspective. While the faces may change, the values that define Golden Yellow have remained exactly the same.",
    "We believe every great tattoo begins with listening.",
    "Before the first sketch, before the first line of ink, we take the time to understand your story, your ideas, and the meaning behind what you want to wear for the rest of your life.",
    "Because originality is at the heart of everything we do.",
    "Just as important as the artwork is the experience itself.",
    "We want every visit to feel relaxed, welcoming, and comfortable. Whether it's your very first tattoo or another chapter in your collection, our goal is to make you feel confident, cared for, and completely at ease throughout the journey.",
    "Behind every tattoo is a commitment to professionalism.",
    "From strict hygiene standards and sterile equipment to thoughtful consultations and attentive aftercare, every detail is carefully considered to ensure your experience is as safe as it is memorable.",
    "Over the years, we've been fortunate to receive multiple industry awards and earn the trust of clients from around the world. But what we're most proud of isn't the recognition.",
    "It's the friendships we've built, the stories we've shared, and the moments our clients choose to return—not only for another tattoo, but for the people and the experience they found here.",
    "At Golden Yellow Tattoo, we don't simply create tattoos.",
    "We create meaningful artwork, unforgettable experiences, and connections that last long after the ink has healed.",
  ],
  storyQuote:
    "Long after the tattoo has healed, we hope the experience is what you'll remember most.",
  storyQuoteColor: "#1a1512",
  storyQuoteFont: "font-serif",

  awardsLabel: "Awards & Recognition",
  awardsLabelColor: "#ba8426",
  awardsLabelFont: "font-sans",
  awardsHeading1: "Honoring Years of",
  awardsHeading2: "Craftsmanship",
  awardsHeadingColor: "#F5EFE6",
  awardsHeadingFont: "font-serif",
  awardsDescription:
    "A collection of awards that reflects our passion for artistry, dedication to quality, and continuous pursuit of excellence.",
  awardsDescriptionColor: "#A89F91",
  awardsDescriptionFont: "font-sans",
  stats: [
    { value: 15, suffix: "+", label: "Awards & Recognitions" },
    { value: 10, suffix: "+", label: "Years of Experience" },
    { value: 1000, suffix: "+", label: "Custom Tattoos Created" },
    { value: 50, suffix: "+", label: "Countries Served" },
  ],
  awards: [
    { id: "1", title: "2nd Winner Greaser Party", year: "2015", location: "Jakarta, Indonesia", category: "Traditional" },
    { id: "2", title: "1st Winner Anniversary Indonesian Subculture", year: "2015", location: "Malang, East Java", category: "Traditional" },
    { id: "3", title: "Best Traditional Australian Tattoo Expo", year: "2015", location: "Perth, Australia", category: "Traditional" },
    { id: "4", title: "2nd Best Realism Jogja", year: "2016", location: "Yogyakarta, Indonesia", category: "Realism" },
    { id: "5", title: "Best Traditional Australian Tattoo Expo", year: "2016", location: "Perth, Australia", category: "Traditional" },
    { id: "6", title: "Best Traditional Australian Tattoo Expo", year: "2016", location: "Melbourne, Australia", category: "Traditional" },
    { id: "7", title: "1st Traditional Tattoo Art Of Speed", year: "2016", location: "Kuala Lumpur, Malaysia", category: "Traditional" },
    { id: "8", title: "Best Traditional Jakarta Tattoo Fest", year: "2022", location: "Jakarta, Indonesia", category: "Traditional" },
    { id: "9", title: "Best Realism Jakarta Tattoo Fest", year: "2022", location: "Jakarta, Indonesia", category: "Realism" },
    { id: "10", title: "2nd Traditional Tattoo Kota Tua Art Fest", year: "2023", location: "Jakarta, Indonesia", category: "Traditional" },
    { id: "11", title: "Best Biggest Black and Grey Bekasi Ink Fest", year: "2024", location: "Bekasi, Indonesia", category: "Black & Grey" },
    { id: "12", title: "Winner Top Point Realism Black and Grey 20th Anniversary", year: "2025", location: "Indonesia", category: "Realism" },
  ],
};

// ─── Sub-components ─────────────────────────────────────────────────────────

function SectionHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-4 pb-3 border-b border-[#ba8426]/10">
      <h3 className="text-sm font-bold text-[#0f0b0a]">{title}</h3>
      <p className="text-[10px] text-[#0f0b0a]/40 mt-1">{description}</p>
    </div>
  );
}

function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-[10px] font-bold tracking-[0.08em] uppercase text-[#0f0b0a]/50">{label}</label>
      {children}
    </div>
  );
}

function FormRow({ children }: { children: React.ReactNode }) {
  return <div className="flex gap-3">{children}</div>;
}

// ─── Main Component ─────────────────────────────────────────────────────────

export default function AboutPageEditor() {
  const [data, setData] = useState<AboutPageData>(defaults);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [activeTab, setActiveTab] = useState<"hero" | "story" | "awards">("hero");
  const [mediaOpen, setMediaOpen] = useState<{ target: "heroBg" | "frameImage" } | null>(null);

  useEffect(() => {
    fetch("/api/admin/landing-page/page_about")
      .then((r) => r.json())
      .then((j) => setData({ ...defaults, ...j }))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch("/api/admin/landing-page/page_about", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setMessage(res.ok ? "✅ About Page berhasil disimpan" : "❌ Gagal menyimpan");
    } catch {
      setMessage("❌ Gagal menyimpan");
    } finally {
      setSaving(false);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const updateParagraph = (index: number, value: string) => {
    const newParagraphs = [...data.storyParagraphs];
    newParagraphs[index] = value;
    setData({ ...data, storyParagraphs: newParagraphs });
  };

  const addParagraph = () => {
    setData({ ...data, storyParagraphs: [...data.storyParagraphs, ""] });
  };

  const removeParagraph = (index: number) => {
    const newParagraphs = data.storyParagraphs.filter((_, i) => i !== index);
    setData({ ...data, storyParagraphs: newParagraphs });
  };

  const updateStat = (index: number, field: keyof StatItem, value: string | number) => {
    const newStats = [...data.stats];
    newStats[index] = { ...newStats[index], [field]: value };
    setData({ ...data, stats: newStats });
  };

  const addStat = () => {
    setData({ ...data, stats: [...data.stats, { value: 0, suffix: "", label: "" }] });
  };

  const removeStat = (index: number) => {
    const newStats = data.stats.filter((_, i) => i !== index);
    setData({ ...data, stats: newStats });
  };

  const updateAward = (index: number, field: keyof AwardItem, value: string) => {
    const newAwards = [...data.awards];
    newAwards[index] = { ...newAwards[index], [field]: value };
    setData({ ...data, awards: newAwards });
  };

  const addAward = () => {
    const newId = String(Date.now());
    setData({
      ...data,
      awards: [...data.awards, { id: newId, title: "", year: "", location: "", category: "" }],
    });
  };

  const removeAward = (index: number) => {
    const newAwards = data.awards.filter((_, i) => i !== index);
    setData({ ...data, awards: newAwards });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 size={24} className="animate-spin text-[#ba8426]" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-xl border border-[#ba8426]/10 p-6 space-y-6">
        <h2 className="text-lg font-bold text-[#0f0b0a]">About Page Editor</h2>
        <p className="text-[11px] text-[#0f0b0a]/50 -mt-4">
          Edit konten halaman /about — Hero, Story, dan Awards section
        </p>

        {/* ── Tabs ────────────────────────────────────────── */}
        <div className="flex gap-1 bg-[#f4efed]/50 p-1 rounded-lg">
          {(["hero", "story", "awards"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 px-3 rounded-md text-[11px] font-bold tracking-[0.05em] uppercase transition-all ${
                activeTab === tab
                  ? "bg-white text-[#ba8426] shadow-sm"
                  : "text-[#0f0b0a]/40 hover:text-[#0f0b0a]/60"
              }`}
            >
              {tab === "hero" ? "Hero" : tab === "story" ? "Story" : "Awards"}
            </button>
          ))}
        </div>

        {/* ── HERO TAB ────────────────────────────────────── */}
        {activeTab === "hero" && (
          <div className="space-y-4">
            <SectionHeader title="Hero Section" description="Background, label, heading, dan subtitle halaman About" />

            <FormField label="Background Image">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={data.heroBackgroundImage}
                  onChange={(e) => setData({ ...data, heroBackgroundImage: e.target.value })}
                  className="flex-1 px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
                />
                <button
                  type="button"
                  onClick={() => setMediaOpen({ target: "heroBg" })}
                  className="flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-[11px] font-bold text-[#0f0b0a]/60 hover:text-[#ba8426] hover:border-[#ba8426]/40 transition-all shrink-0"
                >
                  <Upload size={14} />
                  Browse
                </button>
              </div>
            </FormField>

            <FormField label="Label (teks kecil di atas heading)">
              <input
                type="text"
                value={data.heroLabel}
                onChange={(e) => setData({ ...data, heroLabel: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
              />
              <FormRow>
                <ColorPicker value={data.heroLabelColor} onChange={(v) => setData({ ...data, heroLabelColor: v })} label="Warna" />
                <FontSelector value={data.heroLabelFont} onChange={(v) => setData({ ...data, heroLabelFont: v })} label="Font" />
              </FormRow>
            </FormField>

            <FormField label="Heading">
              <input
                type="text"
                value={data.heroHeading}
                onChange={(e) => setData({ ...data, heroHeading: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
              />
              <FormRow>
                <ColorPicker value={data.heroHeadingColor} onChange={(v) => setData({ ...data, heroHeadingColor: v })} label="Warna" />
                <FontSelector value={data.heroHeadingFont} onChange={(v) => setData({ ...data, heroHeadingFont: v })} label="Font" />
              </FormRow>
            </FormField>

            <FormField label="Subtitle">
              <textarea
                value={data.heroSubtitle}
                onChange={(e) => setData({ ...data, heroSubtitle: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
              />
              <FormRow>
                <ColorPicker value={data.heroSubtitleColor} onChange={(v) => setData({ ...data, heroSubtitleColor: v })} label="Warna" />
                <FontSelector value={data.heroSubtitleFont} onChange={(v) => setData({ ...data, heroSubtitleFont: v })} label="Font" />
              </FormRow>
            </FormField>

            <FormField label="Frame Image (gambar di bawah hero)">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={data.frameImageUrl}
                  onChange={(e) => setData({ ...data, frameImageUrl: e.target.value })}
                  className="flex-1 px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
                />
                <button
                  type="button"
                  onClick={() => setMediaOpen({ target: "frameImage" })}
                  className="flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-[11px] font-bold text-[#0f0b0a]/60 hover:text-[#ba8426] hover:border-[#ba8426]/40 transition-all shrink-0"
                >
                  <Upload size={14} />
                  Browse
                </button>
              </div>
            </FormField>
          </div>
        )}

        {/* ── STORY TAB ───────────────────────────────────── */}
        {activeTab === "story" && (
          <div className="space-y-4">
            <SectionHeader title="Story Section" description="Judul, paragraf naratif, dan quote" />

            <FormField label="Label (teks kecil di atas heading)">
              <input
                type="text"
                value={data.storyLabel}
                onChange={(e) => setData({ ...data, storyLabel: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
              />
              <FormRow>
                <ColorPicker value={data.storyLabelColor} onChange={(v) => setData({ ...data, storyLabelColor: v })} label="Warna" />
                <FontSelector value={data.storyLabelFont} onChange={(v) => setData({ ...data, storyLabelFont: v })} label="Font" />
              </FormRow>
            </FormField>

            <FormField label="Heading Baris 1">
              <input
                type="text"
                value={data.storyHeading1}
                onChange={(e) => setData({ ...data, storyHeading1: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
              />
            </FormField>

            <FormField label="Heading Baris 2 (teks emas)">
              <input
                type="text"
                value={data.storyHeading2}
                onChange={(e) => setData({ ...data, storyHeading2: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
              />
              <FormRow>
                <ColorPicker value={data.storyHeadingColor} onChange={(v) => setData({ ...data, storyHeadingColor: v })} label="Warna" />
                <FontSelector value={data.storyHeadingFont} onChange={(v) => setData({ ...data, storyHeadingFont: v })} label="Font" />
              </FormRow>
            </FormField>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-bold tracking-[0.08em] uppercase text-[#0f0b0a]/50">
                  Paragraf Naratif ({data.storyParagraphs.length})
                </label>
                <button
                  onClick={addParagraph}
                  className="flex items-center gap-1 text-[10px] font-bold text-[#ba8426] hover:text-[#d4a03c] transition-colors"
                >
                  <Plus size={12} />
                  Tambah
                </button>
              </div>
              <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                {data.storyParagraphs.map((p, i) => (
                  <div key={i} className="flex gap-2 items-start">
                    <span className="text-[10px] text-[#0f0b0a]/30 mt-2.5 w-5 shrink-0 text-right">{i + 1}</span>
                    <textarea
                      value={p}
                      onChange={(e) => updateParagraph(i, e.target.value)}
                      rows={2}
                      className="flex-1 px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426] resize-none"
                    />
                    <button
                      onClick={() => removeParagraph(i)}
                      className="text-[#0f0b0a]/20 hover:text-red-500 transition-colors mt-2 shrink-0"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <FormField label="Quote">
              <textarea
                value={data.storyQuote}
                onChange={(e) => setData({ ...data, storyQuote: e.target.value })}
                rows={2}
                className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
              />
              <FormRow>
                <ColorPicker value={data.storyQuoteColor} onChange={(v) => setData({ ...data, storyQuoteColor: v })} label="Warna" />
                <FontSelector value={data.storyQuoteFont} onChange={(v) => setData({ ...data, storyQuoteFont: v })} label="Font" />
              </FormRow>
            </FormField>
          </div>
        )}

        {/* ── AWARDS TAB ──────────────────────────────────── */}
        {activeTab === "awards" && (
          <div className="space-y-4">
            <SectionHeader title="Awards Section" description="Statistik dan daftar penghargaan" />

            <FormField label="Label (teks kecil di atas heading)">
              <input
                type="text"
                value={data.awardsLabel}
                onChange={(e) => setData({ ...data, awardsLabel: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
              />
              <FormRow>
                <ColorPicker value={data.awardsLabelColor} onChange={(v) => setData({ ...data, awardsLabelColor: v })} label="Warna" />
                <FontSelector value={data.awardsLabelFont} onChange={(v) => setData({ ...data, awardsLabelFont: v })} label="Font" />
              </FormRow>
            </FormField>

            <FormField label="Heading Baris 1">
              <input
                type="text"
                value={data.awardsHeading1}
                onChange={(e) => setData({ ...data, awardsHeading1: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
              />
            </FormField>

            <FormField label="Heading Baris 2 (teks emas)">
              <input
                type="text"
                value={data.awardsHeading2}
                onChange={(e) => setData({ ...data, awardsHeading2: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
              />
              <FormRow>
                <ColorPicker value={data.awardsHeadingColor} onChange={(v) => setData({ ...data, awardsHeadingColor: v })} label="Warna" />
                <FontSelector value={data.awardsHeadingFont} onChange={(v) => setData({ ...data, awardsHeadingFont: v })} label="Font" />
              </FormRow>
            </FormField>

            <FormField label="Deskripsi">
              <textarea
                value={data.awardsDescription}
                onChange={(e) => setData({ ...data, awardsDescription: e.target.value })}
                rows={2}
                className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
              />
              <FormRow>
                <ColorPicker value={data.awardsDescriptionColor} onChange={(v) => setData({ ...data, awardsDescriptionColor: v })} label="Warna" />
                <FontSelector value={data.awardsDescriptionFont} onChange={(v) => setData({ ...data, awardsDescriptionFont: v })} label="Font" />
              </FormRow>
            </FormField>

            {/* Stats */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-bold tracking-[0.08em] uppercase text-[#0f0b0a]/50">
                  Statistik ({data.stats.length})
                </label>
                <button
                  onClick={addStat}
                  className="flex items-center gap-1 text-[10px] font-bold text-[#ba8426] hover:text-[#d4a03c] transition-colors"
                >
                  <Plus size={12} />
                  Tambah
                </button>
              </div>
              <div className="space-y-2">
                {data.stats.map((stat, i) => (
                  <div key={i} className="flex gap-2 items-center p-3 bg-[#f4efed]/30 rounded-lg">
                    <GripVertical size={14} className="text-[#0f0b0a]/20 shrink-0" />
                    <div className="grid grid-cols-3 gap-2 flex-1">
                      <div>
                        <label className="text-[9px] text-[#0f0b0a]/40">Value</label>
                        <input
                          type="number"
                          value={stat.value}
                          onChange={(e) => updateStat(i, "value", parseInt(e.target.value) || 0)}
                          className="w-full px-2 py-1.5 text-xs border border-[#0f0b0a]/10 rounded focus:outline-none focus:border-[#ba8426]"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] text-[#0f0b0a]/40">Suffix</label>
                        <input
                          type="text"
                          value={stat.suffix}
                          onChange={(e) => updateStat(i, "suffix", e.target.value)}
                          className="w-full px-2 py-1.5 text-xs border border-[#0f0b0a]/10 rounded focus:outline-none focus:border-[#ba8426]"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] text-[#0f0b0a]/40">Label</label>
                        <input
                          type="text"
                          value={stat.label}
                          onChange={(e) => updateStat(i, "label", e.target.value)}
                          className="w-full px-2 py-1.5 text-xs border border-[#0f0b0a]/10 rounded focus:outline-none focus:border-[#ba8426]"
                        />
                      </div>
                    </div>
                    <button
                      onClick={() => removeStat(i)}
                      className="text-[#0f0b0a]/20 hover:text-red-500 transition-colors shrink-0"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Awards List */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-bold tracking-[0.08em] uppercase text-[#0f0b0a]/50">
                  Daftar Penghargaan ({data.awards.length})
                </label>
                <button
                  onClick={addAward}
                  className="flex items-center gap-1 text-[10px] font-bold text-[#ba8426] hover:text-[#d4a03c] transition-colors"
                >
                  <Plus size={12} />
                  Tambah
                </button>
              </div>
              <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                {data.awards.map((award, i) => (
                  <div key={award.id} className="p-3 bg-[#f4efed]/30 rounded-lg space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-[#0f0b0a]/40">#{i + 1}</span>
                      <button
                        onClick={() => removeAward(i)}
                        className="text-[#0f0b0a]/20 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="col-span-2">
                        <label className="text-[9px] text-[#0f0b0a]/40">Judul</label>
                        <input
                          type="text"
                          value={award.title}
                          onChange={(e) => updateAward(i, "title", e.target.value)}
                          className="w-full px-2 py-1.5 text-xs border border-[#0f0b0a]/10 rounded focus:outline-none focus:border-[#ba8426]"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] text-[#0f0b0a]/40">Tahun</label>
                        <input
                          type="text"
                          value={award.year}
                          onChange={(e) => updateAward(i, "year", e.target.value)}
                          className="w-full px-2 py-1.5 text-xs border border-[#0f0b0a]/10 rounded focus:outline-none focus:border-[#ba8426]"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] text-[#0f0b0a]/40">Kategori</label>
                        <input
                          type="text"
                          value={award.category}
                          onChange={(e) => updateAward(i, "category", e.target.value)}
                          className="w-full px-2 py-1.5 text-xs border border-[#0f0b0a]/10 rounded focus:outline-none focus:border-[#ba8426]"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="text-[9px] text-[#0f0b0a]/40">Lokasi</label>
                        <input
                          type="text"
                          value={award.location}
                          onChange={(e) => updateAward(i, "location", e.target.value)}
                          className="w-full px-2 py-1.5 text-xs border border-[#0f0b0a]/10 rounded focus:outline-none focus:border-[#ba8426]"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── Actions ──────────────────────────────────────── */}
        <div className="flex items-center justify-between pt-4 border-t border-[#0f0b0a]/5">
          <button
            onClick={() => setData(defaults)}
            className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/40 hover:text-[#ba8426] transition-colors"
          >
            <RotateCcw size={14} />
            Reset ke Default
          </button>

          <div className="flex items-center gap-4">
            {message && <span className="text-xs text-[#0f0b0a]/60">{message}</span>}
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 bg-[#ba8426] hover:bg-[#d4a03c] text-white text-[11px] font-bold tracking-[0.1em] uppercase py-2.5 px-6 rounded-lg transition-all duration-300 disabled:opacity-50"
            >
              {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
              Simpan
            </button>
          </div>
        </div>
      </div>

      {/* Media Library Modal */}
      {mediaOpen && (
        <MediaLibrary
          open={true}
          onClose={() => setMediaOpen(null)}
          onSelect={(url) => {
            if (mediaOpen.target === "heroBg") {
              setData({ ...data, heroBackgroundImage: url });
            } else if (mediaOpen.target === "frameImage") {
              setData({ ...data, frameImageUrl: url });
            }
            setMediaOpen(null);
          }}
          title={mediaOpen.target === "heroBg" ? "Pilih Background Hero" : "Pilih Gambar Frame"}
          prefix="about/"
        />
      )}
    </div>
  );
}