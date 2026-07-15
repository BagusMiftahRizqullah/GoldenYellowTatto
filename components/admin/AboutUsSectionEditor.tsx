"use client";

import { useState } from "react";
import { Save, RotateCcw, Loader2, ArrowLeft } from "lucide-react";
import ColorPicker from "@/components/admin/ColorPicker";
import FontSelector from "@/components/admin/FontSelector";
import MediaLibrary from "@/components/admin/MediaLibrary";
import {
  useLandingPageSection,
  useUpdateLandingPageSection,
} from "@/hooks/useAdminQueries";

interface AboutData {
  title: string;
  titleColor: string;
  titleFont: string;
  description: string;
  descriptionColor: string;
  descriptionFont: string;
  linkText: string;
  linkUrl: string;
  imageUrl: string;
  rating: number;
  reviewsLabel: string;
  reviewsText: string;
  reviewsLinkText: string;
  reviewsLinkUrl: string;
}

const defaults: AboutData = {
  title: "ABOUT US",
  titleColor: "#ba8426",
  titleFont: "font-serif",
  description:
    "Since 2018, Golden Yellow Tattoo has created original artwork with premium craftsmanship, strict hygiene, and a friendly experience trusted by clients from around the world.",
  descriptionColor: "#1a1a1a",
  descriptionFont: "font-sans",
  linkText: "READ OUR STORY",
  linkUrl: "/about",
  imageUrl: "/about-us.webp",
  rating: 5.0,
  reviewsLabel: "GOOGLE REVIEWS",
  reviewsText: "Trusted by thousands of happy clients from around the world.",
  reviewsLinkText: "VIEW ALL REVIEWS",
  reviewsLinkUrl: "https://g.page/goldenyellowtattoo/review",
};

interface Props {
  onBack?: () => void;
}

export default function AboutUsSectionEditor({ onBack }: Props) {
  const [message, setMessage] = useState("");
  const [mediaOpen, setMediaOpen] = useState(false);

  const { data: fetchedData, isLoading } = useLandingPageSection("about");
  const saveMutation = useUpdateLandingPageSection();

  const resolvedData: AboutData = { ...defaults, ...(fetchedData as Partial<AboutData>) };

  const [data, setData] = useState<AboutData>(resolvedData);

  // Sync fetched data when it arrives (only on initial load)
  const [initialized, setInitialized] = useState(false);
  if (!initialized && fetchedData) {
    setInitialized(true);
    setData({ ...defaults, ...(fetchedData as Partial<AboutData>) });
  }

  const handleSave = async () => {
    setMessage("");
    try {
      await saveMutation.mutateAsync({ section: "about", data: data as unknown as Record<string, unknown> });
      setMessage("✅ About Us berhasil disimpan");
    } catch {
      setMessage("❌ Gagal menyimpan");
    } finally {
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
          Kembali ke Menu Appearance
        </button>
      )}

      <div className="bg-white rounded-xl border border-[#ba8426]/10 p-6 space-y-6">
        <h2 className="text-lg font-bold text-[#0f0b0a]">About Us Section</h2>

        {/* Title */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Judul</label>
          <input
            type="text"
            value={data.title}
            onChange={(e) => setData({ ...data, title: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
          />
          <div className="flex gap-4">
            <ColorPicker value={data.titleColor} onChange={(v) => setData({ ...data, titleColor: v })} label="Warna" />
            <FontSelector value={data.titleFont} onChange={(v) => setData({ ...data, titleFont: v })} label="Font" />
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Deskripsi</label>
          <textarea
            value={data.description}
            onChange={(e) => setData({ ...data, description: e.target.value })}
            rows={4}
            className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426] resize-none"
          />
          <div className="flex gap-4">
            <ColorPicker value={data.descriptionColor} onChange={(v) => setData({ ...data, descriptionColor: v })} label="Warna" />
            <FontSelector value={data.descriptionFont} onChange={(v) => setData({ ...data, descriptionFont: v })} label="Font" />
          </div>
        </div>

        {/* Link */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Teks Link</label>
            <input
              type="text"
              value={data.linkText}
              onChange={(e) => setData({ ...data, linkText: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">URL Link</label>
            <input
              type="text"
              value={data.linkUrl}
              onChange={(e) => setData({ ...data, linkUrl: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
            />
          </div>
        </div>

        {/* Image */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Gambar</label>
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
              Pilih Media
            </button>
          </div>
        </div>

        {/* Reviews */}
        <div className="space-y-3 border-t border-[#0f0b0a]/5 pt-4">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Review Section</label>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Label Review</label>
              <input
                type="text"
                value={data.reviewsLabel}
                onChange={(e) => setData({ ...data, reviewsLabel: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Rating</label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="5"
                value={data.rating}
                onChange={(e) => setData({ ...data, rating: parseFloat(e.target.value) || 0 })}
                className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Teks Review</label>
            <input
              type="text"
              value={data.reviewsText}
              onChange={(e) => setData({ ...data, reviewsText: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Teks Link Review</label>
              <input
                type="text"
                value={data.reviewsLinkText}
                onChange={(e) => setData({ ...data, reviewsLinkText: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">URL Link Review</label>
              <input
                type="text"
                value={data.reviewsLinkUrl}
                onChange={(e) => setData({ ...data, reviewsLinkUrl: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]"
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-[#0f0b0a]/5">
          <button
            onClick={() => setData(defaults)}
            className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/40 hover:text-[#ba8426] transition-colors"
          >
            <RotateCcw size={14} />
            Reset ke Default
          </button>
          <div className="flex items-center gap-4">
            {message && <span className="text-xs text-[#0f0b0a]/60">{message}</span>}
            <button
              onClick={handleSave}
              disabled={saveMutation.isPending}
              className="flex items-center gap-2 bg-[#ba8426] hover:bg-[#d4a03c] text-white text-[11px] font-bold tracking-[0.1em] uppercase py-2.5 px-6 rounded-lg transition-all duration-300 disabled:opacity-50"
            >
              {saveMutation.isPending ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Save size={14} />
              )}
              Simpan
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