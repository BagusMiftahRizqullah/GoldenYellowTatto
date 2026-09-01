"use client";

import { useState } from "react";
import { Save, RotateCcw, Loader2, ArrowLeft, Plus, Trash2, GripVertical } from "lucide-react";
import ColorPicker from "@/components/admin/ColorPicker";
import FontSelector from "@/components/admin/FontSelector";
import { useRouter } from "next/navigation";
import {
  useLandingPageSection,
  useUpdateLandingPageSection,
} from "@/hooks/useAdminQueries";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQData {
  title: string;
  titleColor: string;
  titleFont: string;
  description: string;
  descriptionColor: string;
  descriptionFont: string;
  items: FAQItem[];
}

const defaults: FAQData = {
  title: "FAQ",
  titleColor: "#ba8426",
  titleFont: "font-serif",
  description: "Everything you need to know before your session.",
  descriptionColor: "#666666",
  descriptionFont: "font-sans",
  items: [
    { question: "Does getting a tattoo hurt?", answer: "Pain levels vary depending on placement and your personal tolerance, but most clients describe it as manageable. We use techniques to minimize discomfort." },
    { question: "How should I prepare for my appointment?", answer: "Get a good night's sleep, eat a full meal beforehand, stay hydrated, and avoid alcohol 24 hours prior. Wear comfortable clothing that allows easy access to the area." },
    { question: "How much does a tattoo cost?", answer: "Pricing depends on size, detail, and placement. We provide a custom quote during your consultation based on your design and requirements." },
    { question: "How do I care for my new tattoo?", answer: "We provide detailed aftercare instructions and a healing ointment. Generally, keep it clean, moisturized, and out of direct sunlight during the healing process." },
    { question: "Do you accept walk-ins?", answer: "We recommend booking in advance, but we do accept walk-ins based on artist availability. Call ahead to check availability." },
  ],
};

interface Props {
  onBack?: () => void;
}

export default function FAQSectionEditor({ onBack }: Props) {
  const [message, setMessage] = useState("");

  const { data: fetchedData, isLoading } = useLandingPageSection("faq");
  const [isSaving, setIsSaving] = useState(false);
  const router = useRouter();

  const saveMutation = useUpdateLandingPageSection();

  const resolvedData: FAQData = { ...defaults, ...(fetchedData as Partial<FAQData>) };

  const [data, setData] = useState<FAQData>(resolvedData);

  // Sync fetched data when it arrives (only on initial load)
  const [initialized, setInitialized] = useState(false);
  if (!initialized && fetchedData) {
    setInitialized(true);
    setData({ ...defaults, ...(fetchedData as Partial<FAQData>) });
  }

  const handleSave = async () => {
    setMessage("");
    setIsSaving(true);
    try {
      await saveMutation.mutateAsync({ section: "faq", data: data as unknown as Record<string, unknown> });
      setMessage("✅ FAQ saved successfully");
    } catch {
      setMessage("❌ Failed to save");
    } finally {
            setIsSaving(false);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const handleReset = () => {
    setData({ ...defaults });
    setMessage("🔄 Restored to defaults");
    setTimeout(() => setMessage(""), 3000);
  };

  const updateField = <K extends keyof FAQData>(key: K, value: FAQData[K]) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const updateItem = (index: number, field: keyof FAQItem, value: string) => {
    const newItems = [...data.items];
    newItems[index] = { ...newItems[index], [field]: value };
    updateField("items", newItems);
  };

  const addItem = () => {
    updateField("items", [...data.items, { question: "", answer: "" }]);
  };

  const removeItem = (index: number) => {
    const newItems = data.items.filter((_, i) => i !== index);
    updateField("items", newItems);
  };

  const moveItem = (index: number, direction: "up" | "down") => {
    const newIndex = direction === "up" ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= data.items.length) return;
    const newItems = [...data.items];
    const temp = newItems[index];
    newItems[index] = newItems[newIndex];
    newItems[newIndex] = temp;
    updateField("items", newItems);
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
        <h2 className="text-lg font-bold text-[#0f0b0a]">FAQ Section</h2>

        {/* ─── Title Section ──────────────────── */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Title FAQ</label>
          <input
            type="text"
            value={data.title}
            onChange={(e) => updateField("title", e.target.value)}
            className="w-full px-3 py-2 border border-[#0f0b0a]/10 rounded-lg text-sm text-[#0f0b0a] bg-white focus:outline-none focus:ring-2 focus:ring-[#ba8426]/30 focus:border-[#ba8426]/50 transition"
            placeholder="FAQ"
          />
          <div className="grid grid-cols-2 gap-4 mt-1">
            <ColorPicker
              label="Color Title"
              value={data.titleColor}
              onChange={(c) => updateField("titleColor", c)}
            />
            <FontSelector
              label="Font Title"
              value={data.titleFont}
              onChange={(f) => updateField("titleFont", f)}
            />
          </div>
        </div>

        {/* ─── Description ──────────────────────── */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Description</label>
          <input
            type="text"
            value={data.description}
            onChange={(e) => updateField("description", e.target.value)}
            className="w-full px-3 py-2 border border-[#0f0b0a]/10 rounded-lg text-sm text-[#0f0b0a] bg-white focus:outline-none focus:ring-2 focus:ring-[#ba8426]/30 focus:border-[#ba8426]/50 transition"
            placeholder="Everything you need to know before your session."
          />
          <div className="grid grid-cols-2 gap-4 mt-1">
            <ColorPicker
              label="Description Color"
              value={data.descriptionColor}
              onChange={(c) => updateField("descriptionColor", c)}
            />
            <FontSelector
              label="Description Font"
              value={data.descriptionFont}
              onChange={(f) => updateField("descriptionFont", f)}
            />
          </div>
        </div>

        {/* ─── FAQ List ─────────────────────── */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">
              FAQ List
            </label>
            <button
              type="button"
              onClick={addItem}
              className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold text-[#ba8426] bg-[#ba8426]/10 rounded-lg hover:bg-[#ba8426]/20 transition-colors"
            >
              <Plus size={14} />
              Add FAQ
            </button>
          </div>

          {data.items.length === 0 && (
            <p className="text-xs text-[#0f0b0a]/30 italic py-4 text-center">
              No FAQ items yet. Click "Add FAQ" to create one.
            </p>
          )}

          <div className="space-y-3">
            {data.items.map((item, index) => (
              <div
                key={index}
                className="p-4 rounded-lg border border-[#0f0b0a]/5 bg-[#f4efed]/40 space-y-3"
              >
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => moveItem(index, "up")}
                      disabled={index === 0}
                      className="text-[#0f0b0a]/20 hover:text-[#0f0b0a]/50 disabled:opacity-20"
                      title="Move up"
                    >
                      <GripVertical size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveItem(index, "down")}
                      disabled={index === data.items.length - 1}
                      className="text-[#0f0b0a]/20 hover:text-[#0f0b0a]/50 disabled:opacity-20 rotate-180"
                      title="Move down"
                    >
                      <GripVertical size={14} />
                    </button>
                  </div>
                  <span className="text-[10px] font-bold text-[#0f0b0a]/30 uppercase tracking-wider">
                    FAQ #{index + 1}
                  </span>
                  <div className="flex-1" />
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    className="text-[#0f0b0a]/30 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#0f0b0a]/40 uppercase tracking-wider mb-1">
                    Question
                  </label>
                  <input
                    type="text"
                    value={item.question}
                    onChange={(e) => updateItem(index, "question", e.target.value)}
                    className="w-full px-3 py-2 border border-[#0f0b0a]/10 rounded-lg text-sm text-[#0f0b0a] bg-white focus:outline-none focus:ring-2 focus:ring-[#ba8426]/30 focus:border-[#ba8426]/50 transition"
                    placeholder="Enter a question..."
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#0f0b0a]/40 uppercase tracking-wider mb-1">
                    Answer
                  </label>
                  <textarea
                    value={item.answer}
                    onChange={(e) => updateItem(index, "answer", e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-[#0f0b0a]/10 rounded-lg text-sm text-[#0f0b0a] bg-white focus:outline-none focus:ring-2 focus:ring-[#ba8426]/30 focus:border-[#ba8426]/50 transition resize-vertical"
                    placeholder="Enter an answer..."
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ─── Save / Reset ───────────────────── */}
        <div className="flex items-center justify-between pt-2">
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-[#0f0b0a]/50 hover:text-red-500 bg-[#0f0b0a]/5 rounded-lg transition-colors uppercase tracking-[0.1em]"
          >
            <RotateCcw size={14} />
            Reset to Default
          </button>

          <div className="flex items-center gap-3">
            {message && (
              <span className="text-[11px] text-[#0f0b0a]/50">{message}</span>
            )}
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center gap-2 px-5 py-2 bg-[#ba8426] text-white text-sm font-bold rounded-xl hover:bg-[#9e7020] disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm"
            >
              {isSaving ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Save size={16} />
              )}
              Save FAQ Section
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
