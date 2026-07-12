"use client";

import { useState, useEffect } from "react";
import { Save, RotateCcw, Loader2, Check, X, Search, ExternalLink } from "lucide-react";
import ColorPicker from "@/components/admin/ColorPicker";
import FontSelector from "@/components/admin/FontSelector";

// ─── Types ───────────────────────────────────────────────────────────────────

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
  selectedArtistIds: string[]; // ID artist dari database yang dipilih
  artists: Artist[]; // data detail artist untuk preview
}

interface DbArtist {
  id: string;
  name: string;
  email: string;
  bio: string | null;
  specialty: string | null;
  image: string | null;
  socialLinks: any;
  googleCalendarId: string | null;
  workingHours: any;
}

// ─── Default ─────────────────────────────────────────────────────────────────

const defaultData: ArtistsData = {
  title: "ARTISTS",
  titleColor: "#1a1a1a",
  titleFont: "font-serif",
  description:
    "World-class artists specializing in diverse styles — each bringing their unique vision and mastery to every piece.",
  descriptionColor: "#666666",
  descriptionFont: "font-sans",
  selectedArtistIds: [],
  artists: [],
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

function mapDbToArtist(db: DbArtist): Artist {
  const socialLinks = db.socialLinks || {};
  const instagram =
    (typeof socialLinks === "object" && (socialLinks as any).instagram) || "";

  return {
    name: db.name,
    role: db.specialty || "",
    photo: db.image || "",
    instagram: typeof instagram === "string" ? instagram : "",
    bio: db.bio || "",
  };
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function ArtistsSectionEditor() {
  const [data, setData] = useState<ArtistsData>(defaultData);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Daftar artist dari database
  const [dbArtists, setDbArtists] = useState<DbArtist[]>([]);
  const [dbLoading, setDbLoading] = useState(true);

  // Search / filter
  const [searchQuery, setSearchQuery] = useState("");

  // ── Fetch saved appearance data ──────────────────────────────────────────

  useEffect(() => {
    fetchData();
    fetchDbArtists();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/landing-page/artists");
      const json = await res.json();
      setData({
        ...defaultData,
        ...json,
        selectedArtistIds: Array.isArray(json.selectedArtistIds)
          ? json.selectedArtistIds
          : [],
        artists: Array.isArray(json.artists) ? json.artists : [],
      });
    } catch {
      setData(defaultData);
    } finally {
      setLoading(false);
    }
  };

  // ── Fetch database artists ───────────────────────────────────────────────

  const fetchDbArtists = async () => {
    setDbLoading(true);
    try {
      const res = await fetch("/api/admin/artists");
      const json = await res.json();
      setDbArtists(Array.isArray(json.artists) ? json.artists : []);
    } catch {
      setDbArtists([]);
    } finally {
      setDbLoading(false);
    }
  };

  // ── Toggle artist selection ──────────────────────────────────────────────

  const toggleArtist = (artist: DbArtist) => {
    setData((prev) => {
      const isSelected = prev.selectedArtistIds.includes(artist.id);
      const newIds = isSelected
        ? prev.selectedArtistIds.filter((id) => id !== artist.id)
        : [...prev.selectedArtistIds, artist.id];

      const newArtists = isSelected
        ? prev.artists.filter((a) => a.name !== artist.name)
        : [...prev.artists, mapDbToArtist(artist)];

      return { ...prev, selectedArtistIds: newIds, artists: newArtists };
    });
  };

  // ── Save ─────────────────────────────────────────────────────────────────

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

  // ── Filtered db artists ──────────────────────────────────────────────────

  const filteredDbArtists = dbArtists.filter((a) =>
    a.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedCount = data.selectedArtistIds.length;

  // ── Loading ──────────────────────────────────────────────────────────────

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 size={24} className="animate-spin text-[#ba8426]" />
      </div>
    );
  }

  // ── Render ───────────────────────────────────────────────────────────────

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-[#0f0b0a]">Artists Section</h2>
          <p className="text-xs text-[#0f0b0a]/50 mt-0.5">
            Atur judul, deskripsi, dan pilih artist dari database
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-2 text-[11px] font-bold tracking-[0.05em] uppercase text-[#0f0b0a]/50 hover:text-[#0f0b0a] border border-[#0f0b0a]/10 hover:border-[#0f0b0a]/30 rounded-lg transition-colors"
          >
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
        <div
          className={`mb-4 p-3 rounded-lg text-xs font-medium ${
            message.type === "success"
              ? "bg-green-50 text-green-700 border border-green-200"
              : "bg-red-50 text-red-700 border border-red-200"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="space-y-6 bg-white border border-[#0f0b0a]/10 rounded-xl p-6">
        {/* Title */}
        <div>
          <label className="block text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0f0b0a]/50 mb-2">
            Judul Section
          </label>
          <input
            type="text"
            value={data.title}
            onChange={(e) => handleChange("title", e.target.value)}
            className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-2.5 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
          />
          <div className="flex items-center gap-4 mt-2">
            <ColorPicker
              label="Warna Judul"
              value={data.titleColor}
              onChange={(v) => handleChange("titleColor", v)}
            />
            <FontSelector
              label="Font Judul"
              value={data.titleFont}
              onChange={(v) => handleChange("titleFont", v)}
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0f0b0a]/50 mb-2">
            Deskripsi
          </label>
          <textarea
            value={data.description}
            onChange={(e) => handleChange("description", e.target.value)}
            rows={2}
            className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-2.5 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60 resize-none"
          />
          <div className="flex items-center gap-4 mt-2">
            <ColorPicker
              label="Warna Deskripsi"
              value={data.descriptionColor}
              onChange={(v) => handleChange("descriptionColor", v)}
            />
            <FontSelector
              label="Font Deskripsi"
              value={data.descriptionFont}
              onChange={(v) => handleChange("descriptionFont", v)}
            />
          </div>
        </div>

        {/* ── Artist Selection from Database ──────────────────────────────── */}
        <div className="border-t border-[#0f0b0a]/5 pt-5">
          <div className="flex items-center justify-between mb-4">
            <label className="block text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0f0b0a]/50">
              Daftar Artist ({selectedCount} dipilih)
            </label>
            <a
              href="/adminGoldenYellowTattoo/artists"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[10px] font-bold text-[#ba8426] hover:text-[#D4AF37] transition-colors"
            >
              <ExternalLink size={11} /> Kelola Artist
            </a>
          </div>

          {/* Search */}
          <div className="relative mb-4">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C4BCB3]"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari artist..."
              className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 pl-9 pr-4 py-2 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60 rounded"
            />
          </div>

          {/* Artist list from database */}
          {dbLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 size={18} className="animate-spin text-[#ba8426]/50" />
            </div>
          ) : filteredDbArtists.length === 0 ? (
            <div className="text-center py-8 border border-dashed border-[#0f0b0a]/10 rounded-lg">
              <p className="text-xs text-[#0f0b0a]/30">
                {searchQuery
                  ? "Tidak ada artist yang cocok"
                  : "Belum ada artist di database"}
              </p>
              {!searchQuery && (
                <a
                  href="/adminGoldenYellowTattoo/artists"
                  className="inline-flex items-center gap-1 mt-2 px-4 py-2 bg-[#ba8426] hover:bg-[#D4AF37] text-white text-[10px] font-bold tracking-[0.05em] uppercase rounded-lg transition-colors"
                >
                  <ExternalLink size={11} /> Tambah Artist
                </a>
              )}
            </div>
          ) : (
            <div className="space-y-1 max-h-[400px] overflow-y-auto pr-1">
              {filteredDbArtists.map((artist) => {
                const isSelected = data.selectedArtistIds.includes(artist.id);

                return (
                  <button
                    key={artist.id}
                    type="button"
                    onClick={() => toggleArtist(artist)}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg border text-left transition-all ${
                      isSelected
                        ? "border-[#ba8426]/40 bg-[#ba8426]/5 ring-1 ring-[#ba8426]/20"
                        : "border-[#0f0b0a]/6 bg-white hover:border-[#ba8426]/20 hover:bg-[#faf8f6]"
                    }`}
                  >
                    {/* Checkbox */}
                    <div
                      className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                        isSelected
                          ? "bg-[#ba8426] border-[#ba8426]"
                          : "border-[#C4BCB3]/50"
                      }`}
                    >
                      {isSelected && <Check size={12} className="text-white" />}
                    </div>

                    {/* Avatar / Image */}
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#faf8f6] border border-[#0f0b0a]/6 overflow-hidden">
                      {artist.image ? (
                        <img
                          src={artist.image}
                          alt={artist.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#ba8426]/40 font-serif font-bold text-sm">
                          {artist.name.charAt(0)}
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="font-serif font-bold text-sm text-[#0f0b0a] truncate">
                        {artist.name}
                      </p>
                      <p className="text-[10px] text-[#0f0b0a]/40 truncate">
                        {artist.specialty || "—"}
                      </p>
                    </div>

                    {/* Status badge */}
                    <span
                      className={`flex-shrink-0 text-[9px] font-bold px-2 py-0.5 rounded-full ${
                        isSelected
                          ? "bg-[#ba8426]/10 text-[#ba8426]"
                          : "bg-[#0f0b0a]/5 text-[#0f0b0a]/25"
                      }`}
                    >
                      {isSelected ? "Dipilih" : "Pilih"}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Selected artists preview */}
          {data.artists.length > 0 && (
            <div className="mt-5 pt-4 border-t border-[#0f0b0a]/5">
              <p className="text-[9px] font-extrabold tracking-[0.1em] uppercase text-[#0f0b0a]/40 mb-3">
                Preview yang akan tampil di halaman publik
              </p>
              <div className="grid grid-cols-2 gap-2">
                {data.artists.map((artist, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 p-2 bg-[#faf8f6] border border-[#0f0b0a]/5 rounded-lg"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#ba8426]/10 overflow-hidden flex-shrink-0">
                      {artist.photo ? (
                        <img
                          src={artist.photo}
                          alt={artist.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#ba8426]/40 font-bold text-xs">
                          {artist.name?.charAt(0) || "?"}
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-serif font-bold text-[11px] text-[#0f0b0a] truncate">
                        {artist.name}
                      </p>
                      <p className="text-[8px] text-[#0f0b0a]/40 truncate">
                        {artist.role || "—"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}