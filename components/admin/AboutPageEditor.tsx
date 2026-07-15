"use client";

import { useState } from "react";
import { Save, RotateCcw, Loader2, ArrowLeft } from "lucide-react";
import ColorPicker from "@/components/admin/ColorPicker";
import FontSelector from "@/components/admin/FontSelector";
import {
  useLandingPageSection,
  useUpdateLandingPageSection,
} from "@/hooks/useAdminQueries";

interface AboutPageData {
  title: string;
  titleColor: string;
  titleFont: string;
  subtitle: string;
  subtitleColor: string;
  subtitleFont: string;
  body: string;
  bodyColor: string;
  bodyFont: string;
  imageUrl: string;
}

const defaults: AboutPageData = {
  title: "ABOUT US",
  titleColor: "#1a1a1a",
  titleFont: "font-serif",
  subtitle: "Our Story",
  subtitleColor: "#ba8426",
  subtitleFont: "font-sans",
  body: "Golden Yellow Tattoo is a premier tattoo studio...",
  bodyColor: "#1a1a1a",
  bodyFont: "font-sans",
  imageUrl: "",
};

interface Props {
  onBack?: () => void;
}

export default function AboutPageEditor({ onBack }: Props) {
  const [message, setMessage] = useState("");

  const { data: fetchedData, isLoading } = useLandingPageSection("page_about");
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
    try {
      await saveMutation.mutateAsync({ section: "page_about", data: data as unknown as Record<string, unknown> });
      setMessage("✅ About page berhasil disimpan");
    } catch {
      setMessage("❌ Gagal menyimpan");
    } finally {
      setTimeout(() => setMessage(""), 3000);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 size={24} className="animate-spin text-[#ba8426]" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {onBack && (
        <button onClick={onBack} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50 hover:text-[#ba8426] mb-6 transition-colors">
          <ArrowLeft size={14} /> Kembali ke Menu Appearance
        </button>
      )}
      <div className="bg-white rounded-xl border border-[#ba8426]/10 p-6 space-y-6">
        <h2 className="text-lg font-bold text-[#0f0b0a]">About Page</h2>

        {/* Title */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Judul</label>
          <input type="text" value={data.title} onChange={(e) => setData({ ...data, title: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
          <div className="flex gap-4">
            <ColorPicker value={data.titleColor} onChange={(v) => setData({ ...data, titleColor: v })} label="Warna" />
            <FontSelector value={data.titleFont} onChange={(v) => setData({ ...data, titleFont: v })} label="Font" />
          </div>
        </div>

        {/* Subtitle */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Sub Judul</label>
          <input type="text" value={data.subtitle} onChange={(e) => setData({ ...data, subtitle: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
          <div className="flex gap-4">
            <ColorPicker value={data.subtitleColor} onChange={(v) => setData({ ...data, subtitleColor: v })} label="Warna" />
            <FontSelector value={data.subtitleFont} onChange={(v) => setData({ ...data, subtitleFont: v })} label="Font" />
          </div>
        </div>

        {/* Body */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Konten</label>
          <textarea value={data.body} onChange={(e) => setData({ ...data, body: e.target.value })} rows={6} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426] resize-none" />
          <div className="flex gap-4">
            <ColorPicker value={data.bodyColor} onChange={(v) => setData({ ...data, bodyColor: v })} label="Warna" />
            <FontSelector value={data.bodyFont} onChange={(v) => setData({ ...data, bodyFont: v })} label="Font" />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-[#0f0b0a]/5">
          <button onClick={() => setData(defaults)} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/40 hover:text-[#ba8426] transition-colors">
            <RotateCcw size={14} /> Reset ke Default
          </button>
          <div className="flex items-center gap-4">
            {message && <span className="text-xs text-[#0f0b0a]/60">{message}</span>}
            <button onClick={handleSave} disabled={saveMutation.isPending} className="flex items-center gap-2 bg-[#ba8426] hover:bg-[#d4a03c] text-white text-[11px] font-bold tracking-[0.1em] uppercase py-2.5 px-6 rounded-lg transition-all duration-300 disabled:opacity-50">
              {saveMutation.isPending ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />} Simpan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}