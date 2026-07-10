"use client";

import { useState, useEffect } from "react";
import { Save, RotateCcw, Loader2 } from "lucide-react";
import ColorPicker from "@/components/admin/ColorPicker";
import FontSelector from "@/components/admin/FontSelector";

interface ContactData {
  title: string;
  titleColor: string;
  titleFont: string;
  description: string;
  descriptionColor: string;
  descriptionFont: string;
  address: string;
  phone: string;
  email: string;
  googleMapsEmbedUrl: string;
}

const defaultData: ContactData = {
  title: "CONTACT US",
  titleColor: "#1a1a1a",
  titleFont: "font-serif",
  description: "Get in touch with us. We'd love to hear from you.",
  descriptionColor: "#666666",
  descriptionFont: "font-sans",
  address: "Jl. Sunset Road No. 88, Seminyak, Bali",
  phone: "+62 812-3456-7890",
  email: "hello@goldenyellowtattoo.com",
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!...",
};

export default function ContactSectionEditor() {
  const [data, setData] = useState<ContactData>(defaultData);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/landing-page/page_contact");
      const json = await res.json();
      setData(json);
    } catch {
      setData(defaultData);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/landing-page/page_contact", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.success) {
        setMessage({ type: "success", text: "Contact page berhasil disimpan!" });
      } else {
        setMessage({ type: "error", text: json.error || "Gagal menyimpan" });
      }
    } catch {
      setMessage({ type: "error", text: "Gagal menyimpan data" });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setData(defaultData);
    setMessage(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 size={24} className="animate-spin text-[#ba8426]" />
      </div>
    );
  }

  const handleChange = (field: keyof ContactData, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-[#0f0b0a]">Contact Page</h2>
          <p className="text-xs text-[#0f0b0a]/50 mt-0.5">Atur judul, deskripsi, dan informasi kontak</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleReset} className="flex items-center gap-1.5 px-3 py-2 text-[11px] font-bold tracking-[0.05em] uppercase text-[#0f0b0a]/50 hover:text-[#0f0b0a] border border-[#0f0b0a]/10 hover:border-[#0f0b0a]/30 rounded-lg transition-colors">
            <RotateCcw size={13} /> Reset
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#ba8426] hover:bg-[#D4AF37] text-white text-[11px] font-bold tracking-[0.05em] uppercase rounded-lg transition-colors disabled:opacity-60"
          >
            {saving ? <Loader2 size={13} className="animate-spin" /> : <Save size={13} />}
            {saving ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      </div>

      {message && (
        <div className={`mb-4 p-3 rounded-lg text-xs font-medium ${message.type === "success" ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"}`}>
          {message.text}
        </div>
      )}

      <div className="space-y-5 bg-white border border-[#0f0b0a]/10 rounded-xl p-6">
        {/* Title */}
        <div>
          <label className="block text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0f0b0a]/50 mb-2">Judul Halaman</label>
          <input
            type="text"
            value={data.title}
            onChange={(e) => handleChange("title", e.target.value)}
            className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-2.5 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
          />
          <div className="flex items-center gap-4 mt-2">
            <ColorPicker label="Warna Judul" value={data.titleColor} onChange={(v) => handleChange("titleColor", v)} />
            <FontSelector label="Font Judul" value={data.titleFont} onChange={(v) => handleChange("titleFont", v)} />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0f0b0a]/50 mb-2">Deskripsi</label>
          <textarea
            value={data.description}
            onChange={(e) => handleChange("description", e.target.value)}
            rows={3}
            className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-2.5 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60 resize-none"
          />
          <div className="flex items-center gap-4 mt-2">
            <ColorPicker label="Warna Deskripsi" value={data.descriptionColor} onChange={(v) => handleChange("descriptionColor", v)} />
            <FontSelector label="Font Deskripsi" value={data.descriptionFont} onChange={(v) => handleChange("descriptionFont", v)} />
          </div>
        </div>

        {/* Address */}
        <div className="border-t border-[#0f0b0a]/5 pt-5">
          <label className="block text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0f0b0a]/50 mb-3">Informasi Kontak</label>
          <div className="space-y-4">
            <div>
              <label className="block text-[9px] font-bold tracking-[0.05em] uppercase text-[#0f0b0a]/35 mb-1.5">Alamat</label>
              <input
                type="text"
                value={data.address}
                onChange={(e) => handleChange("address", e.target.value)}
                className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-2.5 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
              />
            </div>
            <div>
              <label className="block text-[9px] font-bold tracking-[0.05em] uppercase text-[#0f0b0a]/35 mb-1.5">Telepon</label>
              <input
                type="text"
                value={data.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-2.5 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
              />
            </div>
            <div>
              <label className="block text-[9px] font-bold tracking-[0.05em] uppercase text-[#0f0b0a]/35 mb-1.5">Email</label>
              <input
                type="email"
                value={data.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-2.5 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
              />
            </div>
            <div>
              <label className="block text-[9px] font-bold tracking-[0.05em] uppercase text-[#0f0b0a]/35 mb-1.5">Google Maps Embed URL</label>
              <input
                type="text"
                value={data.googleMapsEmbedUrl}
                onChange={(e) => handleChange("googleMapsEmbedUrl", e.target.value)}
                className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-2.5 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}