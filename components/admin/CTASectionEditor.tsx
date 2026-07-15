"use client";

import { useState } from "react";
import { Save, RotateCcw, Loader2, ArrowLeft } from "lucide-react";
import ColorPicker from "@/components/admin/ColorPicker";
import FontSelector from "@/components/admin/FontSelector";
import {
  useLandingPageSection,
  useUpdateLandingPageSection,
} from "@/hooks/useAdminQueries";

interface CTAData {
  title: string;
  titleColor: string;
  titleFont: string;
  description: string;
  descriptionColor: string;
  descriptionFont: string;
  linkText: string;
  linkUrl: string;
  bgColor: string;
}

const defaults: CTAData = {
  title: "READY TO START YOUR JOURNEY?",
  titleColor: "#1a1a1a",
  titleFont: "font-serif",
  description:
    "Book your consultation today and let us bring your vision to life.",
  descriptionColor: "#1a1a1a",
  descriptionFont: "font-sans",
  linkText: "INQUIRE NOW",
  linkUrl: "/contact",
  bgColor: "#f9f9f9",
};

interface Props {
  onBack?: () => void;
}

export default function CTASectionEditor({ onBack }: Props) {
  const [message, setMessage] = useState("");

  const { data: fetchedData, isLoading } = useLandingPageSection("cta");
  const saveMutation = useUpdateLandingPageSection();

  const resolvedData: CTAData = { ...defaults, ...(fetchedData as Partial<CTAData>) };
  const [data, setData] = useState<CTAData>(resolvedData);

  const [initialized, setInitialized] = useState(false);
  if (!initialized && fetchedData) {
    setInitialized(true);
    setData({ ...defaults, ...(fetchedData as Partial<CTAData>) });
  }

  const handleSave = async () => {
    setMessage("");
    try {
      await saveMutation.mutateAsync({ section: "cta", data: data as unknown as Record<string, unknown> });
      setMessage("✅ CTA berhasil disimpan");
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
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50 hover:text-[#ba8426] mb-6 transition-colors"
        >
          <ArrowLeft size={14} />
          Kembali ke Menu Appearance
        </button>
      )}

      <div className="bg-white rounded-xl border border-[#ba8426]/10 p-6 space-y-6">
        <h2 className="text-lg font-bold text-[#0f0b0a]">CTA Section</h2>

        {/* Title */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Judul</label>
          <input
            type="text"
            value={data.title}
            onChange={(e) => setData({ ...data, title: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
          />
          <div className="flex gap-4">
            <ColorPicker value={data.titleColor} onChange={(v) => setData({ ...data, titleColor: v })} label="Warna" />
            <FontSelector value={data.titleFont} onChange={(v) => setData({ ...data, titleFont: v })} label="Font" />
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Deskripsi</label>
          <textarea
            value={data.description}
            onChange={(e) => setData({ ...data, description: e.target.value })}
            rows={3}
            className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426] resize-none"
          />
          <div className="flex gap-4">
            <ColorPicker value={data.descriptionColor} onChange={(v) => setData({ ...data, descriptionColor: v })} label="Warna" />
            <FontSelector value={data.descriptionFont} onChange={(v) => setData({ ...data, descriptionFont: v })} label="Font" />
          </div>
        </div>

        {/* Link */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Teks Tombol</label>
            <input
              type="text"
              value={data.linkText}
              onChange={(e) => setData({ ...data, linkText: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">URL Tombol</label>
            <input
              type="text"
              value={data.linkUrl}
              onChange={(e) => setData({ ...data, linkUrl: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
            />
          </div>
        </div>

        {/* Background */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Background Color</label>
          <ColorPicker value={data.bgColor} onChange={(v) => setData({ ...data, bgColor: v })} label="Warna" />
        </div>

        {/* Actions */}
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
              disabled={saveMutation.isPending}
              className="flex items-center gap-2 bg-[#ba8426] hover:bg-[#d4a03c] text-white text-[11px] font-bold tracking-[0.1em] uppercase py-2.5 px-6 rounded-lg transition-all duration-300 disabled:opacity-50"
            >
              {saveMutation.isPending ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Save size={14} />
              )}
              Simpan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}