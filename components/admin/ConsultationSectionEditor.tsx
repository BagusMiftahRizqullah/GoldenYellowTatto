"use client";

import { useState, useEffect } from "react";
import { Save, Loader2, CheckCircle, Upload, X } from "lucide-react";
import { useLandingPageSection, useUpdateLandingPageSection } from "@/hooks/useAdminQueries";
import ColorPicker from "@/components/admin/ColorPicker";
import FontSelector from "@/components/admin/FontSelector";
import { uploadViaPresigned } from "@/lib/api-client";
import { useRouter } from "next/navigation";

// Helper: ambil URL proxy dari path Minio
function getProxyUrl(p: string | undefined) {
  if (!p || typeof p !== "string" || p.trim().length === 0) return undefined;
  const path = p.replace(/^\/+/, "");
  return `/api/admin/media/proxy/${path}`;
}

export default function ConsultationSectionEditor() {
  const { data, isLoading } = useLandingPageSection("consultation");
  const updateMutation = useUpdateLandingPageSection();
  const [isSaving, setIsSaving] = useState(false);
  const router = useRouter();

  // ── Teks ──────────────────────────────────────────────
  const [leftTitle, setLeftTitle] = useState("");
  const [leftSubtitle, setLeftSubtitle] = useState("");
  const [centerText, setCenterText] = useState("");
  const [buttonText, setButtonText] = useState("");

  // ── Color ─────────────────────────────────────────────
  const [leftTitleColor, setLeftTitleColor] = useState("#ba8426");
  const [leftSubtitleColor, setLeftSubtitleColor] = useState("#ffffff");
  const [centerTextColor, setCenterTextColor] = useState("#ba8426");
  const [buttonBgColor, setButtonBgColor] = useState("#ba8426");
  const [buttonTextColor, setButtonTextColor] = useState("#ffffff");
  const [backgroundColor, setBackgroundColor] = useState("#0f0b0a");

  // ── Font ──────────────────────────────────────────────
  const [leftTitleFont, setLeftTitleFont] = useState("font-serif");
  const [centerTextFont, setCenterTextFont] = useState("font-serif");

  // ── Background Image ──────────────────────────────────
  const [bgImagePath, setBgImagePath] = useState("");
  const [bgImageFile, setBgImageFile] = useState<File | null>(null);
  const [bgPreviewUrl, setBgPreviewUrl] = useState<string | undefined>(undefined);
  const [uploading, setUploading] = useState(false);

  const [saved, setSaved] = useState(false);

  // ── Init dari data tersimpan ──────────────────────────
  useEffect(() => {
    if (data) {
      const d = data as Record<string, string>;
      setLeftTitle(d?.leftTitle ?? "Ready to Wear\nYour Story?");
      setLeftSubtitle(d?.leftSubtitle ?? "Let's create something timeless\ntogether.");
      setCenterText(d?.centerText ?? "LET'S DO CONSULTATION");
      setButtonText(d?.buttonText ?? "BOOK NOW");

      setLeftTitleColor(d?.leftTitleColor ?? "#ba8426");
      setLeftSubtitleColor(d?.leftSubtitleColor ?? "#ffffff");
      setCenterTextColor(d?.centerTextColor ?? "#ba8426");
      setButtonBgColor(d?.buttonBgColor ?? "#ba8426");
      setButtonTextColor(d?.buttonTextColor ?? "#ffffff");
      setBackgroundColor(d?.backgroundColor ?? "#0f0b0a");

      setLeftTitleFont(d?.leftTitleFont ?? "font-serif");
      setCenterTextFont(d?.centerTextFont ?? "font-serif");

      const imgPath = d?.bgImagePath ?? "";
      setBgImagePath(imgPath);
      setBgPreviewUrl(getProxyUrl(imgPath));
    }
  }, [data]);

  // ── Handle file pick ──────────────────────────────────
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBgImageFile(file);
    setBgPreviewUrl(URL.createObjectURL(file));
  };

  const handleRemoveBgImage = () => {
    setBgImageFile(null);
    setBgPreviewUrl(undefined);
    setBgImagePath("");
  };

  // ── Upload bg image ke Minio ─────────────────────────
  const uploadBgImage = async (): Promise<string | undefined> => {
    if (!bgImageFile) return bgImagePath || undefined;
    setUploading(true);
    try {
      const publicUrl = await uploadViaPresigned(bgImageFile, "consultation");
      return publicUrl;
    } catch {
      return undefined;
    } finally {
      setUploading(false);
    }
  };

  // ── Save ──────────────────────────────────────────────
  const handleSave = async () => {
    setSaved(false);
    setIsSaving(true);
    const finalBgPath = await uploadBgImage();

    try {
      await updateMutation.mutateAsync(
        {
          section: "consultation",
          data: {
            leftTitle,
            leftSubtitle,
            centerText,
            buttonText,
            leftTitleColor,
            leftSubtitleColor,
            centerTextColor,
            buttonBgColor,
            buttonTextColor,
            backgroundColor,
            leftTitleFont,
            centerTextFont,
            bgImagePath: finalBgPath ?? bgImagePath ?? "",
          },
        }
      );
      setSaved(true);
      if (finalBgPath) setBgImagePath(finalBgPath);
      setBgImageFile(null);
      router.refresh();
    } catch {
      alert("Failed to save data");
    } finally {
      setIsSaving(false);
      setTimeout(() => setSaved(false), 2500);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 size={24} className="animate-spin text-[#ba8426]" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-[#ba8426]/10 flex items-center justify-center">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#ba8426]">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </div>
        <div>
          <h2 className="text-lg font-bold text-[#0f0b0a]">Consultation Banner</h2>
          <p className="text-xs text-[#0f0b0a]/50">Manage the consultation banner text, colors, fonts, and background</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* ── KONTEN ──────────────────────────────────────── */}
        <div className="border border-[#ba8426]/15 rounded-xl p-4 space-y-5">
          <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-[#ba8426]">✎ Content</h3>

          {/* ── Left Title ────────────────────────────────── */}
          <div>
            <label className="block text-xs font-bold text-[#0f0b0a]/60 uppercase tracking-wide mb-1.5">
              Left Title
            </label>
            <textarea
              value={leftTitle}
              onChange={(e) => setLeftTitle(e.target.value)}
              rows={2}
              className="w-full px-3 py-2 text-sm border border-[#ba8426]/20 rounded-lg focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426] bg-white text-[#0f0b0a] resize-none"
            />
            <div className="flex gap-2 mt-2">
              <ColorPicker label="" value={leftTitleColor} onChange={setLeftTitleColor} />
              <FontSelector label="" value={leftTitleFont} onChange={setLeftTitleFont} />
            </div>
          </div>

          {/* ── Left Subtitle ─────────────────────────────── */}
          <div>
            <label className="block text-xs font-bold text-[#0f0b0a]/60 uppercase tracking-wide mb-1.5">
              Left Subtitle
            </label>
            <textarea
              value={leftSubtitle}
              onChange={(e) => setLeftSubtitle(e.target.value)}
              rows={2}
              className="w-full px-3 py-2 text-sm border border-[#ba8426]/20 rounded-lg focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426] bg-white text-[#0f0b0a] resize-none"
            />
            <div className="flex gap-2 mt-2">
              <ColorPicker label="" value={leftSubtitleColor} onChange={setLeftSubtitleColor} />
            </div>
          </div>

          {/* ── Center Text ───────────────────────────────── */}
          <div>
            <label className="block text-xs font-bold text-[#0f0b0a]/60 uppercase tracking-wide mb-1.5">
              Center Text
            </label>
            <input
              type="text"
              value={centerText}
              onChange={(e) => setCenterText(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[#ba8426]/20 rounded-lg focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426] bg-white text-[#0f0b0a]"
            />
            <div className="flex gap-2 mt-2">
              <ColorPicker label="" value={centerTextColor} onChange={setCenterTextColor} />
              <FontSelector label="" value={centerTextFont} onChange={setCenterTextFont} />
            </div>
          </div>

          {/* ── Button Text ───────────────────────────────── */}
          <div>
            <label className="block text-xs font-bold text-[#0f0b0a]/60 uppercase tracking-wide mb-1.5">
              Button Text
            </label>
            <input
              type="text"
              value={buttonText}
              onChange={(e) => setButtonText(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[#ba8426]/20 rounded-lg focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426] bg-white text-[#0f0b0a]"
            />
            <div className="flex gap-2 mt-2">
              <ColorPicker label="BG" value={buttonBgColor} onChange={setButtonBgColor} />
              <ColorPicker label="Text" value={buttonTextColor} onChange={setButtonTextColor} />
            </div>
          </div>

          {/* ── Background Section ────────────────────────── */}
          <div>
            <label className="block text-xs font-bold text-[#0f0b0a]/60 uppercase tracking-wide mb-1.5">
              Background Section
            </label>
            <ColorPicker label="Background Color" value={backgroundColor} onChange={setBackgroundColor} />
          </div>
        </div>

        {/* ── BACKGROUND IMAGE ────────────────────────────── */}
        <div className="border border-[#ba8426]/15 rounded-xl p-4 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-[#ba8426]">🖼 Background Image</h3>
          <p className="text-[11px] text-[#0f0b0a]/40">
            Upload a background image for the banner. If no image is provided, a solid color will be used.
          </p>

          {bgPreviewUrl ? (
            <div className="relative rounded-lg overflow-hidden border border-[#ba8426]/20">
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
                onClick={handleRemoveBgImage}
                className="absolute top-2 right-2 bg-black/60 hover:bg-black/80 text-white p-1.5 rounded-full transition-colors cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>
          ) : (
            <label className="flex flex-col items-center gap-2 py-6 border-2 border-dashed border-[#ba8426]/20 rounded-lg cursor-pointer hover:border-[#ba8426]/40 transition-colors bg-white">
              <Upload size={20} className="text-[#ba8426]/50" />
              <span className="text-[11px] text-[#0f0b0a]/40">Click to upload a background image</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          )}

          {bgImagePath && !bgImageFile && (
            <div className="text-[10px] text-[#0f0b0a]/40 truncate">
              Saved path: <span className="font-mono text-[#ba8426]/60">{bgImagePath}</span>
            </div>
          )}
        </div>

        {/* ── Preview ─────────────────────────────────────── */}
        <div
          className="rounded-xl p-5 space-y-2 relative overflow-hidden"
          style={{ backgroundColor: backgroundColor }}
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
          <div className="relative flex flex-row justify-between items-center gap-2">
            <div className="w-1/4">
              <p
                className={`text-[10px] ${leftTitleFont} leading-tight whitespace-pre-line`}
                style={{ color: leftTitleColor }}
              >
                {leftTitle || "Ready to Wear\nYour Story?"}
              </p>
              <p
                className="text-[7px] lowercase whitespace-pre-line mt-0.5"
                style={{ color: leftSubtitleColor }}
              >
                {leftSubtitle || "Let's create something timeless\ntogether."}
              </p>
            </div>
            <div className="text-center w-2/4">
              <p
                className={`text-[9px] ${centerTextFont} tracking-wider uppercase`}
                style={{ color: centerTextColor }}
              >
                {centerText || "LET'S DO CONSULTATION"}
              </p>
            </div>
            <div className="w-1/4 flex justify-end">
              <span
                className="text-[7px] font-bold uppercase tracking-[0.15em] py-1 px-3"
                style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
              >
                {buttonText || "BOOK NOW"}
              </span>
            </div>
          </div>
        </div>

        {/* ── Save Button ─────────────────────────────────── */}
        <button
          onClick={handleSave}
          disabled={isSaving || uploading}
          className="w-full flex items-center justify-center gap-2 bg-[#ba8426] hover:bg-[#a37320] disabled:bg-[#ba8426]/50 text-white text-sm font-bold py-2.5 rounded-lg transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          {isSaving || uploading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Saving...
            </>
          ) : saved ? (
            <>
              <CheckCircle size={16} />
              Saved!
            </>
          ) : (
            <>
              <Save size={16} />
              Save Changes
            </>
          )}
        </button>
      </div>
    </div>
  );
}
