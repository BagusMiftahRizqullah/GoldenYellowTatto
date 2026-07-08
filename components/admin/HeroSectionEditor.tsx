"use client";

import { useState, useEffect } from "react";
import {
  Save,
  RotateCcw,
  Loader2,
  Image as ImageIcon,
  Video,
  Upload,
} from "lucide-react";
import MediaLibrary from "@/components/admin/MediaLibrary";

interface HeroData {
  backgroundType: string;
  backgroundVideo: string;
  backgroundImage: string;
  label: string;
  headingLine1: string;
  headingLine2: string;
  descriptionLine1: string;
  descriptionLine2: string;
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText: string;
  secondaryButtonLink: string;
}

const defaultHero: HeroData = {
  backgroundType: "video",
  backgroundVideo: "/hero-video.mp4",
  backgroundImage: "/hero-bg.webp",
  label: "MORE THAN INK",
  headingLine1: "TIMELESS ART,",
  headingLine2: "MADE FOR YOU.",
  descriptionLine1: "Custom tattoos with meaning, precision, and care.",
  descriptionLine2: "Every piece is unique—just like you.",
  primaryButtonText: "Book Consultation",
  primaryButtonLink: "/booking",
  secondaryButtonText: "View Portofolio",
  secondaryButtonLink: "/portfolio",
};

export default function HeroSectionEditor() {
  const [hero, setHero] = useState<HeroData>(defaultHero);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [mediaTarget, setMediaTarget] = useState<
    "backgroundImage" | "backgroundVideo" | null
  >(null);

  useEffect(() => {
    fetchHero();
  }, []);

  const fetchHero = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/landing-page/hero");
      const data = await res.json();
      setHero(data);
    } catch {
      setHero(defaultHero);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/landing-page/hero", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(hero),
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: "Hero section berhasil disimpan!" });
      } else {
        setMessage({
          type: "error",
          text: data.error || "Gagal menyimpan",
        });
      }
    } catch {
      setMessage({ type: "error", text: "Gagal menyimpan data" });
    } finally {
      setSaving(false);
      setTimeout(() => setMessage(null), 3000);
    }
  };

  const handleReset = () => {
    setHero(defaultHero);
  };

  const updateHero = (field: keyof HeroData, value: string) => {
    setHero((prev) => ({ ...prev, [field]: value }));
  };

  const handleMediaSelect = (url: string) => {
    if (mediaTarget) {
      updateHero(mediaTarget, url);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-[#ba8426]" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Message */}
      {message && (
        <div
          className={`mb-6 px-4 py-3 rounded-lg text-sm font-medium ${
            message.type === "success"
              ? "bg-green-50 text-green-700 border border-green-200"
              : "bg-red-50 text-red-700 border border-red-200"
          }`}
        >
          {message.text}
        </div>
      )}


      {/* Hero Section Editor */}
      <div className="bg-white rounded-xl border border-[#ba8426]/10 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-[#ba8426]/10 bg-[#0f0b0a] flex items-center gap-2">
          <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#ba8426]">
            Hero Section Settings
          </span>
        </div>

        <div className="p-6 space-y-6">
          {/* Background Type */}
          <div>
            <label className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/60 mb-2">
              Tipe Background
            </label>
            <div className="flex gap-3">
              <button
                onClick={() => updateHero("backgroundType", "video")}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border text-xs font-medium transition-all ${
                  hero.backgroundType === "video"
                    ? "bg-[#ba8426]/10 border-[#ba8426] text-[#ba8426]"
                    : "border-[#0f0b0a]/10 text-[#0f0b0a]/60 hover:border-[#ba8426]/40"
                }`}
              >
                <Video size={14} />
                Video
              </button>
              <button
                onClick={() => updateHero("backgroundType", "image")}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border text-xs font-medium transition-all ${
                  hero.backgroundType === "image"
                    ? "bg-[#ba8426]/10 border-[#ba8426] text-[#ba8426]"
                    : "border-[#0f0b0a]/10 text-[#0f0b0a]/60 hover:border-[#ba8426]/40"
                }`}
              >
                <ImageIcon size={14} />
                Image
              </button>
            </div>
          </div>

          {/* Background Video URL (hanya jika tipe video) */}
          {hero.backgroundType === "video" && (
            <div>
              <label className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/60 mb-2">
                URL Background Video
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={hero.backgroundVideo}
                  onChange={(e) => updateHero("backgroundVideo", e.target.value)}
                  placeholder="/hero-video.mp4"
                  className="flex-1 px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-sm text-[#0f0b0a] placeholder:text-[#0f0b0a]/30 focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426]/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => {
                    setMediaTarget("backgroundVideo");
                    setMediaOpen(true);
                  }}
                  className="flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-[11px] font-bold text-[#0f0b0a]/60 hover:text-[#ba8426] hover:border-[#ba8426]/40 transition-all shrink-0"
                >
                  <Upload size={14} />
                  Browse
                </button>
              </div>
            </div>
          )}

          {/* Background Image / Poster */}
          <div>
            <label className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/60 mb-2">
              Background Image / Poster
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={hero.backgroundImage}
                onChange={(e) => updateHero("backgroundImage", e.target.value)}
                placeholder="/hero-bg.webp"
                className="flex-1 px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-sm text-[#0f0b0a] placeholder:text-[#0f0b0a]/30 focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426]/20 transition-all"
              />
              <button
                type="button"
                onClick={() => {
                  setMediaTarget("backgroundImage");
                  setMediaOpen(true);
                }}
                className="flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-[11px] font-bold text-[#0f0b0a]/60 hover:text-[#ba8426] hover:border-[#ba8426]/40 transition-all shrink-0"
              >
                <Upload size={14} />
                Browse
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-[#ba8426]/10" />

          {/* Label */}
          <div>
            <label className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/60 mb-2">
              Label / Tagline Kecil
            </label>
            <input
              type="text"
              value={hero.label}
              onChange={(e) => updateHero("label", e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-sm text-[#0f0b0a] focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426]/20 transition-all"
            />
          </div>

          {/* Heading */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/60 mb-2">
                Heading Baris 1
              </label>
              <input
                type="text"
                value={hero.headingLine1}
                onChange={(e) => updateHero("headingLine1", e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-sm text-[#0f0b0a] focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426]/20 transition-all"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/60 mb-2">
                Heading Baris 2
              </label>
              <input
                type="text"
                value={hero.headingLine2}
                onChange={(e) => updateHero("headingLine2", e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-sm text-[#0f0b0a] focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426]/20 transition-all"
              />
            </div>
          </div>

          {/* Description */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/60 mb-2">
                Deskripsi Baris 1
              </label>
              <input
                type="text"
                value={hero.descriptionLine1}
                onChange={(e) => updateHero("descriptionLine1", e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-sm text-[#0f0b0a] focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426]/20 transition-all"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/60 mb-2">
                Deskripsi Baris 2
              </label>
              <input
                type="text"
                value={hero.descriptionLine2}
                onChange={(e) => updateHero("descriptionLine2", e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-sm text-[#0f0b0a] focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426]/20 transition-all"
              />
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-[#ba8426]/10" />

          {/* Primary Button */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/60 mb-2">
                Teks Tombol Utama
              </label>
              <input
                type="text"
                value={hero.primaryButtonText}
                onChange={(e) =>
                  updateHero("primaryButtonText", e.target.value)
                }
                className="w-full px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-sm text-[#0f0b0a] focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426]/20 transition-all"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/60 mb-2">
                Link Tombol Utama
              </label>
              <input
                type="text"
                value={hero.primaryButtonLink}
                onChange={(e) =>
                  updateHero("primaryButtonLink", e.target.value)
                }
                className="w-full px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-sm text-[#0f0b0a] focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426]/20 transition-all"
              />
            </div>
          </div>

          {/* Secondary Button */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/60 mb-2">
                Teks Tombol Kedua
              </label>
              <input
                type="text"
                value={hero.secondaryButtonText}
                onChange={(e) =>
                  updateHero("secondaryButtonText", e.target.value)
                }
                className="w-full px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-sm text-[#0f0b0a] focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426]/20 transition-all"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/60 mb-2">
                Link Tombol Kedua
              </label>
              <input
                type="text"
                value={hero.secondaryButtonLink}
                onChange={(e) =>
                  updateHero("secondaryButtonLink", e.target.value)
                }
                className="w-full px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-sm text-[#0f0b0a] focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426]/20 transition-all"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-4 border-t border-[#ba8426]/10">
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 bg-[#ba8426] hover:bg-[#d4a03c] text-white text-[11px] font-bold tracking-[0.1em] uppercase px-6 py-2.5 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Save size={14} />
              )}
              {saving ? "Menyimpan..." : "Simpan"}
            </button>
            <button
              onClick={handleReset}
              disabled={saving}
              className="flex items-center gap-2 border border-[#0f0b0a]/10 hover:border-[#ba8426]/40 text-[#0f0b0a]/60 hover:text-[#ba8426] text-[11px] font-bold tracking-[0.1em] uppercase px-6 py-2.5 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RotateCcw size={14} />
              Reset Default
            </button>
          </div>
        </div>
      </div>

      {/* Media Library Modal */}
      <MediaLibrary
        open={mediaOpen}
        onClose={() => setMediaOpen(false)}
        onSelect={handleMediaSelect}
        title="Pilih Background"
        prefix="landing/"
      />
    </div>
  );
}