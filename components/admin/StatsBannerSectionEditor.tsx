"use client";

import { useState, useEffect } from "react";
import { Save, Plus, Trash2, MoveUp, MoveDown, RotateCcw, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  useLandingPageSection,
  useUpdateLandingPageSection,
} from "@/hooks/useAdminQueries";

// Daftar ikon yang tersedia
const AVAILABLE_ICONS = [
  { value: "ShieldCheck", label: "Shield" },
  { value: "Trophy", label: "Trophy" },
  { value: "Gem", label: "Gem" },
  { value: "PlusCircle", label: "Plus" },
  { value: "Users", label: "Users" },
  { value: "Star", label: "Star" },
  { value: "Award", label: "Award" },
  { value: "Heart", label: "Heart" },
];

interface FeatureItem {
  iconName: string;
  title: string;
  description: string;
}

interface StatsData {
  items: FeatureItem[];
}

const defaults: StatsData = {
  items: [
    { iconName: "ShieldCheck", title: "ORIGINAL ART", description: "100% custom design for one-of-a-kind results." },
    { iconName: "Trophy", title: "AWARD-WINNING", description: "Recognized for quality, creativity, and consistency." },
    { iconName: "Gem", title: "PREMIUM\nEXPERIENCE", description: "Comfortable studio, friendly team, and personalized service." },
    { iconName: "PlusCircle", title: "HIGHEST HYGIENE\nSTANDARDS", description: "Sterile equipment, disposable needles, and strict hygiene protocols." },
    { iconName: "Users", title: "BUILT ON TRUST", description: "Honest communication and long-term relationships with every client." },
  ],
};

interface Props {
  onBack?: () => void;
}

export default function StatsBannerSectionEditor({ onBack }: Props) {
  const { data, isLoading } = useLandingPageSection("stats");
  const saveMutation = useUpdateLandingPageSection();

  const [items, setItems] = useState<FeatureItem[]>(defaults.items);
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const router = useRouter();

  // Init dari data yang sudah tersimpan
  useEffect(() => {
    if (data && typeof data === "object") {
      const d = data as Record<string, unknown>;
      if (d?.items && Array.isArray(d.items)) {
        setItems(d.items as FeatureItem[]);
      }
    }
  }, [data]);

  const markDirty = () => setIsDirty(true);

  const updateItem = (index: number, field: keyof FeatureItem, value: string) => {
    const updated = [...items];
    updated[index] = { ...updated[index], [field]: value };
    setItems(updated);
    markDirty();
  };

  const addItem = () => {
    setItems([...items, { iconName: "Star", title: "", description: "" }]);
    markDirty();
  };

  const removeItem = (index: number) => {
    if (items.length <= 1) return;
    setItems(items.filter((_, i) => i !== index));
    markDirty();
  };

  const moveItem = (index: number, direction: "up" | "down") => {
    const newItems = [...items];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newItems.length) return;
    [newItems[index], newItems[targetIndex]] = [newItems[targetIndex], newItems[index]];
    setItems(newItems);
    markDirty();
  };

  const handleSave = async () => {
    // Validasi: semua item harus punya title
    const emptyTitle = items.find((item) => !item.title.trim());
    if (emptyTitle) {
      alert("Every item must have a title.");
      return;
    }

    setIsSaving(true);
    try {
      await saveMutation.mutateAsync({ section: "stats", data: { items } as unknown as Record<string, unknown> });
      setIsDirty(false);
      router.refresh();
    } catch {
      alert("Failed to save data");
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    if (data && typeof data === "object") {
      const d = data as Record<string, unknown>;
      if (d?.items && Array.isArray(d.items)) {
        setItems(d.items as FeatureItem[]);
        setIsDirty(false);
        return;
      }
    }
    setItems(defaults.items);
    setIsDirty(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              onClick={onBack}
              className="p-2 text-gray-400 hover:text-[#1a1512] transition rounded-lg hover:bg-gray-100"
            >
              <MoveUp className="w-5 h-5 rotate-180" />
            </button>
          )}
          <div>
            <h2 className="text-lg font-bold text-[#1a1512]">Stats Banner (Why Golden Yellow)</h2>
            <p className="text-sm text-gray-500">
              Manage the items shown in the "Why Golden Yellow" banner on the landing page. The style and colors are predefined; only the content can be changed.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            disabled={!isDirty || isSaving}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition disabled:opacity-50"
            title="Reset to saved data"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
          <button
            onClick={handleSave}
            disabled={!isDirty || isSaving}
            className="flex items-center gap-2 px-4 py-2 bg-[#ba8426] text-white rounded-lg hover:bg-[#a37322] transition disabled:opacity-50"
          >
            {isSaving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            {isSaving ? "Saving..." : "Save"}
          </button>
        </div>
      </div>

      {/* Loading state */}
      {isLoading && (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-6 h-6 animate-spin text-[#ba8426]" />
          <span className="ml-2 text-gray-500">Loading data...</span>
        </div>
      )}

      {/* Item List */}
      {!isLoading && (
        <div className="space-y-4">
          {items.map((item, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg p-4 bg-white space-y-3"
            >
              {/* Header item */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#1a1512]">Item #{index + 1}</span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveItem(index, "up")}
                    disabled={index === 0}
                    className="p-1 text-gray-400 hover:text-[#ba8426] disabled:opacity-30 transition"
                    title="Move up"
                  >
                    <MoveUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(index, "down")}
                    disabled={index === items.length - 1}
                    className="p-1 text-gray-400 hover:text-[#ba8426] disabled:opacity-30 transition"
                    title="Move down"
                  >
                    <MoveDown className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    disabled={items.length <= 1}
                    className="p-1 text-gray-400 hover:text-red-500 disabled:opacity-30 transition ml-2"
                    title="Delete item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Icon Selector */}
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">
                  Ikon
                </label>
                <select
                  value={item.iconName}
                  onChange={(e) => updateItem(index, "iconName", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#ba8426] focus:border-transparent"
                >
                  {AVAILABLE_ICONS.map((icon) => (
                    <option key={icon.value} value={icon.value}>
                      {icon.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Title */}
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">
                  Title
                </label>
                <textarea
                  value={item.title}
                  onChange={(e) => updateItem(index, "title", e.target.value)}
                  placeholder="Enter an item title..."
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#ba8426] focus:border-transparent resize-none"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">
                  Description
                </label>
                <textarea
                  value={item.description}
                  onChange={(e) => updateItem(index, "description", e.target.value)}
                  placeholder="Enter a short description..."
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#ba8426] focus:border-transparent resize-none"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Item Button */}
      {!isLoading && (
        <button
          type="button"
          onClick={addItem}
          className="flex items-center gap-2 px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-[#ba8426] hover:text-[#ba8426] transition w-full justify-center"
        >
          <Plus className="w-4 h-4" />
          Add New Item
        </button>
      )}

      {/* Preview Info */}
      {!isLoading && (
        <div className="border-t border-gray-200 pt-4">
          <p className="text-xs text-gray-400">
            The style and colors for this section are predefined and cannot be changed. Only the content can be customized here.
          </p>
        </div>
      )}
    </div>
  );
}
