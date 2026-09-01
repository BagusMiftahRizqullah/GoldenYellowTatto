"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Save,
  RotateCcw,
  Loader2,
  Image as ImageIcon,
  Video,
  Upload,
} from "lucide-react";
import MediaLibrary from "@/components/admin/MediaLibrary";
import ColorPicker from "@/components/admin/ColorPicker";
import FontSelector from "@/components/admin/FontSelector";
import { toPublicProxyUrl } from "@/lib/media-utils";
import {
  useLandingPageSection,
  useUpdateLandingPageSection,
} from "@/hooks/useAdminQueries";

interface HeroData {
  backgroundType: string;
  backgroundVideo: string;
  backgroundImage: string;
  label: string;
  labelColor: string;
  labelFont: string;
  headingLine1: string;
  headingLine2: string;
  headingColor: string;
  headingFont: string;
  descriptionLine1: string;
  descriptionLine2: string;
  descriptionColor: string;
  descriptionFont: string;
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
  labelColor: "#ba8426",
  labelFont: "font-serif",
  headingLine1: "TIMELESS ART,",
  headingLine2: "MADE FOR YOU.",
  headingColor: "#F5EFE6",
  headingFont: "font-serif",
  descriptionLine1: "Custom tattoos with meaning, precision, and care.",
  descriptionLine2: "Every piece is unique—just like you.",
  descriptionColor: "#A89F91",
  descriptionFont: "font-sans",
  primaryButtonText: "Book Consultation",
  primaryButtonLink: "/booking",
  secondaryButtonText: "View Portfolio",
  secondaryButtonLink: "/portfolio",
};

export default function HeroSectionEditor() {
  const [hero, setHero] = useState<HeroData>(defaultHero);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [mediaTarget, setMediaTarget] = useState<
    "backgroundImage" | "backgroundVideo" | null
  >(null);
  const [initialized, setInitialized] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const router = useRouter();

  const saveMutation = useUpdateLandingPageSection();

  const { data: fetchedData, isLoading } = useLandingPageSection("hero");

  useEffect(() => {
    if (fetchedData && !initialized) {
      setHero({ ...defaultHero, ...(fetchedData as Partial<HeroData>) });
      setInitialized(true);
    }
  }, [fetchedData, initialized]);

  const handleSave = async () => {
    setMessage(null);
    setIsSaving(true);
    try {
      await saveMutation.mutateAsync({ section: "hero", data: hero as unknown as Record<string, unknown> });
      setMessage({ type: "success", text: "Hero section saved successfully!" });
      router.refresh();
    } catch {
      setMessage({ type: "error", text: "Failed to save data" });
    } finally {
      setIsSaving(false);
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
      const stableUrl = toPublicProxyUrl(url) ?? url;
      updateHero(mediaTarget, stableUrl);
    }
  };

  if (isLoading) {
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
              Background Type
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

          {/* Background Video URL */}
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

          {/* ---------- TEXT GROUPS ---------- */}

          {/* Label Group */}
          <TextGroup
            label="Label / Tagline Kecil"
            textValue={hero.label}
            onTextChange={(v) => updateHero("label", v)}
            colorValue={hero.labelColor}
            onColorChange={(v) => updateHero("labelColor", v)}
            fontValue={hero.labelFont}
            onFontChange={(v) => updateHero("labelFont", v)}
          />

          {/* Heading Group */}
          <TextGroup
            label="Heading"
            textValue={hero.headingLine1}
            onTextChange={(v) => updateHero("headingLine1", v)}
            textValue2={hero.headingLine2}
            onTextChange2={(v) => updateHero("headingLine2", v)}
            colorValue={hero.headingColor}
            onColorChange={(v) => updateHero("headingColor", v)}
            fontValue={hero.headingFont}
            onFontChange={(v) => updateHero("headingFont", v)}
            textLabel1="Heading Line 1"
            textLabel2="Heading Line 2"
            colorLabel="Heading Color"
            fontLabel="Font Heading"
          />

          {/* Description Group */}
          <TextGroup
            label="Description"
            textValue={hero.descriptionLine1}
            onTextChange={(v) => updateHero("descriptionLine1", v)}
            textValue2={hero.descriptionLine2}
            onTextChange2={(v) => updateHero("descriptionLine2", v)}
            colorValue={hero.descriptionColor}
            onColorChange={(v) => updateHero("descriptionColor", v)}
            fontValue={hero.descriptionFont}
            onFontChange={(v) => updateHero("descriptionFont", v)}
            textLabel1="Description Line 1"
            textLabel2="Description Line 2"
            colorLabel="Description Color"
            fontLabel="Description Font"
          />

          {/* Divider */}
          <div className="border-t border-[#ba8426]/10" />

          {/* Primary Button */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/60 mb-2">
                Primary Button Text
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
                Primary Button Link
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
                Secondary Button Text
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
                Secondary Button Link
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
        accept={
          mediaTarget === "backgroundVideo"
            ? "video/mp4,.mp4"
            : "image/jpeg,image/png,image/webp,image/gif,.jpg,.jpeg,.png,.webp,.gif"
        }
        title={mediaTarget === "backgroundVideo" ? "Choose Hero Video" : "Choose Hero Poster"}
        defaultPrefix="hero/"
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Internal helper: TextGroup – wraps text fields + ColorPicker + FontSelector */
/* ------------------------------------------------------------------ */

function TextGroup({
  label,
  textValue,
  onTextChange,
  textValue2,
  onTextChange2,
  colorValue,
  onColorChange,
  fontValue,
  onFontChange,
  textLabel1 = "Line 1",
  textLabel2 = "Line 2",
  colorLabel = "Color",
  fontLabel = "Font",
}: {
  label: string;
  textValue: string;
  onTextChange: (v: string) => void;
  textValue2?: string;
  onTextChange2?: (v: string) => void;
  colorValue: string;
  onColorChange: (v: string) => void;
  fontValue: string;
  onFontChange: (v: string) => void;
  textLabel1?: string;
  textLabel2?: string;
  colorLabel?: string;
  fontLabel?: string;
}) {
  const hasSecondLine = textValue2 !== undefined && onTextChange2 !== undefined;

  return (
    <div className="space-y-4">
      {/* Title */}
      <h3 className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/60">
        {label}
      </h3>

      {/* Text fields */}
      <div className={`grid grid-cols-1 ${hasSecondLine ? "md:grid-cols-2" : ""} gap-4`}>
        <div>
          <label className="block text-[10px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50 mb-2">
            {textLabel1}
          </label>
          <input
            type="text"
            value={textValue}
            onChange={(e) => onTextChange(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-sm text-[#0f0b0a] focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426]/20 transition-all"
          />
        </div>
        {hasSecondLine && (
          <div>
            <label className="block text-[10px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50 mb-2">
              {textLabel2}
            </label>
            <input
              type="text"
              value={textValue2}
              onChange={(e) => onTextChange2!(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-sm text-[#0f0b0a] focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426]/20 transition-all"
            />
          </div>
        )}
      </div>

      {/* Styling */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-lg border border-[#ba8426]/10 bg-[#f4efed]/30">
        <ColorPicker label={colorLabel} value={colorValue} onChange={onColorChange} />
        <FontSelector label={fontLabel} value={fontValue} onChange={onFontChange} />
      </div>
    </div>
  );
}
