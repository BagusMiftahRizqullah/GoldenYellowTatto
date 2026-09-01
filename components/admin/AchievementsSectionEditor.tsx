"use client";

import { useState, useEffect } from "react";
import { Save, RotateCcw, Loader2, ArrowLeft, Plus, Trash2 } from "lucide-react";
import {
  useLandingPageSection,
  useUpdateLandingPageSection,
} from "@/hooks/useAdminQueries";
import ColorPicker from "@/components/admin/ColorPicker";
import FontSelector from "@/components/admin/FontSelector";
import { useRouter } from "next/navigation";

interface AwardItem {
  year: string;
  title: string;
  subtitle: string;
}

interface AchievementsData {
  title: string;
  titleColor: string;
  titleFont: string;
  items: AwardItem[];
}

const defaults: AchievementsData = {
  title: "AWARD-WINNING STUDIO",
  titleColor: "#1a1a1a",
  titleFont: "font-serif",
  items: [
    { year: "2018", title: "THE BEST STUDIO", subtitle: "Local Tattoo Expo" },
    { year: "2019", title: "BEST OF SHOW", subtitle: "International Convention" },
    { year: "2020", title: "FIRST BEST TATTOO", subtitle: "Asian Ink Festival" },
    { year: "2021", title: "BEST OF DAY", subtitle: "Thailand Tattoo Expo" },
    { year: "2022", title: "AND MORE", subtitle: "Multiple Awards" },
    { year: "2023", title: "MASTER CRAFT", subtitle: "European Tattoo Show" },
    { year: "2024", title: "BEST REALISM", subtitle: "Global Ink Masters" },
  ],
};

interface Props {
  onBack?: () => void;
}

export default function AchievementsSectionEditor({ onBack }: Props) {
  const [message, setMessage] = useState<string>("");

  const { data: fetchedData, isLoading } = useLandingPageSection("achievements");
  const [isSaving, setIsSaving] = useState(false);
  const router = useRouter();

  const saveMutation = useUpdateLandingPageSection();

  const resolvedData: AchievementsData = { ...defaults, ...(fetchedData as Partial<AchievementsData>) };

  const [data, setData] = useState<AchievementsData>(resolvedData);

  // Sinkronkan state ketika fetchedData berubah
  useEffect(() => {
    setData({ ...defaults, ...(fetchedData as Partial<AchievementsData>) });
  }, [fetchedData]);

  const handleSave = async () => {
    setMessage("");
    setIsSaving(true);
    try {
      await saveMutation.mutateAsync({ section: "achievements", data: data as unknown as Record<string, unknown> });
      setMessage("✅ Achievements saved successfully");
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
        <h2 className="text-lg font-bold text-[#0f0b0a]">Achievements Section</h2>

        {/* Title */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">
            Title
          </label>
          <input
            type="text"
            value={data.title}
            onChange={(e) => setData({ ...data, title: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
          />
        </div>

        {/* Title Color & Font */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">
              Color Title
            </label>
            <ColorPicker
              label=""
              value={data.titleColor || "#1a1a1a"}
              onChange={(color) => setData({ ...data, titleColor: color })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">
              Font Title
            </label>
            <FontSelector
              label=""
              value={data.titleFont || "font-serif"}
              onChange={(font) => setData({ ...data, titleFont: font })}
            />
          </div>
        </div>

        {/* Items */}
        <div className="space-y-3">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">
            Item Pencapaian (Tahun - Title - Subtitle)
          </label>
          {data.items.map((item, i) => (
            <div key={i} className="flex gap-3 items-center">
              <input
                type="text"
                value={item.year}
                onChange={(e) => {
                  const items = [...data.items];
                  items[i] = { ...items[i], year: e.target.value };
                  setData({ ...data, items });
                }}
                className="w-24 px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
                placeholder="Tahun"
              />
              <input
                type="text"
                value={item.title}
                onChange={(e) => {
                  const items = [...data.items];
                  items[i] = { ...items[i], title: e.target.value };
                  setData({ ...data, items });
                }}
                className="flex-1 px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
                placeholder="Title"
              />
              <input
                type="text"
                value={item.subtitle}
                onChange={(e) => {
                  const items = [...data.items];
                  items[i] = { ...items[i], subtitle: e.target.value };
                  setData({ ...data, items });
                }}
                className="flex-1 px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
                placeholder="Subtitle"
              />
              <button
                onClick={() =>
                  setData({
                    ...data,
                    items: data.items.filter((_, idx) => idx !== i),
                  })
                }
                className="text-red-400 hover:text-red-600 shrink-0"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
          <button
            onClick={() =>
              setData({
                ...data,
                items: [...data.items, { year: "", title: "", subtitle: "" }],
              })
            }
            className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#ba8426] hover:text-[#d4a03c]"
          >
            <Plus size={14} />
            Add Item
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
    </div>
  );
}
