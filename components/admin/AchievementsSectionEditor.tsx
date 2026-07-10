"use client";

import { useState, useEffect } from "react";
import { Save, RotateCcw, Loader2, ArrowLeft, Plus, Trash2 } from "lucide-react";
import ColorPicker from "@/components/admin/ColorPicker";
import FontSelector from "@/components/admin/FontSelector";

interface Item { value: string; label: string; }

interface Data {
  title: string; titleColor: string; titleFont: string;
  items: Item[];
}

const defaults: Data = {
  title: "OUR ACHIEVEMENTS", titleColor: "#1a1a1a", titleFont: "font-serif",
  items: [
    { value: "5,000+", label: "Happy Clients" },
    { value: "8+", label: "Years Experience" },
    { value: "15+", label: "Award Winning" },
    { value: "4.9", label: "Google Rating" },
  ],
};

interface Props { onBack?: () => void; }

export default function AchievementsSectionEditor({ onBack }: Props) {
  const [data, setData] = useState<Data>(defaults);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/admin/landing-page/achievements")
      .then((r) => r.json()).then((j) => setData({ ...defaults, ...j }))
      .catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true); setMessage("");
    try {
      const res = await fetch("/api/admin/landing-page/achievements", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      setMessage(res.ok ? "✅ Achievements berhasil disimpan" : "❌ Gagal menyimpan");
    } catch { setMessage("❌ Gagal menyimpan"); }
    finally { setSaving(false); setTimeout(() => setMessage(""), 3000); }
  };

  if (loading) return <div className="flex items-center justify-center py-20"><Loader2 size={24} className="animate-spin text-[#ba8426]" /></div>;

  return (
    <div className="max-w-3xl mx-auto">
      {onBack && <button onClick={onBack} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50 hover:text-[#ba8426] mb-6 transition-colors"><ArrowLeft size={14} />Kembali ke Menu Appearance</button>}
      <div className="bg-white rounded-xl border border-[#ba8426]/10 p-6 space-y-6">
        <h2 className="text-lg font-bold text-[#0f0b0a]">Achievements Section</h2>
        <div className="space-y-2">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Judul</label>
          <input type="text" value={data.title} onChange={(e) => setData({ ...data, title: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
          <div className="flex gap-4">
            <ColorPicker value={data.titleColor} onChange={(v) => setData({ ...data, titleColor: v })} label="Warna" />
            <FontSelector value={data.titleFont} onChange={(v) => setData({ ...data, titleFont: v })} label="Font" />
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Item Pencapaian</label>
          {data.items.map((item, i) => (
            <div key={i} className="flex gap-3 items-center">
              <input type="text" value={item.value} onChange={(e) => { const items = [...data.items]; items[i] = { ...items[i], value: e.target.value }; setData({ ...data, items }); }} className="flex-1 px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" placeholder="Nilai" />
              <input type="text" value={item.label} onChange={(e) => { const items = [...data.items]; items[i] = { ...items[i], label: e.target.value }; setData({ ...data, items }); }} className="flex-1 px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" placeholder="Label" />
              <button onClick={() => setData({ ...data, items: data.items.filter((_, idx) => idx !== i) })} className="text-red-400 hover:text-red-600"><Trash2 size={16} /></button>
            </div>
          ))}
          <button onClick={() => setData({ ...data, items: [...data.items, { value: "", label: "" }] })} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#ba8426] hover:text-[#d4a03c]"><Plus size={14} />Tambah Item</button>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-[#0f0b0a]/5">
          <button onClick={() => setData(defaults)} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/40 hover:text-[#ba8426] transition-colors"><RotateCcw size={14} />Reset ke Default</button>
          <div className="flex items-center gap-4">
            {message && <span className="text-xs text-[#0f0b0a]/60">{message}</span>}
            <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 bg-[#ba8426] hover:bg-[#d4a03c] text-white text-[11px] font-bold tracking-[0.1em] uppercase py-2.5 px-6 rounded-lg transition-all duration-300 disabled:opacity-50">{saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}Simpan</button>
          </div>
        </div>
      </div>
    </div>
  );
}