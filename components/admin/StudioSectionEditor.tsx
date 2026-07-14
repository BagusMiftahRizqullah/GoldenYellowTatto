"use client";

import { useState, useEffect } from "react";
import { Save, RotateCcw, Loader2, ArrowLeft, Plus, Trash2, Upload } from "lucide-react";
import ColorPicker from "@/components/admin/ColorPicker";
import FontSelector from "@/components/admin/FontSelector";
import MediaLibrary from "@/components/admin/MediaLibrary";

interface Feature { icon: string; title: string; desc: string; }

interface Data {
  title: string; titleColor: string; titleFont: string;
  description: string; descriptionColor: string; descriptionFont: string;
  imageUrl: string;
  features: Feature[];
}

const defaults: Data = {
  title: "THE STUDIO", titleColor: "#1a1a1a", titleFont: "font-serif",
  description: "A space designed for creativity, comfort, and the highest standards of hygiene.",
  descriptionColor: "#666666", descriptionFont: "font-sans",
  imageUrl: "/bg-about-us.webp",
  features: [
    { icon: "hygiene", title: "Medical-Grade Sterilization", desc: "Autoclave sterilized equipment for your safety." },
    { icon: "space", title: "Private Suites", desc: "Enjoy your session in a comfortable, private room." },
    { icon: "art", title: "Creative Atmosphere", desc: "A gallery-like space that inspires art." },
  ],
};

interface Props { onBack?: () => void; }

export default function StudioSectionEditor({ onBack }: Props) {
  const [data, setData] = useState<Data>(defaults);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [mediaOpen, setMediaOpen] = useState(false);

  useEffect(() => {
    fetch("/api/admin/landing-page/studio")
      .then((r) => r.json()).then((j) => setData({ ...defaults, ...j }))
      .catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true); setMessage("");
    try {
      const res = await fetch("/api/admin/landing-page/studio", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      setMessage(res.ok ? "✅ Studio berhasil disimpan" : "❌ Gagal menyimpan");
    } catch { setMessage("❌ Gagal menyimpan"); }
    finally { setSaving(false); setTimeout(() => setMessage(""), 3000); }
  };

  if (loading) return <div className="flex items-center justify-center py-20"><Loader2 size={24} className="animate-spin text-[#ba8426]" /></div>;

  return (
    <div className="max-w-3xl mx-auto">
      {onBack && <button onClick={onBack} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50 hover:text-[#ba8426] mb-6 transition-colors"><ArrowLeft size={14} />Kembali ke Menu Appearance</button>}
      <div className="bg-white rounded-xl border border-[#ba8426]/10 p-6 space-y-6">
        <h2 className="text-lg font-bold text-[#0f0b0a]">Studio Section</h2>

        {/* Title */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Judul</label>
          <input type="text" value={data.title} onChange={(e) => setData({ ...data, title: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
          <div className="flex gap-4">
            <ColorPicker value={data.titleColor} onChange={(v) => setData({ ...data, titleColor: v })} label="Warna" />
            <FontSelector value={data.titleFont} onChange={(v) => setData({ ...data, titleFont: v })} label="Font" />
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Deskripsi</label>
          <textarea value={data.description} onChange={(e) => setData({ ...data, description: e.target.value })} rows={2} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
          <div className="flex gap-4">
            <ColorPicker value={data.descriptionColor} onChange={(v) => setData({ ...data, descriptionColor: v })} label="Warna" />
            <FontSelector value={data.descriptionFont} onChange={(v) => setData({ ...data, descriptionFont: v })} label="Font" />
          </div>
        </div>

        {/* Image */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">URL Gambar</label>
          <div className="flex gap-2">
            <input type="text" value={data.imageUrl} onChange={(e) => setData({ ...data, imageUrl: e.target.value })} className="flex-1 px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
            <button
              type="button"
              onClick={() => setMediaOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-[11px] font-bold text-[#0f0b0a]/60 hover:text-[#ba8426] hover:border-[#ba8426]/40 transition-all shrink-0"
            >
              <Upload size={14} />
              Browse
            </button>
          </div>
        </div>

        {/* Features */}
        <div className="space-y-3">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Fitur Studio</label>
          {data.features.map((f, i) => (
            <div key={i} className="border border-[#0f0b0a]/10 rounded-lg p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#0f0b0a]/40">Fitur #{i + 1}</span>
                <button onClick={() => setData({ ...data, features: data.features.filter((_, idx) => idx !== i) })} className="text-red-400 hover:text-red-600"><Trash2 size={14} /></button>
              </div>
              <input type="text" value={f.icon} onChange={(e) => { const features = [...data.features]; features[i] = { ...features[i], icon: e.target.value }; setData({ ...data, features }); }} placeholder="Icon" className="w-full px-3 py-1.5 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
              <input type="text" value={f.title} onChange={(e) => { const features = [...data.features]; features[i] = { ...features[i], title: e.target.value }; setData({ ...data, features }); }} placeholder="Judul" className="w-full px-3 py-1.5 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
              <input type="text" value={f.desc} onChange={(e) => { const features = [...data.features]; features[i] = { ...features[i], desc: e.target.value }; setData({ ...data, features }); }} placeholder="Deskripsi" className="w-full px-3 py-1.5 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
            </div>
          ))}
          <button onClick={() => setData({ ...data, features: [...data.features, { icon: "", title: "", desc: "" }] })} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#ba8426] hover:text-[#d4a03c]"><Plus size={14} />Tambah Fitur</button>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-[#0f0b0a]/5">
          <button onClick={() => setData(defaults)} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/40 hover:text-[#ba8426] transition-colors"><RotateCcw size={14} />Reset ke Default</button>
          <div className="flex items-center gap-4">
            {message && <span className="text-xs text-[#0f0b0a]/60">{message}</span>}
            <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 bg-[#ba8426] hover:bg-[#d4a03c] text-white text-[11px] font-bold tracking-[0.1em] uppercase py-2.5 px-6 rounded-lg transition-all duration-300 disabled:opacity-50">{saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}Simpan</button>
          </div>
        </div>
      </div>

      <MediaLibrary
        open={mediaOpen}
        onClose={() => setMediaOpen(false)}
        onSelect={(url) => setData({ ...data, imageUrl: url })}
        title="Pilih Gambar Studio"
        prefix="studio/"
      />
    </div>
  );
}
