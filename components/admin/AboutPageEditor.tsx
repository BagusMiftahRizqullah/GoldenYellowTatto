"use client";

import { useState } from "react";
import { Save, RotateCcw, Loader2, ArrowLeft, Plus, Trash2 } from "lucide-react";
import ColorPicker from "@/components/admin/ColorPicker";
import FontSelector from "@/components/admin/FontSelector";
import { useRouter } from "next/navigation";
import {
  useLandingPageSection,
  useUpdateLandingPageSection,
} from "@/hooks/useAdminQueries";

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
  frameImageUrl: string;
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
  ctaTitle: string;
  ctaTitleColor: string;
  ctaTitleFont: string;
  ctaDescription: string;
  ctaDescriptionColor: string;
  ctaDescriptionFont: string;
  ctaButtonText: string;
  ctaButtonLink: string;
  ctaSecondaryButtonText: string;
  ctaSecondaryButtonLink: string;
}

const defaults: AboutPageData = {
  heroBackgroundImage: "/hero-bg.webp",
  heroLabel: "The Story Behind the Ink",
  heroLabelColor: "#ba8426",
  heroLabelFont: "font-sans",
  heroHeading: "ABOUT US",
  heroHeadingColor: "#F5EFE6",
  heroHeadingFont: "font-serif",
  heroSubtitle: "Where passion, precision, and artistry converge to create timeless tattoos that tell your unique story.",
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
    "Golden Yellow Tattoo began in the middle of 2018...",
  ],
  storyQuote: "Long after the tattoo has healed, we hope the experience is what you'll remember most.",
  storyQuoteColor: "#1a1512",
  storyQuoteFont: "font-serif",
  awardsLabel: "Awards & Recognition",
  awardsLabelColor: "#ba8426",
  awardsLabelFont: "font-sans",
  awardsHeading1: "Honoring Years of",
  awardsHeading2: "Craftsmanship",
  awardsHeadingColor: "#F5EFE6",
  awardsHeadingFont: "font-serif",
  awardsDescription: "A collection of awards that reflects our passion for artistry...",
  awardsDescriptionColor: "#A89F91",
  awardsDescriptionFont: "font-sans",
  stats: [
    { value: 15, suffix: "+", label: "Awards & Recognitions" },
    { value: 10, suffix: "+", label: "Years of Experience" },
  ],
  awards: [
    { id: "1", title: "2nd Winner Greaser Party", year: "2015", location: "Jakarta, Indonesia", category: "Traditional" },
  ],
  ctaTitle: "Ready to Bring Your Vision to Life?",
  ctaTitleColor: "#F5EFE6",
  ctaTitleFont: "font-serif",
  ctaDescription: "Whether you already have a design or are starting with just an idea, our artists are here to create a tattoo that's uniquely yours.",
  ctaDescriptionColor: "#A89F91",
  ctaDescriptionFont: "font-sans",
  ctaButtonText: "Book Your Session",
  ctaButtonLink: "/booking",
  ctaSecondaryButtonText: "View Our Portfolio",
  ctaSecondaryButtonLink: "/portfolio",
};

interface Props {
  onBack?: () => void;
}

export default function AboutPageEditor({ onBack }: Props) {
  const [message, setMessage] = useState("");

  const { data: fetchedData, isLoading } = useLandingPageSection("page_about");
  const [isSaving, setIsSaving] = useState(false);
  const router = useRouter();

  const saveMutation = useUpdateLandingPageSection();

  const resolvedData: AboutPageData = { ...defaults, ...(fetchedData as Partial<AboutPageData>) };
  const [data, setData] = useState<AboutPageData>(resolvedData);

  const [initialized, setInitialized] = useState(false);
  if (!initialized && fetchedData) {
    setInitialized(true);
    setData({ ...defaults, ...(fetchedData as Partial<AboutPageData>) });
  }

  const handleSave = async () => {
    setMessage("");
    setIsSaving(true);
    try {
      await saveMutation.mutateAsync({ section: "page_about", data: data as unknown as Record<string, unknown> });
      setMessage("✅ About page saved successfully");
    } catch {
      setMessage("❌ Failed to save");
    } finally {
            setIsSaving(false);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const updateParagraph = (index: number, value: string) => {
    const copy = [...data.storyParagraphs];
    copy[index] = value;
    setData({ ...data, storyParagraphs: copy });
  };

  const addParagraph = () => {
    setData({ ...data, storyParagraphs: [...data.storyParagraphs, ""] });
  };

  const removeParagraph = (index: number) => {
    const copy = data.storyParagraphs.filter((_, i) => i !== index);
    setData({ ...data, storyParagraphs: copy });
  };

  const updateStat = (index: number, field: keyof StatItem, value: string | number) => {
    const copy = [...data.stats];
    copy[index] = { ...copy[index], [field]: field === "value" ? Number(value) : value };
    setData({ ...data, stats: copy });
  };

  const addStat = () => {
    setData({ ...data, stats: [...data.stats, { value: 0, suffix: "", label: "" }] });
  };

  const removeStat = (index: number) => {
    const copy = data.stats.filter((_, i) => i !== index);
    setData({ ...data, stats: copy });
  };

  const updateAward = (index: number, field: keyof AwardItem, value: string) => {
    const copy = [...data.awards];
    copy[index] = { ...copy[index], [field]: value };
    setData({ ...data, awards: copy });
  };

  const addAward = () => {
    setData({ ...data, awards: [...data.awards, { id: String(Date.now()), title: "", year: "", location: "", category: "" }] });
  };

  const removeAward = (index: number) => {
    const copy = data.awards.filter((_, i) => i !== index);
    setData({ ...data, awards: copy });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 size={24} className="animate-spin text-[#ba8426]" />
      </div>
    );
  }

  const SectionHeader = ({ title }: { title: string }) => (
    <h3 className="text-sm font-bold text-[#0f0b0a] border-b border-[#ba8426]/10 pb-2 mb-4">{title}</h3>
  );

  const FieldGroup = ({ label, value, onChange, colorValue, onColorChange, fontValue, onFontChange }: {
    label: string;
    value: string;
    onChange: (v: string) => void;
    colorValue: string;
    onColorChange: (v: string) => void;
    fontValue: string;
    onFontChange: (v: string) => void;
  }) => (
    <div className="space-y-2">
      <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">{label}</label>
      <input type="text" value={value} onChange={(e) => onChange(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
      <div className="flex gap-4">
        <ColorPicker value={colorValue} onChange={onColorChange} label="Color" />
        <FontSelector value={fontValue} onChange={onFontChange} label="Font" />
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto">
      {onBack && (
        <button onClick={onBack} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50 hover:text-[#ba8426] mb-6 transition-colors">
          <ArrowLeft size={14} /> Back to the Appearance menu
        </button>
      )}
      <div className="bg-white rounded-xl border border-[#ba8426]/10 p-6 space-y-8">
        <h2 className="text-lg font-bold text-[#0f0b0a]">About Page</h2>

        {/* ── Hero Section ── */}
        <div className="space-y-4">
          <SectionHeader title="🖼️ Hero Section" />
          <FieldGroup label="Background Image URL" value={data.heroBackgroundImage} onChange={(v) => setData({ ...data, heroBackgroundImage: v })} colorValue="" onColorChange={() => {}} fontValue="" onFontChange={() => {}} />
          <div className="flex gap-4">
            <div className="flex-1">
              <ColorPicker value={data.heroBackgroundImage} onChange={(v) => setData({ ...data, heroBackgroundImage: v })} label="Background (URL only; ignore color)" />
            </div>
          </div>
          <FieldGroup label="Label" value={data.heroLabel} onChange={(v) => setData({ ...data, heroLabel: v })} colorValue={data.heroLabelColor} onColorChange={(v) => setData({ ...data, heroLabelColor: v })} fontValue={data.heroLabelFont} onFontChange={(v) => setData({ ...data, heroLabelFont: v })} />
          <FieldGroup label="Heading" value={data.heroHeading} onChange={(v) => setData({ ...data, heroHeading: v })} colorValue={data.heroHeadingColor} onColorChange={(v) => setData({ ...data, heroHeadingColor: v })} fontValue={data.heroHeadingFont} onFontChange={(v) => setData({ ...data, heroHeadingFont: v })} />
          <FieldGroup label="Subtitle" value={data.heroSubtitle} onChange={(v) => setData({ ...data, heroSubtitle: v })} colorValue={data.heroSubtitleColor} onColorChange={(v) => setData({ ...data, heroSubtitleColor: v })} fontValue={data.heroSubtitleFont} onFontChange={(v) => setData({ ...data, heroSubtitleFont: v })} />
        </div>

        {/* ── Frame Image ── */}
        <div className="space-y-4">
          <SectionHeader title="🖼️ Frame Image" />
          <div className="space-y-2">
            <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Frame Image URL</label>
            <input type="text" value={data.frameImageUrl} onChange={(e) => setData({ ...data, frameImageUrl: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
          </div>
        </div>

        {/* ── Story Section ── */}
        <div className="space-y-4">
          <SectionHeader title="📖 Story Section" />
          <FieldGroup label="Label" value={data.storyLabel} onChange={(v) => setData({ ...data, storyLabel: v })} colorValue={data.storyLabelColor} onColorChange={(v) => setData({ ...data, storyLabelColor: v })} fontValue={data.storyLabelFont} onFontChange={(v) => setData({ ...data, storyLabelFont: v })} />
          <div className="space-y-2">
            <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Heading Line 1</label>
            <input type="text" value={data.storyHeading1} onChange={(e) => setData({ ...data, storyHeading1: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
          </div>
          <div className="space-y-2">
            <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Heading Line 2 (gold)</label>
            <input type="text" value={data.storyHeading2} onChange={(e) => setData({ ...data, storyHeading2: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
          </div>
          <div className="flex gap-4">
            <ColorPicker value={data.storyHeadingColor} onChange={(v) => setData({ ...data, storyHeadingColor: v })} label="Heading Color" />
            <FontSelector value={data.storyHeadingFont} onChange={(v) => setData({ ...data, storyHeadingFont: v })} label="Font Heading" />
          </div>

          {/* Paragraphs */}
          <div className="space-y-3">
            <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Paragraf</label>
            {data.storyParagraphs.map((p, i) => (
              <div key={i} className="flex gap-2">
                <textarea
                  value={p}
                  onChange={(e) => updateParagraph(i, e.target.value)}
                  rows={3}
                  className="flex-1 px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426] resize-none"
                />
                <button onClick={() => removeParagraph(i)} className="self-start p-1.5 text-red-400 hover:text-red-600 transition-colors">
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
            <button onClick={addParagraph} className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.1em] uppercase text-[#ba8426] hover:text-[#d4a03c] transition-colors">
              <Plus size={14} /> Add Paragraph
            </button>
          </div>

          <FieldGroup label="Quote" value={data.storyQuote} onChange={(v) => setData({ ...data, storyQuote: v })} colorValue={data.storyQuoteColor} onColorChange={(v) => setData({ ...data, storyQuoteColor: v })} fontValue={data.storyQuoteFont} onFontChange={(v) => setData({ ...data, storyQuoteFont: v })} />
        </div>

        {/* ── Awards Section ── */}
        <div className="space-y-4">
          <SectionHeader title="🏆 Awards Section" />
          <FieldGroup label="Label" value={data.awardsLabel} onChange={(v) => setData({ ...data, awardsLabel: v })} colorValue={data.awardsLabelColor} onColorChange={(v) => setData({ ...data, awardsLabelColor: v })} fontValue={data.awardsLabelFont} onFontChange={(v) => setData({ ...data, awardsLabelFont: v })} />
          <div className="space-y-2">
            <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Heading Line 1</label>
            <input type="text" value={data.awardsHeading1} onChange={(e) => setData({ ...data, awardsHeading1: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
          </div>
          <div className="space-y-2">
            <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Heading Line 2 (gold)</label>
            <input type="text" value={data.awardsHeading2} onChange={(e) => setData({ ...data, awardsHeading2: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
          </div>
          <div className="flex gap-4">
            <ColorPicker value={data.awardsHeadingColor} onChange={(v) => setData({ ...data, awardsHeadingColor: v })} label="Heading Color" />
            <FontSelector value={data.awardsHeadingFont} onChange={(v) => setData({ ...data, awardsHeadingFont: v })} label="Font Heading" />
          </div>
          <FieldGroup label="Description" value={data.awardsDescription} onChange={(v) => setData({ ...data, awardsDescription: v })} colorValue={data.awardsDescriptionColor} onColorChange={(v) => setData({ ...data, awardsDescriptionColor: v })} fontValue={data.awardsDescriptionFont} onFontChange={(v) => setData({ ...data, awardsDescriptionFont: v })} />

          {/* Stats */}
          <div className="space-y-3">
            <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Statistik</label>
            {data.stats.map((stat, i) => (
              <div key={i} className="flex gap-2 items-start">
                <input
                  type="number"
                  value={stat.value}
                  onChange={(e) => updateStat(i, "value", e.target.value)}
                  placeholder="Value"
                  className="w-20 px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
                />
                <input
                  type="text"
                  value={stat.suffix}
                  onChange={(e) => updateStat(i, "suffix", e.target.value)}
                  placeholder="Suffix (+)"
                  className="w-20 px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
                />
                <input
                  type="text"
                  value={stat.label}
                  onChange={(e) => updateStat(i, "label", e.target.value)}
                  placeholder="Label"
                  className="flex-1 px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
                />
                <button onClick={() => removeStat(i)} className="p-1.5 text-red-400 hover:text-red-600 transition-colors">
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
            <button onClick={addStat} className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.1em] uppercase text-[#ba8426] hover:text-[#d4a03c] transition-colors">
              <Plus size={14} /> Add Statistic
            </button>
          </div>

          {/* Awards List */}
          <div className="space-y-3">
            <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Awards</label>
            {data.awards.map((award, i) => (
              <div key={award.id} className="grid grid-cols-4 gap-2 items-start p-3 border border-[#0f0b0a]/5 rounded-lg">
                <input
                  type="text"
                  value={award.title}
                  onChange={(e) => updateAward(i, "title", e.target.value)}
                  placeholder="Title"
                  className="col-span-4 px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
                />
                <input
                  type="text"
                  value={award.year}
                  onChange={(e) => updateAward(i, "year", e.target.value)}
                  placeholder="Tahun"
                  className="px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
                />
                <input
                  type="text"
                  value={award.location}
                  onChange={(e) => updateAward(i, "location", e.target.value)}
                  placeholder="Location"
                  className="px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
                />
                <input
                  type="text"
                  value={award.category}
                  onChange={(e) => updateAward(i, "category", e.target.value)}
                  placeholder="Category"
                  className="px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
                />
                <button onClick={() => removeAward(i)} className="col-span-4 flex items-center gap-1 text-[11px] text-red-400 hover:text-red-600 transition-colors">
                  <Trash2 size={12} /> Delete
                </button>
              </div>
            ))}
            <button onClick={addAward} className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.1em] uppercase text-[#ba8426] hover:text-[#d4a03c] transition-colors">
              <Plus size={14} /> Add Award
            </button>
          </div>
        </div>

        {/* ── CTA Section ── */}
        <div className="space-y-4">
          <SectionHeader title="📣 CTA Section" />
          <FieldGroup label="Title" value={data.ctaTitle} onChange={(v) => setData({ ...data, ctaTitle: v })} colorValue={data.ctaTitleColor} onColorChange={(v) => setData({ ...data, ctaTitleColor: v })} fontValue={data.ctaTitleFont} onFontChange={(v) => setData({ ...data, ctaTitleFont: v })} />
          <FieldGroup label="Description" value={data.ctaDescription} onChange={(v) => setData({ ...data, ctaDescription: v })} colorValue={data.ctaDescriptionColor} onColorChange={(v) => setData({ ...data, ctaDescriptionColor: v })} fontValue={data.ctaDescriptionFont} onFontChange={(v) => setData({ ...data, ctaDescriptionFont: v })} />
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Primary Button Text</label>
              <input type="text" value={data.ctaButtonText} onChange={(e) => setData({ ...data, ctaButtonText: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Primary Button Link</label>
              <input type="text" value={data.ctaButtonLink} onChange={(e) => setData({ ...data, ctaButtonLink: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Secondary Button Text</label>
              <input type="text" value={data.ctaSecondaryButtonText} onChange={(e) => setData({ ...data, ctaSecondaryButtonText: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Secondary Button Link</label>
              <input type="text" value={data.ctaSecondaryButtonLink} onChange={(e) => setData({ ...data, ctaSecondaryButtonLink: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-[#0f0b0a]/5">
          <button onClick={() => setData(defaults)} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/40 hover:text-[#ba8426] transition-colors">
            <RotateCcw size={14} /> Reset to Default
          </button>
          <div className="flex items-center gap-4">
            {message && <span className="text-xs text-[#0f0b0a]/60">{message}</span>}
            <button onClick={handleSave} disabled={isSaving} className="flex items-center gap-2 bg-[#ba8426] hover:bg-[#d4a03c] text-white text-[11px] font-bold tracking-[0.1em] uppercase py-2.5 px-6 rounded-lg transition-all duration-300 disabled:opacity-50">
              {isSaving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />} Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
