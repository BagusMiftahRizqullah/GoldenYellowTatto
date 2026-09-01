"use client";

import { useState, useEffect } from "react";
import { Save, RotateCcw, Loader2, Upload, X } from "lucide-react";
import MediaLibrary from "@/components/admin/MediaLibrary";
import ColorPicker from "@/components/admin/ColorPicker";
import FontSelector from "@/components/admin/FontSelector";
import { toProxyUrl } from "@/lib/media-utils";
import { useRouter } from "next/navigation";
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
  bgImagePath: string;
}

const defaults: CTAData = {
  title: "READY TO GET INKED?",
  titleColor: "#ede8e1",
  titleFont: "font-serif",
  description: "Let's create something timeless together.",
  descriptionColor: "#9ca3af",
  descriptionFont: "font-sans",
  linkText: "BOOK CONSULTATION",
  linkUrl: "/contact",
  bgColor: "#2a2a2a",
  bgImagePath: "",
};

interface Props {
  onBack?: () => void;
}

export default function CTASectionEditor({ onBack }: Props) {
  const { data, isLoading } = useLandingPageSection("cta");
  const [isSaving, setIsSaving] = useState(false);
  const router = useRouter();

  const saveMutation = useUpdateLandingPageSection();

  const [cta, setCta] = useState<CTAData>(defaults);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [initialized, setInitialized] = useState(false);

  // ── Init dari data tersimpan ──────────────────────────
  useEffect(() => {
    if (data && !initialized) {
      const d = data as Record<string, string>;
      setCta({
        title: d?.title ?? defaults.title,
        titleColor: d?.titleColor ?? defaults.titleColor,
        titleFont: d?.titleFont ?? defaults.titleFont,
        description: d?.description ?? defaults.description,
        descriptionColor: d?.descriptionColor ?? defaults.descriptionColor,
        descriptionFont: d?.descriptionFont ?? defaults.descriptionFont,
        linkText: d?.linkText ?? defaults.linkText,
        linkUrl: d?.linkUrl ?? defaults.linkUrl,
        bgColor: d?.bgColor ?? defaults.bgColor,
        bgImagePath: d?.bgImagePath ?? "",
      });
      setInitialized(true);
    }
  }, [data, initialized]);

  const updateCta = (field: keyof CTAData, value: string) => {
    setCta((prev) => ({ ...prev, [field]: value }));
  };

  const handleMediaSelect = (url: string) => {
    updateCta("bgImagePath", url);
  };

  const handleSave = async () => {
    setMessage(null);
    setIsSaving(true);
    try {
      await saveMutation.mutateAsync({ section: "cta", data: cta as unknown as Record<string, unknown> });
      setMessage({ type: "success", text: "CTA section saved successfully!" });
      router.refresh();
    } catch {
      setMessage({ type: "error", text: "Failed to save data" });
    } finally {
            setIsSaving(false);
      setTimeout(() => setMessage(null), 3000);
    }
  };

  const handleReset = () => {
    setCta(defaults);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 size={24} className="animate-spin text-[#ba8426]" />
      </div>
    );
  }

  const bgPreviewUrl = toProxyUrl(cta.bgImagePath);

  return (
    <div className="max-w-3xl mx-auto">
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

      {/* CTA Section Editor */}
      <div className="bg-white rounded-xl border border-[#ba8426]/10 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-[#ba8426]/10 bg-[#0f0b0a] flex items-center gap-2">
          <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#ba8426]">
            CTA Section Settings
          </span>
        </div>

        <div className="p-6 space-y-6">
          {/* Background Image */}
          <div>
            <label className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/60 mb-2">
              Background Image
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={cta.bgImagePath}
                onChange={(e) => updateCta("bgImagePath", e.target.value)}
                placeholder="/about-us.webp"
                className="flex-1 px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-sm text-[#0f0b0a] placeholder:text-[#0f0b0a]/30 focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426]/20 transition-all"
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
            {/* Preview Background Image */}
            {bgPreviewUrl && (
              <div className="mt-3 relative rounded-lg overflow-hidden border border-[#ba8426]/20">
                <img
                  src={bgPreviewUrl}
                  alt="Preview background"
                  width={800}
                  height={128}
                  className="w-full h-32 object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <button
                  onClick={() => updateCta("bgImagePath", "")}
                  className="absolute top-2 right-2 bg-black/60 hover:bg-black/80 text-white p-1.5 rounded-full transition-colors cursor-pointer"
                >
                  <X size={14} />
                </button>
              </div>
            )}
            {cta.bgImagePath && (
              <div className="mt-1 text-[10px] text-[#0f0b0a]/40 truncate">
                Saved path: <span className="font-mono text-[#ba8426]/60">{cta.bgImagePath}</span>
              </div>
            )}
            {!cta.bgImagePath && (
              <p className="mt-2 text-[11px] text-[#0f0b0a]/40">
                Choose an image from the Media Library or enter a path manually. If left blank, a solid color will be used.
              </p>
            )}
          </div>

          {/* Divider */}
          <div className="border-t border-[#ba8426]/10" />

          {/* Title */}
          <div className="space-y-3">
            <label className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/60">
              Title
            </label>
            <input
              type="text"
              value={cta.title}
              onChange={(e) => updateCta("title", e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-sm text-[#0f0b0a] focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426]/20 transition-all"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-lg border border-[#ba8426]/10 bg-[#f4efed]/30">
              <ColorPicker label="Color Title" value={cta.titleColor} onChange={(v) => updateCta("titleColor", v)} />
              <FontSelector label="Font Title" value={cta.titleFont} onChange={(v) => updateCta("titleFont", v)} />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-3">
            <label className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/60">
              Description
            </label>
            <textarea
              value={cta.description}
              onChange={(e) => updateCta("description", e.target.value)}
              rows={2}
              className="w-full px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-sm text-[#0f0b0a] focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426]/20 transition-all resize-none"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-lg border border-[#ba8426]/10 bg-[#f4efed]/30">
              <ColorPicker label="Description Color" value={cta.descriptionColor} onChange={(v) => updateCta("descriptionColor", v)} />
              <FontSelector label="Description Font" value={cta.descriptionFont} onChange={(v) => updateCta("descriptionFont", v)} />
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-[#ba8426]/10" />

          {/* Link */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/60 mb-2">
                Button Text
              </label>
              <input
                type="text"
                value={cta.linkText}
                onChange={(e) => updateCta("linkText", e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-sm text-[#0f0b0a] focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426]/20 transition-all"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/60 mb-2">
                Button URL
              </label>
              <input
                type="text"
                value={cta.linkUrl}
                onChange={(e) => updateCta("linkUrl", e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-sm text-[#0f0b0a] focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426]/20 transition-all"
              />
            </div>
          </div>

          {/* Background Color */}
          <div>
            <label className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/60 mb-2">
              Background Color
            </label>
            <ColorPicker label="" value={cta.bgColor} onChange={(v) => updateCta("bgColor", v)} />
          </div>

          {/* ── Preview ─────────────────────────────────────── */}
          <div
            className="rounded-xl p-5 space-y-2 relative overflow-hidden"
            style={{ backgroundColor: cta.bgColor }}
          >
            {bgPreviewUrl && (
              <img
                src={bgPreviewUrl}
                alt=""
                width={800}
                height={320}
                className="absolute inset-0 w-full h-full object-cover opacity-30"
                loading="lazy"
                decoding="async"
              />
            )}
            <p className="relative text-[8px] font-bold uppercase tracking-[0.15em] text-white/50 mb-2">Preview</p>
            <div className="relative container mx-auto px-4 lg:px-12 flex flex-col items-center text-center">
              <p
                className={`text-[1rem] md:text-[1.5rem] ${cta.titleFont} font-bold leading-tight tracking-wide`}
                style={{ color: cta.titleColor }}
              >
                {cta.title || "READY TO GET INKED?"}
              </p>
              <p
                className="text-[10px] lowercase tracking-wide mt-1"
                style={{ color: cta.descriptionColor, fontFamily: cta.descriptionFont === "font-sans" ? "sans-serif" : "serif" }}
              >
                {cta.description || "Let's create something timeless together."}
              </p>
              <span className="text-[7px] font-bold uppercase tracking-[0.15em] py-1.5 px-4 mt-2 bg-[#ba8426] text-white inline-block">
                {cta.linkText || "BOOK CONSULTATION"}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-4 border-t border-[#ba8426]/10">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center gap-2 bg-[#ba8426] hover:bg-[#d4a03c] text-white text-[11px] font-bold tracking-[0.1em] uppercase px-6 py-2.5 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSaving ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Save size={14} />
              )}
              {isSaving ? "Saving..." : "Save"}
            </button>
            <button
              onClick={handleReset}
              disabled={isSaving}
              className="flex items-center gap-2 border border-[#0f0b0a]/10 hover:border-[#ba8426]/40 text-[#0f0b0a]/60 hover:text-[#ba8426] text-[11px] font-bold tracking-[0.1em] uppercase px-6 py-2.5 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RotateCcw size={14} />
              Reset to Default
            </button>
          </div>
        </div>
      </div>

      {/* Media Library Modal */}
      <MediaLibrary
        open={mediaOpen}
        onClose={() => setMediaOpen(false)}
        onSelect={handleMediaSelect}
        title="Choose Background CTA"
        prefix="landing/"
      />
    </div>
  );
}
