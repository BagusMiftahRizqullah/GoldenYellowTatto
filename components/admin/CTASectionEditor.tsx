"use client";

import { useState, useEffect } from "react";
import { Save, RotateCcw, Loader2, ArrowLeft, Upload } from "lucide-react";
import ColorPicker from "@/components/admin/ColorPicker";
import FontSelector from "@/components/admin/FontSelector";
import MediaLibrary from "@/components/admin/MediaLibrary";

interface CTAData {
  title: string;
  titleColor: string;
  titleFont: string;
  description: string;
  descriptionColor: string;
  descriptionFont: string;
  buttonText: string;
  buttonLink: string;
  backgroundImage: string;
  backgroundColor: string;
}

const defaultCTA: CTAData = {
  title: "READY TO GET INKED?",
  titleColor: "#ede8e1",
  titleFont: "font-serif",
  description: "Let's create something timeless together.",
  descriptionColor: "#9ca3af",
  descriptionFont: "font-sans",
  buttonText: "BOOK CONSULTATION",
  buttonLink: "/booking",
  backgroundImage: "/about-us.webp",
  backgroundColor: "#2a2a2a",
};

interface CTASectionEditorProps {
  onBack?: () => void;
}

export default function CTASectionEditor({ onBack }: CTASectionEditorProps) {
  const [data, setData] = useState<CTAData>(defaultCTA);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [mediaOpen, setMediaOpen] = useState(false);

  useEffect(() => {
    fetch("/api/admin/landing-page/cta")
      .then((res) => res.json())
      .then((json) => setData({ ...defaultCTA, ...json }))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch("/api/admin/landing-page/cta", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setMessage("✅ CTA banner berhasil disimpan");
      } else {
        setMessage("❌ Gagal menyimpan");
      }
    } catch {
      setMessage("❌ Gagal menyimpan");
    } finally {
      setSaving(false);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const handleReset = () => {
    setData(defaultCTA);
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
        <h2 className="text-lg font-bold text-[#0f0b0a]">CTA Banner</h2>

        {/* Title */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">
            Judul
          </label>
          <input
            type="text"
            value={data.title}
            onChange={(e) => setData({ ...data, title: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
          />
          <div className="flex gap-4">
            <ColorPicker
              value={data.titleColor}
              onChange={(v) => setData({ ...data, titleColor: v })}
              label="Warna"
            />
            <FontSelector
              value={data.titleFont}
              onChange={(v) => setData({ ...data, titleFont: v })}
              label="Font"
            />
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">
            Deskripsi
          </label>
          <textarea
            value={data.description}
            onChange={(e) => setData({ ...data, description: e.target.value })}
            rows={2}
            className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
          />
          <div className="flex gap-4">
            <ColorPicker
              value={data.descriptionColor}
              onChange={(v) => setData({ ...data, descriptionColor: v })}
              label="Warna"
            />
            <FontSelector
              value={data.descriptionFont}
              onChange={(v) => setData({ ...data, descriptionFont: v })}
              label="Font"
            />
          </div>
        </div>

        {/* Button */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">
              Teks Tombol
            </label>
            <input
              type="text"
              value={data.buttonText}
              onChange={(e) => setData({ ...data, buttonText: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">
              Link Tombol
            </label>
            <input
              type="text"
              value={data.buttonLink}
              onChange={(e) => setData({ ...data, buttonLink: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
            />
          </div>
        </div>

        {/* Background */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">
              Background Image URL
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={data.backgroundImage}
                onChange={(e) => setData({ ...data, backgroundImage: e.target.value })}
                className="flex-1 px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
              />
              <button
                type="button"
                onClick={() => setMediaOpen(true)}
                className="flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-[11px] font-bold text-[#0f0b0a]/60 hover:text-[#ba8426] hover:border-[#ba8426]/40 transition-all shrink-0"
              >
                <Upload size={14} />
                Browse
              </button>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">
              Background Color
            </label>
            <ColorPicker
              value={data.backgroundColor}
              onChange={(v) => setData({ ...data, backgroundColor: v })}
              label="Warna"
            />
          </div>
        </div>

        {/* Preview */}
        <div
          className="rounded-lg p-6 text-center"
          style={{ backgroundColor: data.backgroundColor }}
        >
          <h3 className="text-2xl font-bold" style={{ color: data.titleColor }}>
            {data.title}
          </h3>
          <p className="text-sm mt-2" style={{ color: data.descriptionColor }}>
            {data.description}
          </p>
          <span className="inline-block mt-4 px-6 py-2 bg-[#ba8426] text-white text-xs font-bold uppercase">
            {data.buttonText}
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-[#0f0b0a]/5">
          <button
            onClick={handleReset}
            className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/40 hover:text-[#ba8426] transition-colors"
          >
            <RotateCcw size={14} />
            Reset ke Default
          </button>

          <div className="flex items-center gap-4">
            {message && (
              <span className="text-xs text-[#0f0b0a]/60">{message}</span>
            )}
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 bg-[#ba8426] hover:bg-[#d4a03c] text-white text-[11px] font-bold tracking-[0.1em] uppercase py-2.5 px-6 rounded-lg transition-all duration-300 disabled:opacity-50"
            >
              {saving ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Save size={14} />
              )}
              Simpan
            </button>
          </div>
        </div>
      </div>

      <MediaLibrary
        open={mediaOpen}
        onClose={() => setMediaOpen(false)}
        onSelect={(url) => setData({ ...data, backgroundImage: url })}
        title="Pilih Background CTA"
        prefix="cta/"
      />
    </div>
  );
}
