"use client";

import { useState, useEffect, useRef } from "react";
import { Save, RotateCcw, Loader2, Plus, Trash2, ImageIcon, GripVertical } from "lucide-react";
import ColorPicker from "@/components/admin/ColorPicker";
import FontSelector from "@/components/admin/FontSelector";
import MediaLibrary from "@/components/admin/MediaLibrary";

interface Artist {
  name: string;
  role: string;
  photo: string;
  instagram: string;
  bio: string;
}

interface ArtistsData {
  title: string;
  titleColor: string;
  titleFont: string;
  description: string;
  descriptionColor: string;
  descriptionFont: string;
  artists: Artist[];
}

const defaultArtist: Artist = {
  name: "",
  role: "",
  photo: "",
  instagram: "",
  bio: "",
};

const defaultData: ArtistsData = {
  title: "ARTISTS",
  titleColor: "#1a1a1a",
  titleFont: "font-serif",
  description: "World-class artists specializing in diverse styles — each bringing their unique vision and mastery to every piece.",
  descriptionColor: "#666666",
  descriptionFont: "font-sans",
  artists: [
    {
      name: "YUDA",
      role: "Founder / Realism",
      photo: "/1persone.png",
      instagram: "https://instagram.com/goldenyellow_bali",
      bio: "With over 10 years of experience, Yuda founded Golden Yellow Tattoo with a vision to create a space where art meets intention.",
    },
    {
      name: "DUKE",
      role: "Japanese / Black & Grey",
      photo: "/2persone.png",
      instagram: "https://instagram.com/goldenyellow_bali",
      bio: "Duke blends traditional Japanese motifs with modern black & grey techniques, crafting tattoos that honor heritage while pushing boundaries.",
    },
    {
      name: "DEVA",
      role: "Realism / Blackwork",
      photo: "/3persone.png",
      instagram: "https://instagram.com/goldenyellow_bali",
      bio: "Deva specializes in hyper-realistic portraits and bold blackwork, turning skin into a canvas for lifelike masterpieces.",
    },
    {
      name: "ADIT",
      role: "Fine Line / Minimalist",
      photo: "/4persone.png",
      instagram: "https://instagram.com/goldenyellow_bali",
      bio: "Adit brings a delicate touch to fine line and minimalist designs, creating elegant, understated tattoos with lasting impact.",
    },
  ],
};

export default function ArtistsSectionEditor() {
  const [data, setData] = useState<ArtistsData>(defaultData);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [mediaOpenForIndex, setMediaOpenForIndex] = useState<number | null>(null);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/landing-page/artists");
      const json = await res.json();
      // Pastikan artists selalu array
      setData({
        ...defaultData,
        ...json,
        artists: Array.isArray(json.artists) ? json.artists : defaultData.artists,
      });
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
      const res = await fetch("/api/admin/landing-page/artists", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.success) {
        setMessage({ type: "success", text: "Artists section berhasil disimpan!" });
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

  const handleChange = (field: keyof ArtistsData, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const handleArtistChange = (index: number, field: keyof Artist, value: string) => {
    setData((prev) => {
      const updated = [...prev.artists];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, artists: updated };
    });
  };

  const addArtist = () => {
    setData((prev) => ({
      ...prev,
      artists: [...prev.artists, { ...defaultArtist }],
    }));
  };

  const removeArtist = (index: number) => {
    setData((prev) => ({
      ...prev,
      artists: prev.artists.filter((_, i) => i !== index),
    }));
  };

  const handleMediaSelect = (url: string) => {
    if (mediaOpenForIndex !== null) {
      handleArtistChange(mediaOpenForIndex, "photo", url);
      setMediaOpenForIndex(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 size={24} className="animate-spin text-[#ba8426]" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-[#0f0b0a]">Artists Section</h2>
          <p className="text-xs text-[#0f0b0a]/50 mt-0.5">Atur judul, deskripsi, dan daftar artist</p>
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

      <div className="space-y-6 bg-white border border-[#0f0b0a]/10 rounded-xl p-6">
        {/* Title */}
        <div>
          <label className="block text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0f0b0a]/50 mb-2">Judul Section</label>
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
            rows={2}
            className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-2.5 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60 resize-none"
          />
          <div className="flex items-center gap-4 mt-2">
            <ColorPicker label="Warna Deskripsi" value={data.descriptionColor} onChange={(v) => handleChange("descriptionColor", v)} />
            <FontSelector label="Font Deskripsi" value={data.descriptionFont} onChange={(v) => handleChange("descriptionFont", v)} />
          </div>
        </div>

        {/* Artists List */}
        <div className="border-t border-[#0f0b0a]/5 pt-5">
          <div className="flex items-center justify-between mb-4">
            <label className="block text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0f0b0a]/50">
              Daftar Artist ({data.artists.length})
            </label>
            <button
              onClick={addArtist}
              className="flex items-center gap-1 px-3 py-1.5 bg-[#ba8426] hover:bg-[#D4AF37] text-white text-[10px] font-bold tracking-[0.05em] uppercase rounded-lg transition-colors"
            >
              <Plus size={12} /> Tambah Artist
            </button>
          </div>

          <div className="space-y-4">
            {data.artists.map((artist, index) => (
              <div key={index} className="border border-[#0f0b0a]/8 rounded-lg p-4 bg-[#faf8f6]/50">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0f0b0a]/40">
                    Artist #{index + 1}
                  </span>
                  <button
                    onClick={() => removeArtist(index)}
                    className="flex items-center gap-1 px-2 py-1 text-[10px] font-bold text-red-600 hover:bg-red-50 rounded transition-colors"
                  >
                    <Trash2 size={11} /> Hapus
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <label className="block text-[8px] font-bold tracking-[0.05em] uppercase text-[#0f0b0a]/35 mb-1">Nama</label>
                    <input
                      type="text"
                      value={artist.name}
                      onChange={(e) => handleArtistChange(index, "name", e.target.value)}
                      placeholder="Nama artist"
                      className="w-full bg-white border border-[#C4BCB3]/35 px-3 py-2 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60 rounded"
                    />
                  </div>
                  <div>
                    <label className="block text-[8px] font-bold tracking-[0.05em] uppercase text-[#0f0b0a]/35 mb-1">Role</label>
                    <input
                      type="text"
                      value={artist.role}
                      onChange={(e) => handleArtistChange(index, "role", e.target.value)}
                      placeholder="Role / spesialisasi"
                      className="w-full bg-white border border-[#C4BCB3]/35 px-3 py-2 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60 rounded"
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="block text-[8px] font-bold tracking-[0.05em] uppercase text-[#0f0b0a]/35 mb-1">Instagram URL</label>
                  <input
                    type="text"
                    value={artist.instagram}
                    onChange={(e) => handleArtistChange(index, "instagram", e.target.value)}
                    placeholder="https://instagram.com/..."
                    className="w-full bg-white border border-[#C4BCB3]/35 px-3 py-2 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60 rounded"
                  />
                </div>

                <div className="mb-3">
                  <label className="block text-[8px] font-bold tracking-[0.05em] uppercase text-[#0f0b0a]/35 mb-1">Bio</label>
                  <textarea
                    value={artist.bio}
                    onChange={(e) => handleArtistChange(index, "bio", e.target.value)}
                    rows={2}
                    placeholder="Bio singkat artist"
                    className="w-full bg-white border border-[#C4BCB3]/35 px-3 py-2 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60 rounded resize-none"
                  />
                </div>

                {/* Photo */}
                <div>
                  <label className="block text-[8px] font-bold tracking-[0.05em] uppercase text-[#0f0b0a]/35 mb-1">Foto</label>
                  <div className="flex items-start gap-3">
                    {/* Preview */}
                    <div className="w-14 h-18 bg-white border border-[#C4BCB3]/35 rounded overflow-hidden flex-shrink-0">
                      {artist.photo ? (
                        <img
                          src={artist.photo}
                          alt={artist.name || "Preview"}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <ImageIcon size={16} className="text-[#C4BCB3]/50" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 flex flex-col gap-2">
                      <input
                        type="text"
                        value={artist.photo}
                        onChange={(e) => handleArtistChange(index, "photo", e.target.value)}
                        placeholder="/path/ke/foto.jpg atau URL"
                        className="w-full bg-white border border-[#C4BCB3]/35 px-3 py-2 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60 rounded"
                      />
                      <button
                        type="button"
                        onClick={() => setMediaOpenForIndex(index)}
                        className="flex items-center gap-1 px-3 py-1.5 bg-[#faf8f6] hover:bg-[#ede8e1] border border-[#C4BCB3]/35 text-[10px] font-bold text-[#0f0b0a]/60 hover:text-[#0f0b0a] rounded transition-colors self-start"
                      >
                        <ImageIcon size={11} /> Pilih dari Media Library
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {data.artists.length === 0 && (
              <div className="text-center py-8 border border-dashed border-[#0f0b0a]/10 rounded-lg">
                <p className="text-xs text-[#0f0b0a]/30 mb-2">Belum ada artist</p>
                <button
                  onClick={addArtist}
                  className="flex items-center gap-1 px-4 py-2 bg-[#ba8426] hover:bg-[#D4AF37] text-white text-[10px] font-bold tracking-[0.05em] uppercase rounded-lg transition-colors mx-auto"
                >
                  <Plus size={12} /> Tambah Artist Pertama
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Media Library Modal */}
      <MediaLibrary
        open={mediaOpenForIndex !== null}
        onSelect={handleMediaSelect}
        onClose={() => setMediaOpenForIndex(null)}
      />
    </div>
  );
}