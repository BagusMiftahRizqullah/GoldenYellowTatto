"use client";

import { useState } from "react";
import { Save, RotateCcw, Loader2, ArrowLeft } from "lucide-react";
import ColorPicker from "@/components/admin/ColorPicker";
import FontSelector from "@/components/admin/FontSelector";
import { useRouter } from "next/navigation";
import {
  useLandingPageSection,
  useUpdateLandingPageSection,
} from "@/hooks/useAdminQueries";

interface ArtistData {
  title: string;
  titleColor: string;
  titleFont: string;
  description: string;
  descriptionColor: string;
  descriptionFont: string;
}

const defaults: ArtistData = {
  title: "OUR ARTISTS",
  titleColor: "#1a1a1a",
  titleFont: "font-serif",
  description: "Meet the talented artists behind every masterpiece.",
  descriptionColor: "#1a1a1a",
  descriptionFont: "font-sans",
};

interface Props {
  onBack?: () => void;
}

export default function ArtistsSectionEditor({ onBack }: Props) {
  const [message, setMessage] = useState("");

  const { data: fetchedData, isLoading } = useLandingPageSection("artists");
  const [isSaving, setIsSaving] = useState(false);
  const router = useRouter();

  const saveMutation = useUpdateLandingPageSection();

  const resolvedData: ArtistData = { ...defaults, ...(fetchedData as Partial<ArtistData>) };
  const [data, setData] = useState<ArtistData>(resolvedData);

  const [initialized, setInitialized] = useState(false);
  if (!initialized && fetchedData) {
    setInitialized(true);
    setData({ ...defaults, ...(fetchedData as Partial<ArtistData>) });
  }

  const handleSave = async () => {
    setMessage("");
    setIsSaving(true);
    try {
      await saveMutation.mutateAsync({ section: "artists", data: data as unknown as Record<string, unknown> });
      setMessage("✅ Artists section saved successfully");
    } catch {
      setMessage("❌ Failed to save");
    } finally {
            setIsSaving(false);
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
          Back to the Appearance menu
        </button>
      )}

      <div className="bg-white rounded-xl border border-[#ba8426]/10 p-6 space-y-6">
        <h2 className="text-lg font-bold text-[#0f0b0a]">Artists Section</h2>

        {/* Title */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Title</label>
          <input
            type="text"
            value={data.title}
            onChange={(e) => setData({ ...data, title: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
          />
          <div className="flex gap-4">
            <ColorPicker value={data.titleColor} onChange={(v) => setData({ ...data, titleColor: v })} label="Color" />
            <FontSelector value={data.titleFont} onChange={(v) => setData({ ...data, titleFont: v })} label="Font" />
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Description</label>
          <textarea
            value={data.description}
            onChange={(e) => setData({ ...data, description: e.target.value })}
            rows={3}
            className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426] resize-none"
          />
          <div className="flex gap-4">
            <ColorPicker value={data.descriptionColor} onChange={(v) => setData({ ...data, descriptionColor: v })} label="Color" />
            <FontSelector value={data.descriptionFont} onChange={(v) => setData({ ...data, descriptionFont: v })} label="Font" />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-[#0f0b0a]/5">
          <button
            onClick={() => setData(defaults)}
            className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/40 hover:text-[#ba8426] transition-colors"
          >
            <RotateCcw size={14} />
            Reset to Default
          </button>
          <div className="flex items-center gap-4">
            {message && <span className="text-xs text-[#0f0b0a]/60">{message}</span>}
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center gap-2 bg-[#ba8426] hover:bg-[#d4a03c] text-white text-[11px] font-bold tracking-[0.1em] uppercase py-2.5 px-6 rounded-lg transition-all duration-300 disabled:opacity-50"
            >
              {isSaving ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Save size={14} />
              )}
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
