"use client";

import { useEffect, useState, useCallback } from "react";
import { Plus, Pencil, Trash2, Users, Globe, Calendar, X, Mail, ImageIcon } from "lucide-react";
import Image from "next/image";
import MediaLibrary from "@/components/admin/MediaLibrary";

interface Artist {
  id: string;
  name: string;
  email: string;
  bio: string | null;
  specialty: string | null;
  image: string | null;
  socialLinks: Record<string, string> | null;
  googleCalendarId: string | null;
  workingHours: Record<string, string[]> | null;
  createdAt: string;
  updatedAt: string;
  _count: { bookings: number; portfolioItems: number };
}

interface ArtistForm {
  name: string;
  email: string;
  bio: string;
  specialty: string;
  image: string;
  instagram: string;
  tiktok: string;
  website: string;
  googleCalendarId: string;
}

const emptyForm: ArtistForm = {
  name: "",
  email: "",
  bio: "",
  specialty: "",
  image: "",
  instagram: "",
  tiktok: "",
  website: "",
  googleCalendarId: "",
};

export default function ArtistsPage() {
  const [artists, setArtists] = useState<Artist[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<{ open: boolean; artist?: Artist }>({ open: false });
  const [form, setForm] = useState<ArtistForm>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [mediaLibraryOpen, setMediaLibraryOpen] = useState(false);

  const fetchArtists = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/artists");
      const data = await res.json();
      setArtists(data.artists);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchArtists();
  }, [fetchArtists]);

  const openCreate = () => {
    setForm(emptyForm);
    setError("");
    setModal({ open: true });
  };

  const openEdit = (artist: Artist) => {
    const social = (artist.socialLinks as Record<string, string>) || {};
    setForm({
      name: artist.name,
      email: artist.email,
      bio: artist.bio || "",
      specialty: artist.specialty || "",
      image: artist.image || "",
      instagram: social.instagram || "",
      tiktok: social.tiktok || "",
      website: social.website || "",
      googleCalendarId: artist.googleCalendarId || "",
    });
    setError("");
    setModal({ open: true, artist });
  };

  const closeModal = () => {
    setModal({ open: false });
    setForm(emptyForm);
    setError("");
  };

  const handleSubmit = async () => {
    setError("");
    if (!form.name.trim() || !form.email.trim()) {
      setError("Name and email are required");
      return;
    }

    setSubmitting(true);
    try {
      const socialLinks: Record<string, string> = {};
      if (form.instagram.trim()) socialLinks.instagram = form.instagram.trim();
      if (form.tiktok.trim()) socialLinks.tiktok = form.tiktok.trim();
      if (form.website.trim()) socialLinks.website = form.website.trim();

      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        bio: form.bio.trim() || null,
        specialty: form.specialty.trim() || null,
        image: form.image.trim() || null,
        socialLinks: Object.keys(socialLinks).length > 0 ? socialLinks : null,
        googleCalendarId: form.googleCalendarId.trim() || null,
      };

      if (modal.artist) {
        await fetch("/api/admin/artists", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: modal.artist.id, ...payload }),
        });
      } else {
        await fetch("/api/admin/artists", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      closeModal();
      fetchArtists();
    } catch {
      setError("Failed to save data");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (artist: Artist) => {
    if (!confirm(`Are you sure you want to delete "${artist.name}"? Related booking & portfolio data will be affected.`)) return;
    try {
      await fetch("/api/admin/artists", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: artist.id }),
      });
      fetchArtists();
    } catch {
      alert("Failed to delete artist");
    }
  };

  const setField = (field: keyof ArtistForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  // Inline SVG social icons (lucide-react v1.23 belum punya Instagram/Music)
  const InstagramIcon = () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="5" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
  const TikTokIcon = () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 12a4 4 0 1 0 8 0V4a2 2 0 0 0-2-2h-1a6 6 0 0 0 6 6" />
      <line x1="12" y1="6" x2="12" y2="12" />
    </svg>
  );

  function socialIcon(platform: string) {
    switch (platform) {
      case "instagram":
        return <InstagramIcon />;
      case "tiktok":
        return <TikTokIcon />;
      default:
        return <Globe size={12} />;
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold text-[#0f0b0a]">Artists</h1>
            <p className="text-xs text-[#0f0b0a]/50 mt-0.5">
              Manage artist / tattoo artist data
            </p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#ba8426] text-white text-xs font-semibold rounded-lg hover:bg-[#c9952f] transition-all shadow-sm"
        >
          <Plus size={16} />
          Add Artist
        </button>
      </div>

      {/* Artists Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl border border-[#ba8426]/10 p-6 animate-pulse">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#ba8426]/10" />
                <div className="space-y-2 flex-1">
                  <div className="h-3 bg-[#ba8426]/10 rounded w-2/3" />
                  <div className="h-2.5 bg-[#ba8426]/5 rounded w-1/2" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : artists.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-dashed border-[#ba8426]/20">
          <Users size={40} className="mx-auto text-[#ba8426]/30" />
          <p className="mt-3 text-sm text-[#0f0b0a]/40">No artist data yet</p>
          <button
            onClick={openCreate}
            className="mt-3 text-xs text-[#ba8426] hover:underline font-medium"
          >
            Add first artist →
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {artists.map((artist) => {
            const social = (artist.socialLinks as Record<string, string>) || {};
            return (
              <div
                key={artist.id}
                className="bg-white rounded-xl border border-[#ba8426]/10 hover:border-[#ba8426]/30 hover:shadow-md transition-all p-6 group"
              >
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="w-14 h-14 rounded-full bg-[#ba8426]/10 overflow-hidden shrink-0 flex items-center justify-center">
                    {artist.image ? (
                      <Image
                        src={artist.image}
                        alt={artist.name}
                        width={56}
                        height={56}
                        className="object-cover w-full h-full"
                        unoptimized
                      />
                    ) : (
                      <Users size={22} className="text-[#ba8426]/50" />
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-[#0f0b0a] truncate">{artist.name}</h3>
                    <p className="text-[11px] text-[#0f0b0a]/40 flex items-center gap-1 mt-0.5">
                      <Mail size={11} />
                      {artist.email}
                    </p>
                    {artist.specialty && (
                      <span className="inline-block mt-1.5 px-2 py-0.5 bg-[#ba8426]/10 text-[#ba8426] rounded-full text-[10px] font-semibold">
                        {artist.specialty}
                      </span>
                    )}
                  </div>
                </div>

                {/* Bio */}
                {artist.bio && (
                  <p className="mt-3 text-[11px] text-[#0f0b0a]/60 leading-relaxed line-clamp-2">
                    {artist.bio}
                  </p>
                )}

                {/* Social links */}
                {Object.keys(social).length > 0 && (
                  <div className="flex items-center gap-2 mt-3">
                    {Object.entries(social).map(([platform, url]) => (
                      <a
                        key={platform}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-7 h-7 flex items-center justify-center rounded-full bg-[#ba8426]/10 text-[#ba8426] hover:bg-[#ba8426] hover:text-white transition-all"
                        title={platform}
                      >
                        {socialIcon(platform)}
                      </a>
                    ))}
                  </div>
                )}

                {/* Stats row */}
                <div className="flex items-center gap-4 mt-4 pt-3 border-t border-[#ba8426]/10">
                  <div className="text-[10px] text-[#0f0b0a]/40">
                    <span className="font-semibold text-[#0f0b0a]/70">{artist._count.bookings}</span> Booking
                  </div>
                  <div className="text-[10px] text-[#0f0b0a]/40">
                    <span className="font-semibold text-[#0f0b0a]/70">{artist._count.portfolioItems}</span> Portfolio
                  </div>
                  <div className="flex-1" />
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => openEdit(artist)}
                      className="w-7 h-7 flex items-center justify-center rounded-lg text-[#0f0b0a]/40 hover:text-[#ba8426] hover:bg-[#ba8426]/10 transition-all"
                      title="Edit"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => handleDelete(artist)}
                      className="w-7 h-7 flex items-center justify-center rounded-lg text-[#0f0b0a]/40 hover:text-red-500 hover:bg-red-50 transition-all"
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ========== MEDIA LIBRARY ========== */}
      <MediaLibrary
        open={mediaLibraryOpen}
        onClose={() => setMediaLibraryOpen(false)}
        onSelect={(url) => {
          setField("image", url);
          setMediaLibraryOpen(false);
        }}
        title="Select Artist Photo"
        prefix="artists/"
      />

      {/* ========== MODAL ========== */}
      {modal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={closeModal} />
          <div className="relative bg-white rounded-2xl border border-[#ba8426]/20 shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 animate-in fade-in zoom-in-95">
            {/* Modal header */}
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-bold text-[#0f0b0a]">
                {modal.artist ? "Edit Artist" : "Add Artist"}
              </h2>
              <button
                onClick={closeModal}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-[#0f0b0a]/40 hover:text-[#0f0b0a] hover:bg-[#ba8426]/10 transition-all"
              >
                <X size={18} />
              </button>
            </div>

            {/* Error */}
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-600">{error}</div>
            )}

            {/* Form */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-[#0f0b0a]/60 uppercase tracking-wider mb-1">
                    Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setField("name", e.target.value)}
                    placeholder="Artist name"
                    className="w-full px-3 py-2.5 border border-[#ba8426]/20 rounded-lg text-xs focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-[#0f0b0a]/60 uppercase tracking-wider mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setField("email", e.target.value)}
                    placeholder="artist@email.com"
                    className="w-full px-3 py-2.5 border border-[#ba8426]/20 rounded-lg text-xs focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426] transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#0f0b0a]/60 uppercase tracking-wider mb-1">
                  Specialty
                </label>
                <input
                  type="text"
                  value={form.specialty}
                  onChange={(e) => setField("specialty", e.target.value)}
                  placeholder="e.g. Realism, Traditional, Fineline"
                  className="w-full px-3 py-2.5 border border-[#ba8426]/20 rounded-lg text-xs focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426] transition-all"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#0f0b0a]/60 uppercase tracking-wider mb-1">
                  Bio
                </label>
                <textarea
                  value={form.bio}
                  onChange={(e) => setField("bio", e.target.value)}
                  placeholder="Brief description about the artist..."
                  rows={3}
                  className="w-full px-3 py-2.5 border border-[#ba8426]/20 rounded-lg text-xs focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426] transition-all resize-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#0f0b0a]/60 uppercase tracking-wider mb-1">
                  Photo URL
                </label>
                <div className="flex items-stretch gap-2">
                  <input
                    type="url"
                    value={form.image}
                    onChange={(e) => setField("image", e.target.value)}
                    placeholder="https://..."
                    className="flex-1 px-3 py-2.5 border border-[#ba8426]/20 rounded-lg text-xs focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426] transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setMediaLibraryOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-2.5 bg-[#ba8426]/10 text-[#ba8426] text-xs font-semibold rounded-lg hover:bg-[#ba8426]/20 transition-all border border-[#ba8426]/20 shrink-0"
                  >
                    <ImageIcon size={14} />
                    Select
                  </button>
                </div>
                {form.image && (
                  <div className="mt-2 w-16 h-16 rounded-xl overflow-hidden bg-[#ba8426]/5">
                    <Image
                      src={form.image}
                      alt="Preview"
                      width={64}
                      height={64}
                      className="object-cover w-full h-full"
                      unoptimized
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Social Links */}
              <div className="border-t border-[#ba8426]/10 pt-4">
                <p className="text-[10px] font-bold text-[#0f0b0a]/60 uppercase tracking-wider mb-3">
                  Social Media
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="flex items-center gap-1 text-[10px] font-semibold text-[#0f0b0a]/50 mb-1">
                      <InstagramIcon /> Instagram
                    </label>
                    <input
                      type="url"
                      value={form.instagram}
                      onChange={(e) => setField("instagram", e.target.value)}
                      placeholder="https://instagram.com/..."
                      className="w-full px-3 py-2.5 border border-[#ba8426]/20 rounded-lg text-xs focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426] transition-all"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-1 text-[10px] font-semibold text-[#0f0b0a]/50 mb-1">
                      <TikTokIcon /> TikTok
                    </label>
                    <input
                      type="url"
                      value={form.tiktok}
                      onChange={(e) => setField("tiktok", e.target.value)}
                      placeholder="https://tiktok.com/@..."
                      className="w-full px-3 py-2.5 border border-[#ba8426]/20 rounded-lg text-xs focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426] transition-all"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-1 text-[10px] font-semibold text-[#0f0b0a]/50 mb-1">
                      <Globe size={12} /> Website
                    </label>
                    <input
                      type="url"
                      value={form.website}
                      onChange={(e) => setField("website", e.target.value)}
                      placeholder="https://..."
                      className="w-full px-3 py-2.5 border border-[#ba8426]/20 rounded-lg text-xs focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426] transition-all"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#0f0b0a]/60 uppercase tracking-wider mb-1">
                  <Calendar size={12} className="inline mr-1" />
                  Google Calendar ID
                </label>
                <input
                  type="text"
                  value={form.googleCalendarId}
                  onChange={(e) => setField("googleCalendarId", e.target.value)}
                  placeholder="Calendar ID for booking sync..."
                  className="w-full px-3 py-2.5 border border-[#ba8426]/20 rounded-lg text-xs focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426] transition-all"
                />
              </div>
            </div>

            {/* Modal footer */}
            <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-[#ba8426]/10">
              <button
                onClick={closeModal}
                className="px-4 py-2.5 text-xs font-semibold text-[#0f0b0a]/50 hover:text-[#0f0b0a] hover:bg-[#ba8426]/5 rounded-lg transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="px-5 py-2.5 bg-[#ba8426] text-white text-xs font-semibold rounded-lg hover:bg-[#c9952f] transition-all disabled:opacity-50 shadow-sm"
              >
                {submitting ? "Saving..." : modal.artist ? "Save Changes" : "Add Artist"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}