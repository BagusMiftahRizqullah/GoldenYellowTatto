"use client";

import { useState, useEffect } from "react";
import { Save, RotateCcw, Loader2, ArrowLeft, Plus, Trash2, Upload, ImageIcon, Info, Link2, ChevronDown, ChevronUp } from "lucide-react";
import ColorPicker from "@/components/admin/ColorPicker";
import FontSelector from "@/components/admin/FontSelector";
import MediaLibrary from "@/components/admin/MediaLibrary";
import RichTextEditor from "@/components/admin/RichTextEditor";

// ── Types ──────────────────────────────────────────────

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  aspectClass: string;
}

interface FeatureCard {
  icon: string;
  title: string;
  description: string;
}

interface EnvironmentItem {
  label: string;
  description: string;
}

interface StudioPageData {
  // Hero
  heroLabel: string;
  heroLabelColor: string;
  heroLabelFont: string;
  heroHeadingLine1: string;
  heroHeadingLine2: string;
  heroHeadingColor: string;
  heroHeadingFont: string;
  heroDescription: string;
  heroDescriptionColor: string;
  heroDescriptionFont: string;
  heroImageUrl: string;

  // Story
  storyLabel: string;
  storyTitle: string;
  storyTitleColor: string;
  storyTitleFont: string;
  storyParagraph1: string;
  storyParagraph2: string;
  storyParagraph3: string;
  storyTextColor: string;
  storyTextFont: string;
  storyImageUrl: string;

  // Gallery
  galleryLabel: string;
  galleryTitle: string;
  galleryTitleColor: string;
  galleryTitleFont: string;
  galleryDescription: string;
  galleryDescriptionColor: string;
  galleryDescriptionFont: string;
  galleryImages: GalleryImage[];

  // Experience / Features
  experienceLabel: string;
  experienceTitle: string;
  experienceTitleColor: string;
  experienceTitleFont: string;
  features: FeatureCard[];

  // Environment
  environmentLabel: string;
  environmentTitle: string;
  environmentTitleColor: string;
  environmentTitleFont: string;
  environmentImageUrl: string;
  environmentItems: EnvironmentItem[];

  // Visit Us
  visitLabel: string;
  visitTitle: string;
  visitTitleColor: string;
  visitTitleFont: string;
  addressLine1: string;
  addressLine2: string;
  addressLine3: string;
  addressLine4: string;
  hoursDays: string;
  hoursTime: string;
  phone: string;
  email: string;
  googleMapsEmbedUrl: string;
  ctaButtonText: string;
  ctaButtonLink: string;
}

// ── Defaults ───────────────────────────────────────────

const defaultStudioPageData: StudioPageData = {
  heroLabel: "Welcome to Our Sanctuary",
  heroLabelColor: "#ba8426",
  heroLabelFont: "font-sans",
  heroHeadingLine1: "Our",
  heroHeadingLine2: "Studio",
  heroHeadingColor: "#F5EFE6",
  heroHeadingFont: "font-serif",
  heroDescription: "A private atelier where craftsmanship meets comfort — designed for those who seek more than just a tattoo, but an experience worthy of the art they carry.",
  heroDescriptionColor: "#F5EFE6",
  heroDescriptionFont: "font-serif",
  heroImageUrl: "/hero-bg.webp",

  storyLabel: "The Story",
  storyTitle: "Crafted for Artistry, Built for Comfort",
  storyTitleColor: "#1a1512",
  storyTitleFont: "font-serif",
  storyParagraph1: "Golden Yellow was born from a simple conviction: that getting a tattoo should be as refined as the art itself. Founded in the heart of Canggu, Bali, our studio was meticulously designed to elevate every aspect of the tattoo experience — from the moment you first reach out to the final look in the mirror.",
  storyParagraph2: "Every surface, every light fixture, every piece of furniture was chosen with intention. Our private rooms are bathed in natural daylight, equipped with premium ergonomic chairs, and soundproofed so you can disappear into your own world — or chat freely with your artist.",
  storyParagraph3: "Hygiene is not an afterthought; it's the foundation. Hospital-grade sterilization, single-use consumables, HEPA air filtration — we meet standards that exceed international regulations. Because your safety is the baseline, not a luxury.",
  storyTextColor: "#1a1512",
  storyTextFont: "font-sans",
  storyImageUrl: "/about-us.webp",

  galleryLabel: "Gallery",
  galleryTitle: "Inside the Space",
  galleryTitleColor: "#F5EFE6",
  galleryTitleFont: "font-serif",
  galleryDescription: "Take a virtual walk through our studio — every corner was designed with intention.",
  galleryDescriptionColor: "#F5EFE6",
  galleryDescriptionFont: "font-sans",
  galleryImages: [
    { id: "1", src: "/about-us.webp", alt: "Reception area — warm welcome at Golden Yellow Tattoo", aspectClass: "aspect-[4/3]" },
    { id: "2", src: "/about-us.webp", alt: "Private tattoo room with premium equipment", aspectClass: "aspect-[3/4]" },
    { id: "3", src: "/about-us.webp", alt: "Comfortable waiting lounge with curated art books", aspectClass: "aspect-[8/5]" },
    { id: "4", src: "/about-us.webp", alt: "Artwork wall showcasing custom designs", aspectClass: "aspect-square" },
    { id: "5", src: "/about-us.webp", alt: "Clean, organized tattoo workspace", aspectClass: "aspect-[4/3]" },
    { id: "6", src: "/about-us.webp", alt: "Sterilization station with Class S autoclave", aspectClass: "aspect-[3/4]" },
  ],

  experienceLabel: "Experience",
  experienceTitle: "What Makes Us Different",
  experienceTitleColor: "#1a1512",
  experienceTitleFont: "font-serif",
  features: [
    { icon: "home", title: "Private Tattoo Rooms", description: "Individual, sound-insulated suites designed for absolute privacy so you can relax completely during your session." },
    { icon: "shield", title: "Certified Hygiene Standards", description: "Hospital-grade autoclave sterilization, single-use sealed needle cartridges, and strict sanitization between every client." },
    { icon: "zap", title: "Premium Equipment", description: "Top-tier rotary and coil machines, organic vegan ink selections, and ergonomic chairs engineered for long sessions." },
    { icon: "moon", title: "Comfortable Lounge", description: "A curated lounge with art books, premium refreshments, and a calming ambiance so your guests feel right at home." },
    { icon: "message-circle", title: "Professional Consultation", description: "In-depth design consultation where we discuss your vision, placement, sizing, and reference imagery in detail." },
    { icon: "edit", title: "Custom Tattoo Design", description: "Every piece is drawn from scratch by your artist. No templates, no repeats — only original artwork made for you." },
  ],

  environmentLabel: "Environment",
  environmentTitle: "An atmosphere designed to calm the senses",
  environmentTitleColor: "#F5EFE6",
  environmentTitleFont: "font-serif",
  environmentImageUrl: "/about-us.webp",
  environmentItems: [
    { label: "Atmosphere", description: "Warm, dimmable lighting paired with curated ambient playlists creates a gallery-like serenity. The scent of sandalwood and bergamot drifts through each room." },
    { label: "Music", description: "Each private suite has its own speaker system. Choose your own playlist or let our curated selection set the mood — from lo-fi beats to classical." },
    { label: "Cleanliness", description: "We maintain a surgical-level clean environment. Every station is fully sanitized between sessions, with HEPA air purifiers running continuously." },
    { label: "Lighting", description: "Floor-to-ceiling windows bring in Bali's natural daylight. Adjustable task lighting ensures your artist has perfect visibility for every detail." },
    { label: "Comfort", description: "Ergonomic memory-foam beds, temperature-controlled rooms, and complimentary refreshments ensure you stay comfortable even during long sessions." },
  ],

  visitLabel: "Visit Us",
  visitTitle: "Come See The Difference",
  visitTitleColor: "#1a1512",
  visitTitleFont: "font-serif",
  addressLine1: "Jl. Pantai Batu Bolong No. 88",
  addressLine2: "Canggu, Kuta Utara",
  addressLine3: "Badung, Bali 80361",
  addressLine4: "Indonesia",
  hoursDays: "Monday — Sunday",
  hoursTime: "10:00 AM — 08:00 PM",
  phone: "+62 821-1144-5704",
  email: "hello@goldenyellowtattoo.com",
  googleMapsEmbedUrl: "https://www.google.com/maps?q=Golden+Yellow+Tattoo+Seminyak+Bali&output=embed",
  ctaButtonText: "Book an Appointment",
  ctaButtonLink: "/booking",
};

// ── Helper: generate unique ID ──────────────────────────
let idCounter = Date.now();
const generateId = () => `img_${++idCounter}`;

const aspectOptions = [
  { value: "aspect-square", label: "Square (1:1)" },
  { value: "aspect-[4/3]", label: "Landscape (4:3)" },
  { value: "aspect-[3/4]", label: "Portrait (3:4)" },
  { value: "aspect-[8/5]", label: "Wide (8:5)" },
  { value: "aspect-[16/9]", label: "Ultra-wide (16:9)" },
  { value: "aspect-[3/2]", label: "Landscape (3:2)" },
  { value: "aspect-[2/3]", label: "Tall Portrait (2:3)" },
];

// ── Component ───────────────────────────────────────────

interface Props { onBack?: () => void; }

export default function StudioPageEditor({ onBack }: Props) {
  const [data, setData] = useState<StudioPageData>(defaultStudioPageData);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // Collapsible sections state
  const [sections, setSections] = useState({
    hero: true,
    story: false,
    gallery: false,
    experience: false,
    environment: false,
    visit: false,
  });

  const toggleSection = (key: keyof typeof sections) => {
    setSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Media Library states
  const [mediaOpenFor, setMediaOpenFor] = useState<string>("");

  useEffect(() => {
    fetch("/api/admin/landing-page/page_studio")
      .then((r) => r.json())
      .then((j) => setData({ ...defaultStudioPageData, ...j }))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch("/api/admin/landing-page/page_studio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setMessage(res.ok ? "✅ Studio Page berhasil disimpan" : "❌ Gagal menyimpan");
    } catch {
      setMessage("❌ Gagal menyimpan");
    } finally {
      setSaving(false);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  if (loading)
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 size={24} className="animate-spin text-[#ba8426]" />
      </div>
    );

  const SectionHeader = ({ title, sectionKey, label }: { title: string; sectionKey: keyof typeof sections; label: string }) => (
    <button
      onClick={() => toggleSection(sectionKey)}
      className="flex items-center justify-between w-full py-3 border-b border-[#0f0b0a]/10"
    >
      <div className="flex items-center gap-3">
        <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#ba8426]">{label}</span>
        <span className="text-sm font-semibold text-[#0f0b0a]">{title}</span>
      </div>
      {sections[sectionKey] ? <ChevronUp size={16} className="text-[#0f0b0a]/40" /> : <ChevronDown size={16} className="text-[#0f0b0a]/40" />}
    </button>
  );

  const ColorFontRow = ({ color, font, onColorChange, onFontChange }: { color: string; font: string; onColorChange: (v: string) => void; onFontChange: (v: string) => void }) => (
    <div className="flex gap-4">
      <ColorPicker value={color} onChange={onColorChange} label="Warna" />
      <FontSelector value={font} onChange={onFontChange} label="Font" />
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto">
      {onBack && (
        <button onClick={onBack} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50 hover:text-[#ba8426] mb-6 transition-colors">
          <ArrowLeft size={14} />
          Kembali ke Menu Appearance
        </button>
      )}

      <div className="bg-white rounded-xl border border-[#ba8426]/10 p-6 space-y-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[#0f0b0a]">Studio Page Editor</h2>
          <span className="text-[10px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/30">/studio</span>
        </div>

        {/* ── Section: Hero ─────────────────────────── */}
        <SectionHeader title="Hero Section" sectionKey="hero" label="Section 1" />
        {sections.hero && (
          <div className="space-y-4 p-4 bg-[#f4efed]/30 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Label</label>
                <input type="text" value={data.heroLabel} onChange={(e) => setData({ ...data, heroLabel: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                <ColorFontRow color={data.heroLabelColor} font={data.heroLabelFont} onColorChange={(v) => setData({ ...data, heroLabelColor: v })} onFontChange={(v) => setData({ ...data, heroLabelFont: v })} />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Heading Line 1</label>
                <input type="text" value={data.heroHeadingLine1} onChange={(e) => setData({ ...data, heroHeadingLine1: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50 mt-2 block">Heading Line 2 (Italic Gold)</label>
                <input type="text" value={data.heroHeadingLine2} onChange={(e) => setData({ ...data, heroHeadingLine2: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                <ColorFontRow color={data.heroHeadingColor} font={data.heroHeadingFont} onColorChange={(v) => setData({ ...data, heroHeadingColor: v })} onFontChange={(v) => setData({ ...data, heroHeadingFont: v })} />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Deskripsi</label>
              <textarea value={data.heroDescription} onChange={(e) => setData({ ...data, heroDescription: e.target.value })} rows={2} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
              <ColorFontRow color={data.heroDescriptionColor} font={data.heroDescriptionFont} onColorChange={(v) => setData({ ...data, heroDescriptionColor: v })} onFontChange={(v) => setData({ ...data, heroDescriptionFont: v })} />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Background Image</label>
              <div className="flex gap-2">
                <input type="text" value={data.heroImageUrl} onChange={(e) => setData({ ...data, heroImageUrl: e.target.value })} className="flex-1 px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                <button type="button" onClick={() => setMediaOpenFor("heroImage")} className="flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-[11px] font-bold text-[#0f0b0a]/60 hover:text-[#ba8426] hover:border-[#ba8426]/40 transition-all shrink-0">
                  <ImageIcon size={14} /> Browse
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── Section: Story ────────────────────────── */}
        <SectionHeader title="Studio Story" sectionKey="story" label="Section 2" />
        {sections.story && (
          <div className="space-y-4 p-4 bg-[#f4efed]/30 rounded-lg">
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Section Label</label>
              <input type="text" value={data.storyLabel} onChange={(e) => setData({ ...data, storyLabel: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Judul</label>
              <input type="text" value={data.storyTitle} onChange={(e) => setData({ ...data, storyTitle: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
              <ColorFontRow color={data.storyTitleColor} font={data.storyTitleFont} onColorChange={(v) => setData({ ...data, storyTitleColor: v })} onFontChange={(v) => setData({ ...data, storyTitleFont: v })} />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Paragraf 1</label>
              <textarea value={data.storyParagraph1} onChange={(e) => setData({ ...data, storyParagraph1: e.target.value })} rows={3} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Paragraf 2</label>
              <textarea value={data.storyParagraph2} onChange={(e) => setData({ ...data, storyParagraph2: e.target.value })} rows={3} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Paragraf 3</label>
              <textarea value={data.storyParagraph3} onChange={(e) => setData({ ...data, storyParagraph3: e.target.value })} rows={3} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
              <ColorFontRow color={data.storyTextColor} font={data.storyTextFont} onColorChange={(v) => setData({ ...data, storyTextColor: v })} onFontChange={(v) => setData({ ...data, storyTextFont: v })} />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Gambar Story</label>
              <div className="flex gap-2">
                <input type="text" value={data.storyImageUrl} onChange={(e) => setData({ ...data, storyImageUrl: e.target.value })} className="flex-1 px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                <button type="button" onClick={() => setMediaOpenFor("storyImage")} className="flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-[11px] font-bold text-[#0f0b0a]/60 hover:text-[#ba8426] hover:border-[#ba8426]/40 transition-all shrink-0">
                  <ImageIcon size={14} /> Browse
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── Section: Gallery ──────────────────────── */}
        <SectionHeader title="Studio Gallery" sectionKey="gallery" label="Section 3" />
        {sections.gallery && (
          <div className="space-y-4 p-4 bg-[#f4efed]/30 rounded-lg">
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Section Label</label>
              <input type="text" value={data.galleryLabel} onChange={(e) => setData({ ...data, galleryLabel: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Judul</label>
              <input type="text" value={data.galleryTitle} onChange={(e) => setData({ ...data, galleryTitle: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
              <ColorFontRow color={data.galleryTitleColor} font={data.galleryTitleFont} onColorChange={(v) => setData({ ...data, galleryTitleColor: v })} onFontChange={(v) => setData({ ...data, galleryTitleFont: v })} />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Deskripsi</label>
              <textarea value={data.galleryDescription} onChange={(e) => setData({ ...data, galleryDescription: e.target.value })} rows={2} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
              <ColorFontRow color={data.galleryDescriptionColor} font={data.galleryDescriptionFont} onColorChange={(v) => setData({ ...data, galleryDescriptionColor: v })} onFontChange={(v) => setData({ ...data, galleryDescriptionFont: v })} />
            </div>
            <div className="space-y-3">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Galeri Gambar</label>
              {data.galleryImages.map((img, i) => (
                <div key={img.id} className="border border-[#0f0b0a]/10 rounded-lg p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#0f0b0a]/40">Gambar #{i + 1}</span>
                    <button onClick={() => setData({ ...data, galleryImages: data.galleryImages.filter((_, idx) => idx !== i) })} className="text-red-400 hover:text-red-600"><Trash2 size={14} /></button>
                  </div>
                  <div className="flex gap-2">
                    <input type="text" value={img.src} onChange={(e) => { const images = [...data.galleryImages]; images[i] = { ...images[i], src: e.target.value }; setData({ ...data, galleryImages: images }); }} placeholder="URL Gambar" className="flex-1 px-3 py-1.5 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                    <button type="button" onClick={() => setMediaOpenFor(`gallery_${img.id}`)} className="flex items-center gap-1 px-2 py-1.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-[10px] font-bold text-[#0f0b0a]/60 hover:text-[#ba8426]"><ImageIcon size={12} /></button>
                  </div>
                  <input type="text" value={img.alt} onChange={(e) => { const images = [...data.galleryImages]; images[i] = { ...images[i], alt: e.target.value }; setData({ ...data, galleryImages: images }); }} placeholder="Alt Text / Deskripsi" className="w-full px-3 py-1.5 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                  <select value={img.aspectClass} onChange={(e) => { const images = [...data.galleryImages]; images[i] = { ...images[i], aspectClass: e.target.value }; setData({ ...data, galleryImages: images }); }} className="w-full px-3 py-1.5 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]">
                    {aspectOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
              ))}
              <button onClick={() => setData({ ...data, galleryImages: [...data.galleryImages, { id: generateId(), src: "", alt: "", aspectClass: "aspect-[4/3]" }] })} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#ba8426] hover:text-[#d4a03c]">
                <Plus size={14} />Tambah Gambar
              </button>
            </div>
          </div>
        )}

        {/* ── Section: Experience / Features ────────── */}
        <SectionHeader title="Experience / Features" sectionKey="experience" label="Section 4" />
        {sections.experience && (
          <div className="space-y-4 p-4 bg-[#f4efed]/30 rounded-lg">
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Section Label</label>
              <input type="text" value={data.experienceLabel} onChange={(e) => setData({ ...data, experienceLabel: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Judul</label>
              <input type="text" value={data.experienceTitle} onChange={(e) => setData({ ...data, experienceTitle: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
              <ColorFontRow color={data.experienceTitleColor} font={data.experienceTitleFont} onColorChange={(v) => setData({ ...data, experienceTitleColor: v })} onFontChange={(v) => setData({ ...data, experienceTitleFont: v })} />
            </div>
            <div className="space-y-3">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Fitur (6 cards)</label>
              {data.features.map((f, i) => (
                <div key={i} className="border border-[#0f0b0a]/10 rounded-lg p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#0f0b0a]/40">Fitur #{i + 1}</span>
                    <button onClick={() => setData({ ...data, features: data.features.filter((_, idx) => idx !== i) })} className="text-red-400 hover:text-red-600"><Trash2 size={14} /></button>
                  </div>
                  <input type="text" value={f.icon} onChange={(e) => { const features = [...data.features]; features[i] = { ...features[i], icon: e.target.value }; setData({ ...data, features }); }} placeholder="Icon (home, shield, zap, moon, message-circle, edit)" className="w-full px-3 py-1.5 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                  <input type="text" value={f.title} onChange={(e) => { const features = [...data.features]; features[i] = { ...features[i], title: e.target.value }; setData({ ...data, features }); }} placeholder="Judul Fitur" className="w-full px-3 py-1.5 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                  <textarea value={f.description} onChange={(e) => { const features = [...data.features]; features[i] = { ...features[i], description: e.target.value }; setData({ ...data, features }); }} placeholder="Deskripsi Fitur" rows={2} className="w-full px-3 py-1.5 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                </div>
              ))}
              <button onClick={() => setData({ ...data, features: [...data.features, { icon: "", title: "", description: "" }] })} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#ba8426] hover:text-[#d4a03c]">
                <Plus size={14} />Tambah Fitur
              </button>
            </div>
          </div>
        )}

        {/* ── Section: Environment ──────────────────── */}
        <SectionHeader title="Our Environment" sectionKey="environment" label="Section 5" />
        {sections.environment && (
          <div className="space-y-4 p-4 bg-[#f4efed]/30 rounded-lg">
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Section Label</label>
              <input type="text" value={data.environmentLabel} onChange={(e) => setData({ ...data, environmentLabel: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Judul</label>
              <input type="text" value={data.environmentTitle} onChange={(e) => setData({ ...data, environmentTitle: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
              <ColorFontRow color={data.environmentTitleColor} font={data.environmentTitleFont} onColorChange={(v) => setData({ ...data, environmentTitleColor: v })} onFontChange={(v) => setData({ ...data, environmentTitleFont: v })} />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Gambar Environment</label>
              <div className="flex gap-2">
                <input type="text" value={data.environmentImageUrl} onChange={(e) => setData({ ...data, environmentImageUrl: e.target.value })} className="flex-1 px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                <button type="button" onClick={() => setMediaOpenFor("envImage")} className="flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#ba8426]/20 bg-[#f4efed]/50 text-[11px] font-bold text-[#0f0b0a]/60 hover:text-[#ba8426] hover:border-[#ba8426]/40 transition-all shrink-0">
                  <ImageIcon size={14} /> Browse
                </button>
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Environment Items</label>
              {data.environmentItems.map((item, i) => (
                <div key={i} className="border border-[#0f0b0a]/10 rounded-lg p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#0f0b0a]/40">Item #{i + 1}</span>
                    <button onClick={() => setData({ ...data, environmentItems: data.environmentItems.filter((_, idx) => idx !== i) })} className="text-red-400 hover:text-red-600"><Trash2 size={14} /></button>
                  </div>
                  <input type="text" value={item.label} onChange={(e) => { const items = [...data.environmentItems]; items[i] = { ...items[i], label: e.target.value }; setData({ ...data, environmentItems: items }); }} placeholder="Label (Atmosphere, Music, etc.)" className="w-full px-3 py-1.5 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                  <textarea value={item.description} onChange={(e) => { const items = [...data.environmentItems]; items[i] = { ...items[i], description: e.target.value }; setData({ ...data, environmentItems: items }); }} placeholder="Deskripsi" rows={2} className="w-full px-3 py-1.5 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                </div>
              ))}
              <button onClick={() => setData({ ...data, environmentItems: [...data.environmentItems, { label: "", description: "" }] })} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#ba8426] hover:text-[#d4a03c]">
                <Plus size={14} />Tambah Item
              </button>
            </div>
          </div>
        )}

        {/* ── Section: Visit Us ─────────────────────── */}
        <SectionHeader title="Visit Our Studio" sectionKey="visit" label="Section 6" />
        {sections.visit && (
          <div className="space-y-4 p-4 bg-[#f4efed]/30 rounded-lg">
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Section Label</label>
              <input type="text" value={data.visitLabel} onChange={(e) => setData({ ...data, visitLabel: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Judul</label>
              <input type="text" value={data.visitTitle} onChange={(e) => setData({ ...data, visitTitle: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
              <ColorFontRow color={data.visitTitleColor} font={data.visitTitleFont} onColorChange={(v) => setData({ ...data, visitTitleColor: v })} onFontChange={(v) => setData({ ...data, visitTitleFont: v })} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Alamat</label>
                  <input type="text" value={data.addressLine1} onChange={(e) => setData({ ...data, addressLine1: e.target.value })} placeholder="Jalan" className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                  <input type="text" value={data.addressLine2} onChange={(e) => setData({ ...data, addressLine2: e.target.value })} placeholder="Kecamatan" className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                  <input type="text" value={data.addressLine3} onChange={(e) => setData({ ...data, addressLine3: e.target.value })} placeholder="Kota, Kode Pos" className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                  <input type="text" value={data.addressLine4} onChange={(e) => setData({ ...data, addressLine4: e.target.value })} placeholder="Negara" className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Jam Operasional</label>
                  <input type="text" value={data.hoursDays} onChange={(e) => setData({ ...data, hoursDays: e.target.value })} placeholder="Hari" className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                  <input type="text" value={data.hoursTime} onChange={(e) => setData({ ...data, hoursTime: e.target.value })} placeholder="Jam" className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Kontak</label>
                  <input type="text" value={data.phone} onChange={(e) => setData({ ...data, phone: e.target.value })} placeholder="Telepon" className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                  <input type="text" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} placeholder="Email" className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Google Maps Embed URL</label>
                  <textarea value={data.googleMapsEmbedUrl} onChange={(e) => setData({ ...data, googleMapsEmbedUrl: e.target.value })} rows={2} className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50">Tombol CTA</label>
                  <input type="text" value={data.ctaButtonText} onChange={(e) => setData({ ...data, ctaButtonText: e.target.value })} placeholder="Teks Tombol" className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                  <input type="text" value={data.ctaButtonLink} onChange={(e) => setData({ ...data, ctaButtonLink: e.target.value })} placeholder="Link Tombol" className="w-full px-3 py-2 text-sm border border-[#0f0b0a]/10 rounded-lg focus:outline-none focus:border-[#ba8426]" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── Actions ───────────────────────────────── */}
        <div className="flex items-center justify-between pt-4 border-t border-[#0f0b0a]/5 mt-4">
          <button onClick={() => setData(defaultStudioPageData)} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/40 hover:text-[#ba8426] transition-colors">
            <RotateCcw size={14} />Reset ke Default
          </button>
          <div className="flex items-center gap-4">
            {message && <span className="text-xs text-[#0f0b0a]/60">{message}</span>}
            <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 bg-[#ba8426] hover:bg-[#d4a03c] text-white text-[11px] font-bold tracking-[0.1em] uppercase py-2.5 px-6 rounded-lg transition-all duration-300 disabled:opacity-50">
              {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}Simpan
            </button>
          </div>
        </div>
      </div>

      {/* Media Library instances */}
      <MediaLibrary
        open={mediaOpenFor === "heroImage"}
        onClose={() => setMediaOpenFor("")}
        onSelect={(url) => { setData({ ...data, heroImageUrl: url }); setMediaOpenFor(""); }}
        title="Pilih Background Image Hero"
        prefix="studio/"
      />
      <MediaLibrary
        open={mediaOpenFor === "storyImage"}
        onClose={() => setMediaOpenFor("")}
        onSelect={(url) => { setData({ ...data, storyImageUrl: url }); setMediaOpenFor(""); }}
        title="Pilih Gambar Story"
        prefix="studio/"
      />
      <MediaLibrary
        open={mediaOpenFor === "envImage"}
        onClose={() => setMediaOpenFor("")}
        onSelect={(url) => { setData({ ...data, environmentImageUrl: url }); setMediaOpenFor(""); }}
        title="Pilih Gambar Environment"
        prefix="studio/"
      />
      {/* Gallery image media libraries */}
      {data.galleryImages.map((img) => (
        <MediaLibrary
          key={img.id}
          open={mediaOpenFor === `gallery_${img.id}`}
          onClose={() => setMediaOpenFor("")}
          onSelect={(url) => {
            const images = [...data.galleryImages];
            const idx = images.findIndex((g) => g.id === img.id);
            if (idx >= 0) {
              images[idx] = { ...images[idx], src: url };
              setData({ ...data, galleryImages: images });
            }
            setMediaOpenFor("");
          }}
          title="Pilih Gambar Galeri"
          prefix="studio/"
        />
      ))}
    </div>
  );
}