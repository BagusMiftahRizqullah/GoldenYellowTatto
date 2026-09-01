"use client";

import { useState } from "react";
import { Save, RotateCcw, Loader2, ArrowLeft, Plus, Trash2 } from "lucide-react";
import ColorPicker from "@/components/admin/ColorPicker";
import FontSelector from "@/components/admin/FontSelector";
import MediaLibrary from "@/components/admin/MediaLibrary";
import { useRouter } from "next/navigation";
import {
  useLandingPageSection,
  useUpdateLandingPageSection,
} from "@/hooks/useAdminQueries";

interface Feature {
  icon: string;
  title: string;
  desc: string;
}

interface Data {
  title: string;
  titleColor: string;
  titleFont: string;
  description: string;
  descriptionColor: string;
  descriptionFont: string;
  imageUrl: string;
  features: Feature[];
}

const defaults: Data = {
  title: "THE STUDIO",
  titleColor: "#1a1a1a",
  titleFont: "font-serif",
  description:
    "A space designed for creativity, comfort, and the highest standards of hygiene.",
  descriptionColor: "#1a1a1a",
  descriptionFont: "font-sans",
  imageUrl: "/1persone.webp",
  features: [
    { icon: "Star", title: "Premium Equipment", desc: "Top-of-the-line tattoo machines and tools" },
    { icon: "Shield", title: "Strict Hygiene", desc: "Hospital-grade sterilization & single-use needles" },
    { icon: "Heart", title: "Comfort First", desc: "Relaxed, welcoming atmosphere for every client" },
    { icon: "Clock", title: "Flexible Hours", desc: "Open daily 11am-10pm, consultations anytime" },
  ],
};

interface Props {
  onBack?: () => void;
}

export default function StudioSectionEditor({ onBack }: Props) {
  const [message, setMessage] = useState("");
  const [mediaOpen, setMediaOpen] = useState(false);

  const { data: fetchedData, isLoading } = useLandingPageSection("studio");
  const [isSaving, setIsSaving] = useState(false);
  const router = useRouter();

  const saveMutation = useUpdateLandingPageSection();

  const resolvedData: Data = { ...defaults, ...(fetchedData as Partial<Data>) };
  const [data, setData] = useState<Data>(resolvedData);

  // Sync fetched data when it arrives (only on initial load)
  const [initialized, setInitialized] = useState(false);
  if (!initialized && fetchedData) {
    setInitialized(true);
    setData({ ...defaults, ...(fetchedData as Partial<Data>) });
  }

  const handleSave = async () => {
    setMessage("");
    setIsSaving(true);
    try {
      await saveMutation.mutateAsync({ section: "studio", data: data as unknown as Record<string, unknown> });
      setMessage("✅ Studio saved successfully");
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
        <h2 className="text-lg font-bold text-[#0f0b0a]">Studio Section</h2>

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

        {/* Image */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Image</label>
          <div className="flex gap-3 items-center">
            <input
              type="text"
              value={data.imageUrl}
              onChange={(e) => setData({ ...data, imageUrl: e.target.value })}
              className="flex-1 px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
            />
            <button
              onClick={() => setMediaOpen(true)}
              className="px-4 py-2 text-[11px] font-bold tracking-[0.1em] uppercase bg-[#0f0b0a]/5 hover:bg-[#ba8426] hover:text-white rounded-lg transition-colors"
            >
              Choose Media
            </button>
          </div>
        </div>

        {/* Features */}
        <div className="space-y-3">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Fitur</label>
          {data.features.map((feature, i) => (
            <div key={i} className="grid grid-cols-12 gap-3 items-center">
              <input
                type="text"
                value={feature.icon}
                onChange={(e) => {
                  const features = [...data.features];
                  features[i] = { ...features[i], icon: e.target.value };
                  setData({ ...data, features });
                }}
                className="col-span-2 px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
                placeholder="Icon"
              />
              <input
                type="text"
                value={feature.title}
                onChange={(e) => {
                  const features = [...data.features];
                  features[i] = { ...features[i], title: e.target.value };
                  setData({ ...data, features });
                }}
                className="col-span-4 px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
                placeholder="Title"
              />
              <input
                type="text"
                value={feature.desc}
                onChange={(e) => {
                  const features = [...data.features];
                  features[i] = { ...features[i], desc: e.target.value };
                  setData({ ...data, features });
                }}
                className="col-span-5 px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
                placeholder="Description"
              />
              <button
                onClick={() =>
                  setData({
                    ...data,
                    features: data.features.filter((_, idx) => idx !== i),
                  })
                }
                className="text-red-400 hover:text-red-600"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
          <button
            onClick={() =>
              setData({
                ...data,
                features: [...data.features, { icon: "", title: "", desc: "" }],
              })
            }
            className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#ba8426] hover:text-[#d4a03c]"
          >
            <Plus size={14} />
            Add Feature
          </button>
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

      {/* Media Library Modal */}
      {mediaOpen && (
        <MediaLibrary
          open={mediaOpen}
          onSelect={(url: string) => {
            setData({ ...data, imageUrl: url });
            setMediaOpen(false);
          }}
          onClose={() => setMediaOpen(false)}
        />
      )}
    </div>
  );
}
