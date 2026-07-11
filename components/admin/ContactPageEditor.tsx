"use client";

import { useState, useEffect } from "react";
import { Save, RotateCcw, Loader2, Upload, Plus, Trash2 } from "lucide-react";
import ColorPicker from "@/components/admin/ColorPicker";
import FontSelector from "@/components/admin/FontSelector";
import MediaLibrary from "@/components/admin/MediaLibrary";

// ─── Types ──────────────────────────────────────────────────────────────────

interface ContactCardData {
  id: string;
  title: string; // e.g., "Visit the Studio"
  lines: string[]; // e.g., ["Jl. Sunset Road No. 88", "Seminyak, Kuta"]
  actionLabel: string;
  actionUrl: string;
  icon: string; // "map", "phone", "whatsapp", "email", "instagram"
}

interface OpeningHourItem {
  id: string;
  day: string;
  hours: string;
}

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

interface ContactPageData {
  // ── 1. Hero ─────────────────────────────────────────────────────
  heroBackgroundImage: string;
  heroLabel: string;
  heroLabelColor: string;
  heroLabelFont: string;
  heroHeading: string;
  heroHeadingColor: string;
  heroHeadingFont: string;
  heroSubtitle: string;
  heroSubtitleColor: string;
  heroSubtitleFont: string;

  // ── 2. Contact Information Cards ───────────────────────────────
  contactSectionLabel: string;
  contactSectionLabelColor: string;
  contactSectionLabelFont: string;
  contactSectionHeading: string;
  contactSectionHeadingColor: string;
  contactSectionHeadingFont: string;
  contactCards: ContactCardData[];
  openingHours: OpeningHourItem[];

  // ── 3. Contact Form ────────────────────────────────────────────
  formSectionLabel: string;
  formSectionLabelColor: string;
  formSectionLabelFont: string;
  formSectionHeading: string;
  formSectionHeadingColor: string;
  formSectionHeadingFont: string;
  formButtonText: string;
  formButtonColor: string;
  formSuccessMessage: string;
  formWhatsAppNumber: string;

  // ── 4. Studio Location ─────────────────────────────────────────
  locationSectionLabel: string;
  locationSectionLabelColor: string;
  locationSectionLabelFont: string;
  locationSectionHeading: string;
  locationSectionHeadingColor: string;
  locationSectionHeadingFont: string;
  googleMapsEmbedUrl: string;
  locationTitle: string;
  locationTitleColor: string;
  locationTitleFont: string;
  locationDescription: string;
  locationDescriptionColor: string;
  locationDescriptionFont: string;
  landmarksText: string;
  parkingText: string;
  locationCtaLabel: string;
  locationCtaUrl: string;

  // ── 5. FAQ ─────────────────────────────────────────────────────
  faqSectionLabel: string;
  faqSectionLabelColor: string;
  faqSectionLabelFont: string;
  faqSectionHeading: string;
  faqSectionHeadingColor: string;
  faqSectionHeadingFont: string;
  faqItems: FAQItem[];

  // ── 6. Booking CTA ─────────────────────────────────────────────
  ctaSectionLabel: string;
  ctaSectionLabelColor: string;
  ctaSectionLabelFont: string;
  ctaSectionHeading: string;
  ctaSectionHeadingColor: string;
  ctaSectionHeadingFont: string;
  ctaSectionDescription: string;
  ctaSectionDescriptionColor: string;
  ctaSectionDescriptionFont: string;
  ctaButtonText: string;
  ctaButtonUrl: string;
}

// ─── Helpers ────────────────────────────────────────────────────────────────
const genId = () => Math.random().toString(36).substring(2, 10);

const defaultContactCards: ContactCardData[] = [
  {
    id: genId(),
    title: "Visit the Studio",
    lines: ["Jl. Sunset Road No. 88", "Seminyak, Kuta", "Bali 80361, Indonesia"],
    actionLabel: "Get Directions",
    actionUrl: "https://maps.google.com/?q=Golden+Yellow+Tattoo+Seminyak+Bali",
    icon: "map",
  },
  {
    id: genId(),
    title: "Call Us",
    lines: ["+62 361 1234 5678", "Mon–Sat, 10:00 – 19:00 WITA"],
    actionLabel: "",
    actionUrl: "",
    icon: "phone",
  },
  {
    id: genId(),
    title: "WhatsApp",
    lines: ["+62 821-1144-5704", "Fast response within 2 hours"],
    actionLabel: "Chat on WhatsApp",
    actionUrl: "https://wa.me/6282111445704",
    icon: "whatsapp",
  },
  {
    id: genId(),
    title: "Email",
    lines: ["hello@goldenyellowtattoo.com", "We reply within 24 hours"],
    actionLabel: "Send Email",
    actionUrl: "mailto:hello@goldenyellowtattoo.com",
    icon: "email",
  },
  {
    id: genId(),
    title: "Instagram",
    lines: ["@goldenyellowtattoo", "Daily inspiration & portfolio"],
    actionLabel: "Follow Us",
    actionUrl: "https://instagram.com/goldenyellowtattoo",
    icon: "instagram",
  },
];

const defaultOpeningHours: OpeningHourItem[] = [
  { id: genId(), day: "Monday — Friday", hours: "10:00 – 19:00" },
  { id: genId(), day: "Saturday", hours: "10:00 – 17:00" },
  { id: genId(), day: "Sunday & Public Holidays", hours: "Closed" },
];

const defaultFaqItems: FAQItem[] = [
  {
    id: genId(),
    question: "How do I book an appointment?",
    answer:
      "Simply head to our booking page, select your preferred date and time from our available slots, and fill in a brief description of your tattoo idea. Our team will confirm your appointment within 24 hours via WhatsApp.",
  },
  {
    id: genId(),
    question: "How much does a tattoo cost?",
    answer:
      "Pricing depends on design complexity, size, and estimated session time. We provide a detailed, transparent quote during your consultation. Our minimum charge starts at IDR 1,500,000. Larger custom pieces are quoted on a project basis.",
  },
  {
    id: genId(),
    question: "What is the deposit policy?",
    answer:
      "A non-refundable deposit of IDR 500,000 is required to secure your appointment and artist time. This deposit is deducted from your final session cost. Deposits can be rescheduled once with at least 48 hours notice.",
  },
  {
    id: genId(),
    question: "How should I prepare for my tattoo session?",
    answer:
      "Get a good night's sleep, eat a full meal beforehand, stay hydrated, and avoid alcohol for 24 hours before your session. Wear comfortable clothing that allows easy access to the tattoo area. Bring your ID — you must be 18+ with valid identification.",
  },
  {
    id: genId(),
    question: "What aftercare do you recommend?",
    answer:
      "We provide detailed aftercare instructions and a complimentary aftercare kit with every tattoo. Key steps: keep the tattoo clean, apply our recommended ointment, avoid direct sunlight and submersion in water for 2–4 weeks. Our artists are always available for post-session questions.",
  },
  {
    id: genId(),
    question: "Do you do cover-ups or fix existing tattoos?",
    answer:
      "Yes! Our artists are highly experienced in cover-up work and tattoo restoration. During your consultation, we'll assess your existing tattoo and design a piece that effectively conceals or enhances it. Some cover-ups may require multiple sessions.",
  },
];

const defaultData: ContactPageData = {
  // Hero
  heroBackgroundImage: "/hero-bg.webp",
  heroLabel: "Let's Start a Conversation",
  heroLabelColor: "#ba8426",
  heroLabelFont: "font-sans",
  heroHeading: "Contact Us",
  heroHeadingColor: "#F5EFE6",
  heroHeadingFont: "font-serif",
  heroSubtitle:
    "Let's create your next masterpiece together. Reach out and we'll guide you every step of the way.",
  heroSubtitleColor: "#F5EFE6",
  heroSubtitleFont: "font-serif",

  // Contact Cards Section
  contactSectionLabel: "Get in Touch",
  contactSectionLabelColor: "#ba8426",
  contactSectionLabelFont: "font-sans",
  contactSectionHeading: "We're here for you.",
  contactSectionHeadingColor: "#1a1512",
  contactSectionHeadingFont: "font-serif",
  contactCards: defaultContactCards,
  openingHours: defaultOpeningHours,

  // Contact Form
  formSectionLabel: "Send a Message",
  formSectionLabelColor: "#ba8426",
  formSectionLabelFont: "font-sans",
  formSectionHeading: "Tell us about your vision.",
  formSectionHeadingColor: "#1a1512",
  formSectionHeadingFont: "font-serif",
  formButtonText: "Send Message via WhatsApp",
  formButtonColor: "#ba8426",
  formSuccessMessage:
    "Your message will be sent via WhatsApp. We typically respond within 2 hours during business hours.",
  formWhatsAppNumber: "6282111445704",

  // Studio Location
  locationSectionLabel: "Find Us",
  locationSectionLabelColor: "#ba8426",
  locationSectionLabelFont: "font-sans",
  locationSectionHeading: "Studio Location",
  locationSectionHeadingColor: "#F5EFE6",
  locationSectionHeadingFont: "font-serif",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Golden+Yellow+Tattoo+Seminyak+Bali&output=embed",
  locationTitle: "Located in the heart of Seminyak",
  locationTitleColor: "#F5EFE6",
  locationTitleFont: "font-serif",
  locationDescription:
    "Our studio is tucked away on Sunset Road, just minutes from Seminyak Square and Double Six Beach. We're easy to find — look for the golden signage and tropical entrance.",
  locationDescriptionColor: "#F5EFE6",
  locationDescriptionFont: "font-sans",
  landmarksText:
    "3 min from Seminyak Square • 5 min from Petitenget Temple • 7 min from Double Six Beach",
  parkingText:
    "Free private parking available for all clients. Scooter parking at the studio entrance.",
  locationCtaLabel: "Get Directions",
  locationCtaUrl: "https://maps.google.com/?q=Golden+Yellow+Tattoo+Seminyak+Bali",

  // FAQ
  faqSectionLabel: "FAQ",
  faqSectionLabelColor: "#ba8426",
  faqSectionLabelFont: "font-sans",
  faqSectionHeading: "Frequently Asked Questions",
  faqSectionHeadingColor: "#1a1512",
  faqSectionHeadingFont: "font-serif",
  faqItems: defaultFaqItems,

  // Booking CTA
  ctaSectionLabel: "Your Journey Begins Here",
  ctaSectionLabelColor: "#F5EFE6",
  ctaSectionLabelFont: "font-sans",
  ctaSectionHeading: "Ready to Start Your Tattoo Journey?",
  ctaSectionHeadingColor: "#F5EFE6",
  ctaSectionHeadingFont: "font-serif",
  ctaSectionDescription:
    "Book a consultation with one of our artists and let's bring your vision to life. Every great tattoo starts with a conversation.",
  ctaSectionDescriptionColor: "#F5EFE6",
  ctaSectionDescriptionFont: "font-sans",
  ctaButtonText: "Book a Consultation",
  ctaButtonUrl: "/booking",
};

// ─── Component ──────────────────────────────────────────────────────────────

export default function ContactPageEditor() {
  const [data, setData] = useState<ContactPageData>(defaultData);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [showMediaLibrary, setShowMediaLibrary] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/landing-page/page_contact");
      const json = await res.json();
      if (json && json.heroLabel) {
        setData(json);
      }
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

  const handleChange = (field: string, value: any) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  // ── Contact Cards Helpers ──────────────────────────────────────────
  const handleCardChange = (idx: number, field: string, value: string | string[]) => {
    setData((prev) => {
      const cards = [...prev.contactCards];
      cards[idx] = { ...cards[idx], [field]: value };
      return { ...prev, contactCards: cards };
    });
  };

  const addCard = () => {
    setData((prev) => ({
      ...prev,
      contactCards: [
        ...prev.contactCards,
        { id: genId(), title: "New Card", lines: ["Line 1"], actionLabel: "", actionUrl: "", icon: "map" },
      ],
    }));
  };

  const removeCard = (idx: number) => {
    setData((prev) => ({
      ...prev,
      contactCards: prev.contactCards.filter((_, i) => i !== idx),
    }));
  };

  const handleCardLinesChange = (cardIdx: number, lineIdx: number, value: string) => {
    setData((prev) => {
      const cards = [...prev.contactCards];
      const lines = [...cards[cardIdx].lines];
      lines[lineIdx] = value;
      cards[cardIdx] = { ...cards[cardIdx], lines };
      return { ...prev, contactCards: cards };
    });
  };

  const addCardLine = (cardIdx: number) => {
    setData((prev) => {
      const cards = [...prev.contactCards];
      cards[cardIdx] = { ...cards[cardIdx], lines: [...cards[cardIdx].lines, ""] };
      return { ...prev, contactCards: cards };
    });
  };

  const removeCardLine = (cardIdx: number, lineIdx: number) => {
    setData((prev) => {
      const cards = [...prev.contactCards];
      const lines = cards[cardIdx].lines.filter((_, i) => i !== lineIdx);
      cards[cardIdx] = { ...cards[cardIdx], lines };
      return { ...prev, contactCards: cards };
    });
  };

  // ── Opening Hours Helpers ──────────────────────────────────────────
  const handleOpeningHourChange = (idx: number, field: string, value: string) => {
    setData((prev) => {
      const hours = [...prev.openingHours];
      hours[idx] = { ...hours[idx], [field]: value };
      return { ...prev, openingHours: hours };
    });
  };

  const addOpeningHour = () => {
    setData((prev) => ({
      ...prev,
      openingHours: [...prev.openingHours, { id: genId(), day: "New Day", hours: "00:00 – 00:00" }],
    }));
  };

  const removeOpeningHour = (idx: number) => {
    setData((prev) => ({
      ...prev,
      openingHours: prev.openingHours.filter((_, i) => i !== idx),
    }));
  };

  // ── FAQ Helpers ────────────────────────────────────────────────────
  const handleFaqChange = (idx: number, field: string, value: string) => {
    setData((prev) => {
      const items = [...prev.faqItems];
      items[idx] = { ...items[idx], [field]: value };
      return { ...prev, faqItems: items };
    });
  };

  const addFaq = () => {
    setData((prev) => ({
      ...prev,
      faqItems: [...prev.faqItems, { id: genId(), question: "New Question", answer: "New Answer" }],
    }));
  };

  const removeFaq = (idx: number) => {
    setData((prev) => ({
      ...prev,
      faqItems: prev.faqItems.filter((_, i) => i !== idx),
    }));
  };

  const handleMediaSelect = (url: string) => {
    if (showMediaLibrary) {
      handleChange(showMediaLibrary, url);
      setShowMediaLibrary(null);
    }
  };

  const renderTextSection = (
    title: string,
    prefix: string,
    fields: { key: string; label: string; type?: "input" | "textarea" }[],
  ) => (
    <div className="border-t border-[#0f0b0a]/5 pt-6">
      <h3 className="text-sm font-bold text-[#0f0b0a] mb-4">{title}</h3>
      <div className="space-y-4">
        {fields.map((f) => {
          const value = (data as any)[`${prefix}${f.key}`];
          const colorValue = (data as any)[`${prefix}${f.key}Color`];
          const fontValue = (data as any)[`${prefix}${f.key}Font`];

          return (
            <div key={f.key}>
              <label className="block text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0f0b0a]/50 mb-2">
                {f.label}
              </label>
              {f.type === "textarea" ? (
                <textarea
                  value={value || ""}
                  onChange={(e) => handleChange(`${prefix}${f.key}`, e.target.value)}
                  rows={3}
                  className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-2.5 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60 resize-none"
                />
              ) : (
                <input
                  type="text"
                  value={value || ""}
                  onChange={(e) => handleChange(`${prefix}${f.key}`, e.target.value)}
                  className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-2.5 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
                />
              )}
              {/* Only show color/font for Heading and Label fields */}
              {(f.key === "Heading" || f.key === "Label" || f.key === "Title" || f.key === "Description") && (
                <div className="flex items-center gap-4 mt-2">
                  <ColorPicker
                    label="Warna"
                    value={colorValue || "#1a1512"}
                    onChange={(v) => handleChange(`${prefix}${f.key}Color`, v)}
                  />
                  <FontSelector
                    label="Font"
                    value={fontValue || "font-serif"}
                    onChange={(v) => handleChange(`${prefix}${f.key}Font`, v)}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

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
          <h2 className="text-lg font-bold text-[#0f0b0a]">Contact Page Editor</h2>
          <p className="text-xs text-[#0f0b0a]/50 mt-0.5">
            Edit seluruh section pada halaman /contact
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

      {/* Media Library Modal */}
      <MediaLibrary
        open={!!showMediaLibrary}
        onClose={() => setShowMediaLibrary(null)}
        onSelect={handleMediaSelect}
      />

      <div className="space-y-6 bg-white border border-[#0f0b0a]/10 rounded-xl p-6">
        {/* ──────────────────────────────────────────────────────────────── */}
        {/* 1. HERO SECTION                                                 */}
        {/* ──────────────────────────────────────────────────────────────── */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#ba8426] text-white text-[10px] font-bold">
              1
            </span>
            <h3 className="text-sm font-bold text-[#0f0b0a]">Hero Section</h3>
          </div>

          {/* Background Image */}
          <div>
            <label className="block text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0f0b0a]/50 mb-2">
              Background Image
            </label>
            <div className="flex items-center gap-3 mb-2">
              <input
                type="text"
                value={data.heroBackgroundImage}
                onChange={(e) => handleChange("heroBackgroundImage", e.target.value)}
                className="flex-1 bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-2.5 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
              />
              <button
                onClick={() => setShowMediaLibrary("heroBackgroundImage")}
                className="flex items-center gap-1.5 px-3 py-2.5 bg-[#faf8f6] border border-[#C4BCB3]/35 text-[11px] font-bold text-[#0f0b0a]/60 hover:text-[#ba8426] transition-colors"
              >
                <Upload size={13} /> Pilih
              </button>
            </div>
            {data.heroBackgroundImage && (
              <img
                src={data.heroBackgroundImage}
                alt="Preview"
                className="w-full h-32 object-cover rounded-lg border border-[#0f0b0a]/10"
              />
            )}
          </div>

          {renderTextSection("Hero Content", "hero", [
            { key: "Label", label: "Label", type: "input" },
            { key: "Heading", label: "Heading", type: "input" },
            { key: "Subtitle", label: "Subtitle", type: "textarea" },
          ])}
        </div>

        {/* ──────────────────────────────────────────────────────────────── */}
        {/* 2. CONTACT INFORMATION CARDS                                    */}
        {/* ──────────────────────────────────────────────────────────────── */}
        <div className="border-t border-[#0f0b0a]/5 pt-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#ba8426] text-white text-[10px] font-bold">
              2
            </span>
            <h3 className="text-sm font-bold text-[#0f0b0a]">Contact Information Cards</h3>
          </div>

          {renderTextSection("Section Heading", "contactSection", [
            { key: "Label", label: "Section Label", type: "input" },
            { key: "Heading", label: "Section Heading", type: "input" },
          ])}

          {/* Cards */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#0f0b0a]/60">
                Contact Cards
              </h4>
              <button
                onClick={addCard}
                className="flex items-center gap-1 text-[10px] font-bold text-[#ba8426] hover:text-[#D4AF37] transition-colors"
              >
                <Plus size={12} /> Tambah Card
              </button>
            </div>
            <div className="space-y-4">
              {data.contactCards.map((card, idx) => (
                <div
                  key={card.id}
                  className="border border-[#0f0b0a]/10 rounded-lg p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-[#0f0b0a]/40">Card #{idx + 1}</span>
                    <button
                      onClick={() => removeCard(idx)}
                      className="text-red-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[9px] font-bold tracking-[0.05em] uppercase text-[#0f0b0a]/35 mb-1">
                        Title
                      </label>
                      <input
                        type="text"
                        value={card.title}
                        onChange={(e) => handleCardChange(idx, "title", e.target.value)}
                        className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-3 py-2 text-xs text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold tracking-[0.05em] uppercase text-[#0f0b0a]/35 mb-1">
                        Icon
                      </label>
                      <select
                        value={card.icon}
                        onChange={(e) => handleCardChange(idx, "icon", e.target.value)}
                        className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-3 py-2 text-xs text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
                      >
                        <option value="map">📍 Map / Location</option>
                        <option value="phone">📞 Phone</option>
                        <option value="whatsapp">💬 WhatsApp</option>
                        <option value="email">✉️ Email</option>
                        <option value="instagram">📷 Instagram</option>
                      </select>
                    </div>
                  </div>
                  {/* Lines */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[9px] font-bold tracking-[0.05em] uppercase text-[#0f0b0a]/35">
                        Lines
                      </label>
                      <button
                        onClick={() => addCardLine(idx)}
                        className="text-[9px] font-bold text-[#ba8426] hover:text-[#D4AF37]"
                      >
                        + Tambah Line
                      </button>
                    </div>
                    {card.lines.map((line, lIdx) => (
                      <div key={lIdx} className="flex items-center gap-2 mb-1">
                        <input
                          type="text"
                          value={line}
                          onChange={(e) => handleCardLinesChange(idx, lIdx, e.target.value)}
                          className="flex-1 bg-[#faf8f6] border border-[#C4BCB3]/35 px-3 py-1.5 text-xs text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
                        />
                        <button
                          onClick={() => removeCardLine(idx, lIdx)}
                          className="text-red-400 hover:text-red-600 shrink-0"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[9px] font-bold tracking-[0.05em] uppercase text-[#0f0b0a]/35 mb-1">
                        Action Label
                      </label>
                      <input
                        type="text"
                        value={card.actionLabel}
                        onChange={(e) => handleCardChange(idx, "actionLabel", e.target.value)}
                        placeholder="e.g. Get Directions"
                        className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-3 py-2 text-xs text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold tracking-[0.05em] uppercase text-[#0f0b0a]/35 mb-1">
                        Action URL
                      </label>
                      <input
                        type="text"
                        value={card.actionUrl}
                        onChange={(e) => handleCardChange(idx, "actionUrl", e.target.value)}
                        placeholder="https://..."
                        className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-3 py-2 text-xs text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Opening Hours */}
          <div className="mt-6 border-t border-[#0f0b0a]/5 pt-5">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#0f0b0a]/60">
                Opening Hours
              </h4>
              <button
                onClick={addOpeningHour}
                className="flex items-center gap-1 text-[10px] font-bold text-[#ba8426] hover:text-[#D4AF37] transition-colors"
              >
                <Plus size={12} /> Tambah
              </button>
            </div>
            <div className="space-y-2">
              {data.openingHours.map((oh, idx) => (
                <div key={oh.id} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={oh.day}
                    onChange={(e) => handleOpeningHourChange(idx, "day", e.target.value)}
                    placeholder="Day"
                    className="flex-1 bg-[#faf8f6] border border-[#C4BCB3]/35 px-3 py-2 text-xs text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
                  />
                  <input
                    type="text"
                    value={oh.hours}
                    onChange={(e) => handleOpeningHourChange(idx, "hours", e.target.value)}
                    placeholder="Hours"
                    className="flex-1 bg-[#faf8f6] border border-[#C4BCB3]/35 px-3 py-2 text-xs text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
                  />
                  <button
                    onClick={() => removeOpeningHour(idx)}
                    className="text-red-400 hover:text-red-600 shrink-0"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ──────────────────────────────────────────────────────────────── */}
        {/* 3. CONTACT FORM                                                 */}
        {/* ──────────────────────────────────────────────────────────────── */}
        <div className="border-t border-[#0f0b0a]/5 pt-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#ba8426] text-white text-[10px] font-bold">
              3
            </span>
            <h3 className="text-sm font-bold text-[#0f0b0a]">Contact Form Section</h3>
          </div>

          {renderTextSection("Form Heading", "formSection", [
            { key: "Label", label: "Section Label", type: "input" },
            { key: "Heading", label: "Section Heading", type: "input" },
          ])}

          <div className="space-y-3 mt-4">
            <div>
              <label className="block text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0f0b0a]/50 mb-2">
                Button Text
              </label>
              <input
                type="text"
                value={data.formButtonText}
                onChange={(e) => handleChange("formButtonText", e.target.value)}
                className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-2.5 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
              />
            </div>
            <div>
              <ColorPicker
                label="Button Color"
                value={data.formButtonColor}
                onChange={(v) => handleChange("formButtonColor", v)}
              />
            </div>
            <div>
              <label className="block text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0f0b0a]/50 mb-2">
                WhatsApp Number
              </label>
              <input
                type="text"
                value={data.formWhatsAppNumber}
                onChange={(e) => handleChange("formWhatsAppNumber", e.target.value)}
                placeholder="6282111445704"
                className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-2.5 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
              />
            </div>
            <div>
              <label className="block text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0f0b0a]/50 mb-2">
                Form Footer Message
              </label>
              <textarea
                value={data.formSuccessMessage}
                onChange={(e) => handleChange("formSuccessMessage", e.target.value)}
                rows={2}
                className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-2.5 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60 resize-none"
              />
            </div>
          </div>
        </div>

        {/* ──────────────────────────────────────────────────────────────── */}
        {/* 4. STUDIO LOCATION                                              */}
        {/* ──────────────────────────────────────────────────────────────── */}
        <div className="border-t border-[#0f0b0a]/5 pt-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#ba8426] text-white text-[10px] font-bold">
              4
            </span>
            <h3 className="text-sm font-bold text-[#0f0b0a]">Studio Location Section</h3>
          </div>

          {renderTextSection("Location Heading", "locationSection", [
            { key: "Label", label: "Section Label", type: "input" },
            { key: "Heading", label: "Section Heading", type: "input" },
          ])}

          <div className="space-y-3 mt-4">
            <div>
              <label className="block text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0f0b0a]/50 mb-2">
                Google Maps Embed URL
              </label>
              <input
                type="text"
                value={data.googleMapsEmbedUrl}
                onChange={(e) => handleChange("googleMapsEmbedUrl", e.target.value)}
                className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-2.5 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
              />
            </div>

            {renderTextSection("Location Info", "location", [
              { key: "Title", label: "Location Title", type: "input" },
              { key: "Description", label: "Location Description", type: "textarea" },
            ])}

            <div>
              <label className="block text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0f0b0a]/50 mb-2">
                Landmarks Text
              </label>
              <input
                type="text"
                value={data.landmarksText}
                onChange={(e) => handleChange("landmarksText", e.target.value)}
                className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-2.5 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
              />
            </div>
            <div>
              <label className="block text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0f0b0a]/50 mb-2">
                Parking Text
              </label>
              <input
                type="text"
                value={data.parkingText}
                onChange={(e) => handleChange("parkingText", e.target.value)}
                className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-2.5 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0f0b0a]/50 mb-2">
                  CTA Label
                </label>
                <input
                  type="text"
                  value={data.locationCtaLabel}
                  onChange={(e) => handleChange("locationCtaLabel", e.target.value)}
                  className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-2.5 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
                />
              </div>
              <div>
                <label className="block text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0f0b0a]/50 mb-2">
                  CTA URL
                </label>
                <input
                  type="text"
                  value={data.locationCtaUrl}
                  onChange={(e) => handleChange("locationCtaUrl", e.target.value)}
                  className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-2.5 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ──────────────────────────────────────────────────────────────── */}
        {/* 5. FAQ                                                          */}
        {/* ──────────────────────────────────────────────────────────────── */}
        <div className="border-t border-[#0f0b0a]/5 pt-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#ba8426] text-white text-[10px] font-bold">
              5
            </span>
            <h3 className="text-sm font-bold text-[#0f0b0a]">FAQ Section</h3>
          </div>

          {renderTextSection("FAQ Heading", "faqSection", [
            { key: "Label", label: "Section Label", type: "input" },
            { key: "Heading", label: "Section Heading", type: "input" },
          ])}

          {/* FAQ Items */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#0f0b0a]/60">
                FAQ Items
              </h4>
              <button
                onClick={addFaq}
                className="flex items-center gap-1 text-[10px] font-bold text-[#ba8426] hover:text-[#D4AF37] transition-colors"
              >
                <Plus size={12} /> Tambah FAQ
              </button>
            </div>
            <div className="space-y-3">
              {data.faqItems.map((faq, idx) => (
                <div
                  key={faq.id}
                  className="border border-[#0f0b0a]/10 rounded-lg p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-[#0f0b0a]/40">FAQ #{idx + 1}</span>
                    <button
                      onClick={() => removeFaq(idx)}
                      className="text-red-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold tracking-[0.05em] uppercase text-[#0f0b0a]/35 mb-1">
                      Pertanyaan
                    </label>
                    <input
                      type="text"
                      value={faq.question}
                      onChange={(e) => handleFaqChange(idx, "question", e.target.value)}
                      className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-3 py-2 text-xs text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-bold tracking-[0.05em] uppercase text-[#0f0b0a]/35 mb-1">
                      Jawaban
                    </label>
                    <textarea
                      value={faq.answer}
                      onChange={(e) => handleFaqChange(idx, "answer", e.target.value)}
                      rows={3}
                      className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-3 py-2 text-xs text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60 resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ──────────────────────────────────────────────────────────────── */}
        {/* 6. BOOKING CTA                                                  */}
        {/* ──────────────────────────────────────────────────────────────── */}
        <div className="border-t border-[#0f0b0a]/5 pt-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#ba8426] text-white text-[10px] font-bold">
              6
            </span>
            <h3 className="text-sm font-bold text-[#0f0b0a]">Booking CTA Section</h3>
          </div>

          {renderTextSection("CTA Content", "ctaSection", [
            { key: "Label", label: "Section Label", type: "input" },
            { key: "Heading", label: "Section Heading", type: "input" },
            { key: "Description", label: "Section Description", type: "textarea" },
          ])}

          <div className="grid grid-cols-2 gap-3 mt-4">
            <div>
              <label className="block text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0f0b0a]/50 mb-2">
                Button Text
              </label>
              <input
                type="text"
                value={data.ctaButtonText}
                onChange={(e) => handleChange("ctaButtonText", e.target.value)}
                className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-2.5 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
              />
            </div>
            <div>
              <label className="block text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#0f0b0a]/50 mb-2">
                Button URL
              </label>
              <input
                type="text"
                value={data.ctaButtonUrl}
                onChange={(e) => handleChange("ctaButtonUrl", e.target.value)}
                placeholder="/booking"
                className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-2.5 text-sm text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}