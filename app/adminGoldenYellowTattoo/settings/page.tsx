"use client";

import { useState } from "react";
import { Save, Loader2, CheckCircle, Upload } from "lucide-react";
import Image from "next/image";
import MediaLibrary from "@/components/admin/MediaLibrary";
import { useAdminSettings, useUpdateAdminSettings } from "@/hooks/useAdminQueries";

const SETTING_KEYS = [
  // Metadata
  "site_title",
  "site_description",
  "site_keywords",
  // Branding
  "navbar_logo",
  "favicon",
  // Social Media (Contact Us modal)
  "social_whatsapp",
  "social_instagram",
  "social_facebook",
  // Footer
  "footer_logo",
  "footer_text",
  "footer_address",
  "footer_email",
  "footer_instagram",
  "footer_tiktok",
  "footer_whatsapp",
  "footer_google_maps",
] as const;

type SettingKey = (typeof SETTING_KEYS)[number];

export default function SettingsPage() {
  const { data: settingsData, isLoading } = useAdminSettings();
  const updateMutation = useUpdateAdminSettings();

  const [values, setValues] = useState<Record<SettingKey, string> | null>(null);
  const [saved, setSaved] = useState(false);

  // MediaLibrary state
  const [mediaOpen, setMediaOpen] = useState(false);
  const [mediaTarget, setMediaTarget] = useState<SettingKey | null>(null);

  const currentValues = values ?? (SETTING_KEYS.reduce((acc, k) => {
    acc[k] = settingsData?.[k] ?? "";
    return acc;
  }, {} as Record<SettingKey, string>));

  const handleChange = (key: SettingKey, value: string) => {
    setValues((prev) => ({ ...(prev ?? currentValues), [key]: value }));
  };

  const openMediaLibrary = (key: SettingKey) => {
    setMediaTarget(key);
    setMediaOpen(true);
  };

  const handleMediaSelect = (url: string) => {
    if (mediaTarget) {
      handleChange(mediaTarget, url);
    }
    setMediaOpen(false);
    setMediaTarget(null);
  };

  const handleSave = () => {
    updateMutation.mutate(currentValues, {
      onSuccess: () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      },
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 size={24} className="animate-spin text-[#ba8426]" />
      </div>
    );
  }

  const inputClass =
    "w-full px-4 py-3 border border-[#ba8426]/10 bg-[#f4efed]/30 text-[#1a1512] text-sm rounded-none focus:outline-none focus:border-[#ba8426]/50 transition-colors";
  const labelClass =
    "block text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#A89F91] mb-2";
  const hintClass = "text-[9px] text-[#A89F91]/60 mt-1";
  const sectionClass =
    "bg-white border border-[#C4BCB3]/40 rounded-xl p-6 space-y-4";
  const sectionTitleClass =
    "text-sm font-extrabold text-[#1A1A1A] tracking-[0.08em] uppercase flex items-center gap-2";

  return (
    <div className="space-y-8 max-w-3xl">
      {/* Header */}
      <div>
        <h2 className="text-xl font-extrabold text-[#1A1A1A] tracking-[0.1em] uppercase">
          Settings
        </h2>
        <p className="text-xs text-[#1A1A1A]/50 mt-1">
          Konfigurasi metadata website, branding, dan footer
        </p>
      </div>

      {/* Metadata Section */}
      <div className={sectionClass}>
        <h3 className={sectionTitleClass}>
          <span className="w-1 h-4 bg-[#D4AF37]" />
          Website Metadata
        </h3>

        <div>
          <label className={labelClass}>Site Title</label>
          <input
            type="text"
            value={currentValues.site_title}
            onChange={(e) => handleChange("site_title", e.target.value)}
            placeholder="Golden Yellow Tattoo"
            className={inputClass}
          />
          <p className={hintClass}>
            Judul website yang tampil di tab browser dan hasil pencarian
          </p>
        </div>

        <div>
          <label className={labelClass}>Meta Description</label>
          <textarea
            value={currentValues.site_description}
            onChange={(e) => handleChange("site_description", e.target.value)}
            placeholder="Professional tattoo studio based in..."
            rows={3}
            className={`${inputClass} resize-none`}
          />
          <p className={hintClass}>
            Deskripsi singkat website untuk SEO (maks 160 karakter)
          </p>
        </div>

        <div>
          <label className={labelClass}>Meta Keywords</label>
          <input
            type="text"
            value={currentValues.site_keywords}
            onChange={(e) => handleChange("site_keywords", e.target.value)}
            placeholder="tattoo, studio, art, golden yellow"
            className={inputClass}
          />
          <p className={hintClass}>
            Kata kunci dipisahkan koma, untuk SEO
          </p>
        </div>
      </div>

      {/* Branding Section */}
      <div className={sectionClass}>
        <h3 className={sectionTitleClass}>
          <span className="w-1 h-4 bg-[#D4AF37]" />
          Branding & Ikon
        </h3>

        {/* Navbar Logo */}
        <div>
          <label className={labelClass}>Navbar Logo</label>
          <div className="flex items-start gap-3">
            <div className="flex-1">
              <input
                type="text"
                value={currentValues.navbar_logo}
                onChange={(e) => handleChange("navbar_logo", e.target.value)}
                placeholder="https://... atau /icon.webp"
                className={inputClass}
              />
              <p className={hintClass}>
                URL logo yang tampil di navbar (format .webp atau .webp)
              </p>
            </div>
            <button
              type="button"
              onClick={() => openMediaLibrary("navbar_logo")}
              className="shrink-0 flex items-center gap-1.5 px-3 py-3 bg-[#ba8426] text-white text-[10px] font-extrabold uppercase tracking-[0.1em] hover:bg-[#c9952f] transition-colors"
              title="Upload / Browse"
            >
              <Upload size={14} />
            </button>
          </div>
          {currentValues.navbar_logo && (
            <div className="mt-2 w-16 h-10 bg-[#f4efed]/50 border border-[#C4BCB3]/30 flex items-center justify-center overflow-hidden">
              <Image
                src={currentValues.navbar_logo}
                alt="Logo Preview"
                width={64}
                height={40}
                className="object-contain max-h-full max-w-full"
                unoptimized
              />
            </div>
          )}
        </div>

        {/* Favicon */}
        <div>
          <label className={labelClass}>Favicon / Website Icon</label>
          <div className="flex items-start gap-3">
            <div className="flex-1">
              <input
                type="text"
                value={currentValues.favicon}
                onChange={(e) => handleChange("favicon", e.target.value)}
                placeholder="https://... atau /icon.webp"
                className={inputClass}
              />
              <p className={hintClass}>
                Ikon website yang tampil di tab browser (format .ico, .webp, atau .webp)
              </p>
            </div>
            <button
              type="button"
              onClick={() => openMediaLibrary("favicon")}
              className="shrink-0 flex items-center gap-1.5 px-3 py-3 bg-[#ba8426] text-white text-[10px] font-extrabold uppercase tracking-[0.1em] hover:bg-[#c9952f] transition-colors"
              title="Upload / Browse"
            >
              <Upload size={14} />
            </button>
          </div>
          {currentValues.favicon && (
            <div className="mt-2 w-10 h-10 bg-[#f4efed]/50 border border-[#C4BCB3]/30 flex items-center justify-center overflow-hidden">
              <Image
                src={currentValues.favicon}
                alt="Favicon Preview"
                width={40}
                height={40}
                className="object-contain max-h-full max-w-full"
                unoptimized
              />
            </div>
          )}
        </div>
      </div>

      {/* Social Media Section — untuk Contact Us modal */}
      <div className={sectionClass}>
        <h3 className={sectionTitleClass}>
          <span className="w-1 h-4 bg-[#D4AF37]" />
          Social Media (Contact Us Modal)
        </h3>
        <p className="text-[10px] text-[#A89F91]/60 -mt-1">
          URL ini digunakan oleh tombol "Contact Us" yang muncul di website publik. Kosongkan URL untuk menyembunyikan platform.
        </p>

        <div>
          <label className={labelClass}>WhatsApp URL</label>
          <input
            type="text"
            value={currentValues.social_whatsapp}
            onChange={(e) => handleChange("social_whatsapp", e.target.value)}
            placeholder="https://wa.me/6281234567890"
            className={inputClass}
          />
          <p className={hintClass}>
            URL lengkap WhatsApp (contoh: https://wa.me/6281234567890)
          </p>
        </div>

        <div>
          <label className={labelClass}>Instagram URL</label>
          <input
            type="text"
            value={currentValues.social_instagram}
            onChange={(e) => handleChange("social_instagram", e.target.value)}
            placeholder="https://www.instagram.com/goldenyellow_bali"
            className={inputClass}
          />
          <p className={hintClass}>
            URL lengkap profil Instagram
          </p>
        </div>

        <div>
          <label className={labelClass}>Facebook URL</label>
          <input
            type="text"
            value={currentValues.social_facebook}
            onChange={(e) => handleChange("social_facebook", e.target.value)}
            placeholder="https://facebook.com/goldenyellowtattoo"
            className={inputClass}
          />
          <p className={hintClass}>
            URL lengkap halaman Facebook
          </p>
        </div>
      </div>

      {/* Footer Section */}
      <div className={sectionClass}>
        <h3 className={sectionTitleClass}>
          <span className="w-1 h-4 bg-[#D4AF37]" />
          Footer Settings
        </h3>

        {/* Footer Logo */}
        <div>
          <label className={labelClass}>Footer Logo</label>
          <div className="flex items-start gap-3">
            <div className="flex-1">
              <input
                type="text"
                value={currentValues.footer_logo}
                onChange={(e) => handleChange("footer_logo", e.target.value)}
                placeholder="https://... atau /icon.webp"
                className={inputClass}
              />
              <p className={hintClass}>
                URL logo yang tampil di footer (format .webp atau .webp)
              </p>
            </div>
            <button
              type="button"
              onClick={() => openMediaLibrary("footer_logo")}
              className="shrink-0 flex items-center gap-1.5 px-3 py-3 bg-[#ba8426] text-white text-[10px] font-extrabold uppercase tracking-[0.1em] hover:bg-[#c9952f] transition-colors"
              title="Upload / Browse"
            >
              <Upload size={14} />
            </button>
          </div>
          {currentValues.footer_logo && (
            <div className="mt-2 w-24 h-16 bg-[#f4efed]/50 border border-[#C4BCB3]/30 flex items-center justify-center overflow-hidden">
              <Image
                src={currentValues.footer_logo}
                alt="Footer Logo Preview"
                width={94}
                height={94}
                className="object-contain max-h-full max-w-full"
                unoptimized
              />
            </div>
          )}
        </div>

        <div>
          <label className={labelClass}>Footer Text / Copyright</label>
          <input
            type="text"
            value={currentValues.footer_text}
            onChange={(e) => handleChange("footer_text", e.target.value)}
            placeholder="© 2026 Golden Yellow Tattoo. All rights reserved."
            className={inputClass}
          />
          <p className={hintClass}>
            Teks copyright yang tampil di bagian bawah footer
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Alamat</label>
            <textarea
              value={currentValues.footer_address}
              onChange={(e) => handleChange("footer_address", e.target.value)}
              placeholder="Jl. Example No. 123, Kota"
              rows={2}
              className={`${inputClass} resize-none`}
            />
          </div>

          <div>
            <label className={labelClass}>Email</label>
            <input
              type="email"
              value={currentValues.footer_email}
              onChange={(e) => handleChange("footer_email", e.target.value)}
              placeholder="info@goldenyellowtatto.com"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className={labelClass}>Instagram</label>
            <input
              type="text"
              value={currentValues.footer_instagram}
              onChange={(e) => handleChange("footer_instagram", e.target.value)}
              placeholder="https://instagram.com/..."
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>TikTok</label>
            <input
              type="text"
              value={currentValues.footer_tiktok}
              onChange={(e) => handleChange("footer_tiktok", e.target.value)}
              placeholder="https://tiktok.com/@..."
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>WhatsApp</label>
            <input
              type="text"
              value={currentValues.footer_whatsapp}
              onChange={(e) => handleChange("footer_whatsapp", e.target.value)}
              placeholder="6281234567890"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Google Maps URL</label>
          <input
            type="text"
            value={currentValues.footer_google_maps}
            onChange={(e) => handleChange("footer_google_maps", e.target.value)}
            placeholder="https://maps.app.goo.gl/..."
            className={inputClass}
          />
          <p className={hintClass}>
            Link Google Maps yang digunakan di footer dan halaman kontak
          </p>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex items-center gap-4">
        <button
          onClick={handleSave}
          disabled={updateMutation.isPending}
          className="flex items-center gap-2 px-6 py-3 bg-[#ba8426] text-white text-xs font-extrabold uppercase tracking-[0.15em] hover:bg-[#c9952f] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {updateMutation.isPending ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Save size={16} />
          )}
          {updateMutation.isPending ? "Menyimpan..." : "Simpan Settings"}
        </button>

        {saved && (
          <span className="flex items-center gap-1.5 text-green-600 text-xs font-bold animate-in fade-in">
            <CheckCircle size={14} />
            Settings berhasil disimpan!
          </span>
        )}
      </div>

      {/* Media Library Modal */}
      <MediaLibrary
        open={mediaOpen}
        onClose={() => {
          setMediaOpen(false);
          setMediaTarget(null);
        }}
        onSelect={handleMediaSelect}
        title="Pilih Media"
        prefix="settings/"
      />
    </div>
  );
}