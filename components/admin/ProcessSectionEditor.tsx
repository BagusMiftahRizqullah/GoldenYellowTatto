"use client";

import { useState, useEffect } from "react";
import { Save, RotateCcw, Loader2, ArrowLeft, Plus, Trash2 } from "lucide-react";
import ColorPicker from "@/components/admin/ColorPicker";
import FontSelector from "@/components/admin/FontSelector";

interface Step { num: string; title: string; desc: string; }

interface Data {
  titleLine1: string; titleLine2: string; titleColor: string; titleFont: string;
  steps: Step[];
}

const defaults: Data = {
  titleLine1: "The", titleLine2: "PROCESS", titleColor: "#1A1A1A", titleFont: "font-serif",
  steps: [
    { num: "01", title: "Consultation", desc: "We listen, sketch,\nand understand\nyour ideas." },
    { num: "02", title: "Design", desc: "We create a custom\ndesign, tailored\nexclusively for you." },
    { num: "03", title: "Appointment", desc: "We prepare everything\nfor your best\nexperience." },
    { num: "04", title: "Tattoo Session", desc: "Detailed craftsmanship,\nhygiene standard,\nand focus." },
    { num: "05", title: "Aftercare", desc: "We guide you through\nthe healing process\nand beyond." },
  ],
};

interface Props { onBack?: () => void; }

export default function ProcessSectionEditor({ onBack }: Props) {
  const [data, setData] = useState<Data>(defaults);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/admin/landing-page/process")
      .then((r) => r.json()).then((j) => setData({ ...defaults, ...j }))
      .catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true); setMessage("");
    try {
      const res = await fetch("/api/admin/landing-page/process", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      setMessage(res.ok ? "✅ Process berhasil disimpan" : "❌ Gagal menyimpan");
    } catch { setMessage("❌ Gagal menyimpan"); }
    finally { setSaving(false); setTimeout(() => setMessage(""), 3000); }
  };

  if (loading) return <div className="flex items-center justify-center py-20"><Loader2 size={24} className="animate-spin text-[#ba8426]" /></div>;

  return (
    <div className="max-w-3xl mx-auto">
      {onBack && <button onClick={onBack} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50 hover:text-[#ba8426] mb-6 transition-colors"><ArrowLeft size={14} />Kembali ke Menu Appearance</button>}
      <div className="bg-white rounded-xl border border-[#ba8426]/10 p-6 space-y-6">
        <h2 className="text-lg font-bold text-[#0f0b0a]">Process Section</h2>

        {/* Title */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Judul Baris 1</label>
            <input type="text" value={data.titleLine1} onChange={(e) => setData({ ...data, titleLine1: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
          </div>
          <div className="space-y-2">
            <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Judul Baris 2</label>
            <input type="text" value={data.titleLine2} onChange={(e) => setData({ ...data, titleLine2: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
          </div>
        </div>
        <div className="flex gap-4">
          <ColorPicker value={data.titleColor} onChange={(v) => setData({ ...data, titleColor: v })} label="Warna" />
          <FontSelector value={data.titleFont} onChange={(v) => setData({ ...data, titleFont: v })} label="Font" />
        </div>

        {/* Steps */}
        <div className="space-y-3">
          <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Langkah Proses</label>
          {data.steps.map((step, i) => (
            <div key={i} className="border border-[#0f0b0a]/10 rounded-lg p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#0f0b0a]/40">Langkah #{i + 1}</span>
                <button onClick={() => setData({ ...data, steps: data.steps.filter((_, idx) => idx !== i) })} className="text-red-400 hover:text-red-600"><Trash2 size={14} /></button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input type="text" value={step.num} onChange={(e) => { const steps = [...data.steps]; steps[i] = { ...steps[i], num: e.target.value }; setData({ ...data, steps }); }} placeholder="Nomor" className="px-3 py-1.5 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                <input type="text" value={step.title} onChange={(e) => { const steps = [...data.steps]; steps[i] = { ...steps[i], title: e.target.value }; setData({ ...data, steps }); }} placeholder="Judul" className="px-3 py-1.5 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
              </div>
              <textarea value={step.desc} onChange={(e) => { const steps = [...data.steps]; steps[i] = { ...steps[i], desc: e.target.value }; setData({ ...data, steps }); }} rows={3} placeholder="Deskripsi" className="w-full px-3 py-1.5 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
            </div>
          ))}
          <button onClick={() => setData({ ...data, steps: [...data.steps, { num: "", title: "", desc: "" }] })} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#ba8426] hover:text-[#d4a03c]"><Plus size={14} />Tambah Langkah</button>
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