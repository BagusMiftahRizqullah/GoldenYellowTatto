'use client';

import React, { useState, FormEvent, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

// ────────────────────────────────────────────────────────────────
// Types (sesuai dengan struktur ContactPageEditor + API page_contact)
// ────────────────────────────────────────────────────────────────

interface ContactCardData {
  id: string;
  title: string;
  lines: string[];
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
  // Hero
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

  // Contact Cards Section
  contactSectionLabel: string;
  contactSectionLabelColor: string;
  contactSectionLabelFont: string;
  contactSectionHeading: string;
  contactSectionHeadingColor: string;
  contactSectionHeadingFont: string;
  contactCards: ContactCardData[];
  openingHours: OpeningHourItem[];

  // Form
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

  // Location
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

  // FAQ
  faqSectionLabel: string;
  faqSectionLabelColor: string;
  faqSectionLabelFont: string;
  faqSectionHeading: string;
  faqSectionHeadingColor: string;
  faqSectionHeadingFont: string;
  faqItems: FAQItem[];

  // CTA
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

interface FormData {
  name: string;
  email: string;
  phone: string;
  tattooStyle: string;
  preferredArtist: string;
  message: string;
}

// ────────────────────────────────────────────────────────────────
// Default fallback
// ────────────────────────────────────────────────────────────────
const defaultData: ContactPageData = {
  heroBackgroundImage: '/hero-bg.webp',
  heroLabel: "Let's Start a Conversation",
  heroLabelColor: '#ba8426',
  heroLabelFont: 'font-sans',
  heroHeading: 'Contact Us',
  heroHeadingColor: '#F5EFE6',
  heroHeadingFont: 'font-serif',
  heroSubtitle:
    "Let's create your next masterpiece together. Reach out and we'll guide you every step of the way.",
  heroSubtitleColor: '#F5EFE6',
  heroSubtitleFont: 'font-serif',

  contactSectionLabel: 'Get in Touch',
  contactSectionLabelColor: '#ba8426',
  contactSectionLabelFont: 'font-sans',
  contactSectionHeading: "We're here for you.",
  contactSectionHeadingColor: '#1a1512',
  contactSectionHeadingFont: 'font-serif',
  contactCards: [
    { id: '1', title: 'Visit the Studio', lines: ['Jl. Sunset Road No. 88', 'Seminyak, Kuta', 'Bali 80361, Indonesia'], actionLabel: 'Get Directions', actionUrl: 'https://maps.google.com/?q=Golden+Yellow+Tattoo+Seminyak+Bali', icon: 'map' },
    { id: '2', title: 'Call Us', lines: ['+62 361 1234 5678', 'Mon–Sat, 10:00 – 19:00 WITA'], actionLabel: '', actionUrl: '', icon: 'phone' },
    { id: '3', title: 'WhatsApp', lines: ['+62 821-1144-5704', 'Fast response within 2 hours'], actionLabel: 'Chat on WhatsApp', actionUrl: 'https://wa.me/6282111445704', icon: 'whatsapp' },
    { id: '4', title: 'Email', lines: ['hello@goldenyellowtattoo.com', 'We reply within 24 hours'], actionLabel: 'Send Email', actionUrl: 'mailto:hello@goldenyellowtattoo.com', icon: 'email' },
    { id: '5', title: 'Instagram', lines: ['@goldenyellowtattoo', 'Daily inspiration & portfolio'], actionLabel: 'Follow Us', actionUrl: 'https://instagram.com/goldenyellowtattoo', icon: 'instagram' },
  ],
  openingHours: [
    { id: '1', day: 'Monday — Friday', hours: '10:00 – 19:00' },
    { id: '2', day: 'Saturday', hours: '10:00 – 17:00' },
    { id: '3', day: 'Sunday & Public Holidays', hours: 'Closed' },
  ],

  formSectionLabel: 'Send a Message',
  formSectionLabelColor: '#ba8426',
  formSectionLabelFont: 'font-sans',
  formSectionHeading: 'Tell us about your vision.',
  formSectionHeadingColor: '#1a1512',
  formSectionHeadingFont: 'font-serif',
  formButtonText: 'Send Message via WhatsApp',
  formButtonColor: '#ba8426',
  formSuccessMessage:
    'Your message will be sent via WhatsApp. We typically respond within 2 hours during business hours.',
  formWhatsAppNumber: '6282111445704',

  locationSectionLabel: 'Find Us',
  locationSectionLabelColor: '#ba8426',
  locationSectionLabelFont: 'font-sans',
  locationSectionHeading: 'Studio Location',
  locationSectionHeadingColor: '#F5EFE6',
  locationSectionHeadingFont: 'font-serif',
  googleMapsEmbedUrl: 'https://www.google.com/maps?q=Golden+Yellow+Tattoo+Seminyak+Bali&output=embed',
  locationTitle: 'Located in the heart of Seminyak',
  locationTitleColor: '#F5EFE6',
  locationTitleFont: 'font-serif',
  locationDescription:
    "Our studio is tucked away on Sunset Road, just minutes from Seminyak Square and Double Six Beach. We're easy to find — look for the golden signage and tropical entrance.",
  locationDescriptionColor: '#F5EFE6',
  locationDescriptionFont: 'font-sans',
  landmarksText: '3 min from Seminyak Square • 5 min from Petitenget Temple • 7 min from Double Six Beach',
  parkingText: 'Free private parking available for all clients. Scooter parking at the studio entrance.',
  locationCtaLabel: 'Get Directions',
  locationCtaUrl: 'https://maps.google.com/?q=Golden+Yellow+Tattoo+Seminyak+Bali',

  faqSectionLabel: 'FAQ',
  faqSectionLabelColor: '#ba8426',
  faqSectionLabelFont: 'font-sans',
  faqSectionHeading: 'Frequently Asked Questions',
  faqSectionHeadingColor: '#1a1512',
  faqSectionHeadingFont: 'font-serif',
  faqItems: [
    {
      id: '1',
      question: 'How do I book an appointment?',
      answer: 'Simply head to our booking page, select your preferred date and time from our available slots, and fill in a brief description of your tattoo idea. Our team will confirm your appointment within 24 hours via WhatsApp.',
    },
    {
      id: '2',
      question: 'How much does a tattoo cost?',
      answer: 'Pricing depends on design complexity, size, and estimated session time. We provide a detailed, transparent quote during your consultation. Our minimum charge starts at IDR 1,500,000. Larger custom pieces are quoted on a project basis.',
    },
    {
      id: '3',
      question: 'What is the deposit policy?',
      answer: 'A non-refundable deposit of IDR 500,000 is required to secure your appointment and artist time. This deposit is deducted from your final session cost. Deposits can be rescheduled once with at least 48 hours notice.',
    },
    {
      id: '4',
      question: 'How should I prepare for my tattoo session?',
      answer: "Get a good night's sleep, eat a full meal beforehand, stay hydrated, and avoid alcohol for 24 hours before your session. Wear comfortable clothing that allows easy access to the tattoo area. Bring your ID — you must be 18+ with valid identification.",
    },
    {
      id: '5',
      question: 'What aftercare do you recommend?',
      answer: 'We provide detailed aftercare instructions and a complimentary aftercare kit with every tattoo. Key steps: keep the tattoo clean, apply our recommended ointment, avoid direct sunlight and submersion in water for 2–4 weeks. Our artists are always available for post-session questions.',
    },
    {
      id: '6',
      question: 'Do you do cover-ups or fix existing tattoos?',
      answer: "Yes! Our artists are highly experienced in cover-up work and tattoo restoration. During your consultation, we'll assess your existing tattoo and design a piece that effectively conceals or enhances it. Some cover-ups may require multiple sessions.",
    },
  ],

  ctaSectionLabel: 'Your Journey Begins Here',
  ctaSectionLabelColor: '#F5EFE6',
  ctaSectionLabelFont: 'font-sans',
  ctaSectionHeading: 'Ready to Start Your Tattoo Journey?',
  ctaSectionHeadingColor: '#F5EFE6',
  ctaSectionHeadingFont: 'font-serif',
  ctaSectionDescription:
    "Book a consultation with one of our artists and let's bring your vision to life. Every great tattoo starts with a conversation.",
  ctaSectionDescriptionColor: '#F5EFE6',
  ctaSectionDescriptionFont: 'font-sans',
  ctaButtonText: 'Book a Consultation',
  ctaButtonUrl: '/booking',
};

const tattooStyles = [
  'Fine Line',
  'Realism',
  'Traditional / Neo-Traditional',
  'Blackwork / Dotwork',
  'Watercolor',
  'Japanese',
  'Tribal / Geometric',
  'Custom Illustrative',
  'Cover-Up',
  'Not Sure Yet',
];

const artists = ['Any Artist', 'Made', 'Nyoman', 'Ketut'];

// ────────────────────────────────────────────────────────────────
// Helpers
// ────────────────────────────────────────────────────────────────

function getCardIcon(iconName: string) {
  switch (iconName) {
    case 'map':
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      );
    case 'phone':
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      );
    case 'email':
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      );
    default:
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      );
  }
}

// ────────────────────────────────────────────────────────────────
// Reusable Sub-components
// ────────────────────────────────────────────────────────────────

function GoldDivider() {
  return (
    <div className="flex items-center justify-center gap-3 py-3">
      <span className="block w-8 h-px bg-[#ba8426]/50" />
      <span className="block w-1.5 h-1.5 rotate-45 bg-[#ba8426]/60" />
      <span className="block w-8 h-px bg-[#ba8426]/50" />
    </div>
  );
}

function SectionLabel({ text, color, fontClass }: { text: string; color: string; fontClass: string }) {
  return (
    <div className="flex items-center justify-center gap-3 mb-6">
      <span className="block w-8 h-px bg-[#ba8426]/60" />
      <p
        className={`text-[10px] font-bold tracking-[0.25em] uppercase ${fontClass}`}
        style={{ color }}
      >
        {text}
      </p>
    </div>
  );
}

function SectionHeading({ text, color, fontClass, italicWord }: { text: string; color: string; fontClass: string; italicWord?: string }) {
  // If italicWord is provided, wrap the last occurrence of that word in italic span
  if (italicWord) {
    const parts = text.split(new RegExp(`(${italicWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'g'));
    return (
      <h2
        className={`text-[1.6rem] md:text-[2.2rem] font-bold ${fontClass}`}
        style={{ color }}
      >
        {parts.map((part, i) =>
          part === italicWord ? (
            <span key={i} className="italic font-normal text-[#ba8426]">{part}</span>
          ) : (
            <span key={i}>{part}</span>
          )
        )}
      </h2>
    );
  }
  return (
    <h2
      className={`text-[1.6rem] md:text-[2.2rem] font-bold ${fontClass}`}
      style={{ color }}
    >
      {text}
    </h2>
  );
}

function FAQItemCard({ faq, index }: { faq: FAQItem; index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="bg-[#faf7f3] border border-[#C4BCB3]/15 overflow-hidden group hover:border-[#ba8426]/20 transition-colors duration-400"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-6 py-5 text-left"
        aria-expanded={isOpen}
      >
        <span className="text-sm md:text-base font-serif font-bold text-[#1a1512] pr-6">
          {faq.question}
        </span>
        <span
          className={`flex-shrink-0 w-6 h-6 flex items-center justify-center border border-[#1a1512]/15 transition-all duration-400 ${
            isOpen ? 'bg-[#ba8426] border-[#ba8426]' : ''
          }`}
        >
          <svg
            className={`w-3 h-3 transition-transform duration-400 ${
              isOpen ? 'text-white rotate-45' : 'text-[#1a1512]/40'
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </span>
      </button>
      <div
        className={`px-6 overflow-hidden transition-all duration-400 ease-out ${
          isOpen ? 'pb-5 max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="text-[13px] md:text-sm font-sans text-[#1a1512]/55 leading-relaxed">
          {faq.answer}
        </p>
      </div>
    </motion.div>
  );
}

// ────────────────────────────────────────────────────────────────
// Animation Variants
// ────────────────────────────────────────────────────────────────
const fadeUpVariant = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

// ────────────────────────────────────────────────────────────────
// Main Page Component
// ────────────────────────────────────────────────────────────────

export default function ContactPage() {
  const [data, setData] = useState<ContactPageData>(defaultData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchContactSettings() {
      try {
        const res = await fetch('/api/admin/landing-page/page_contact');
        if (res.ok) {
          const json = await res.json();
          // Merge dengan default data untuk memastikan semua field ada
          if (json && Object.keys(json).length > 0) {
            setData((prev) => ({
              ...prev,
              ...json,
              contactCards: json.contactCards?.length ? json.contactCards : prev.contactCards,
              openingHours: json.openingHours?.length ? json.openingHours : prev.openingHours,
              faqItems: json.faqItems?.length ? json.faqItems : prev.faqItems,
            }));
          }
        }
      } catch (err) {
        console.warn('Failed to fetch contact page settings, using defaults:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchContactSettings();
  }, []);

  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    tattooStyle: '',
    preferredArtist: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const waNumberRaw = (data.formWhatsAppNumber || '6282111445704').replace(/[^0-9]/g, '');
    const text = `
*New Contact Message — Golden Yellow Tattoo*

*Name:* ${form.name}
*Email:* ${form.email}
*WhatsApp:* ${form.phone}
*Tattoo Style:* ${form.tattooStyle || '-'}
*Preferred Artist:* ${form.preferredArtist || '-'}
*Message:*
${form.message || '-'}
    `.trim();
    window.open(`https://wa.me/${waNumberRaw}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const getDirectionsUrl = () => {
    const embedUrl = data.googleMapsEmbedUrl || '';
    const match = embedUrl.match(/q=([^&]+)/);
    if (match) {
      return `https://maps.google.com/?q=${encodeURIComponent(decodeURIComponent(match[1]))}`;
    }
    return data.locationCtaUrl || 'https://maps.google.com/?q=Golden+Yellow+Tattoo+Seminyak+Bali';
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#f4efed] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#ba8426] border-t-transparent rounded-full animate-spin" />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f4efed] overflow-x-hidden">
      {/* ================================================================ */}
      {/* 1. HERO                                                          */}
      {/* ================================================================ */}
      <section className="relative h-[55vh] md:h-[65vh] min-h-[450px] flex items-center justify-center bg-[#0f0b0a] overflow-hidden">
        <Image
          src={data.heroBackgroundImage || '/hero-bg.webp'}
          alt="Contact Golden Yellow Tattoo"
          fill
          className="object-cover opacity-40 scale-105"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f0b0a]/70 via-[#0f0b0a]/50 to-[#0f0b0a]/85" />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#ba8426]/10 via-transparent to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#ba8426]/[0.05] rounded-full blur-3xl pointer-events-none" />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative z-10 text-center px-4 max-w-3xl mx-auto"
        >
          <motion.p
            variants={fadeUpVariant}
            className={`text-[10px] md:text-[11px] font-extrabold tracking-[0.3em] uppercase mb-6 ${data.heroLabelFont}`}
            style={{ color: data.heroLabelColor }}
          >
            {data.heroLabel}
          </motion.p>
          <motion.h1
            variants={fadeUpVariant}
            className={`text-[2.8rem] sm:text-[3.5rem] md:text-[5rem] lg:text-[6rem] font-bold leading-[0.9] tracking-tight ${data.heroHeadingFont}`}
            style={{ color: data.heroHeadingColor }}
          >
            {data.heroHeading}
          </motion.h1>
          <motion.p
            variants={fadeUpVariant}
            className={`text-sm md:text-base italic mt-6 max-w-xl mx-auto leading-relaxed ${data.heroSubtitleFont}`}
            style={{ color: data.heroSubtitleColor }}
          >
            {data.heroSubtitle}
          </motion.p>
        </motion.div>
        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#f4efed] to-transparent pointer-events-none" />
      </section>

      {/* ================================================================ */}
      {/* 2. CONTACT INFORMATION CARDS                                      */}
      {/* ================================================================ */}
      <section className="py-16 md:py-24 bg-[#f4efed] relative">
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
            backgroundRepeat: 'repeat',
            backgroundSize: '200px 200px',
          }}
        />

        <div className="container mx-auto px-4 lg:px-12 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUpVariant}
            className="text-center mb-14"
          >
            <SectionLabel text={data.contactSectionLabel} color={data.contactSectionLabelColor} fontClass={data.contactSectionLabelFont} />
            <SectionHeading text={data.contactSectionHeading} color={data.contactSectionHeadingColor} fontClass={data.contactSectionHeadingFont} />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 md:gap-6"
          >
            {data.contactCards.map((card, idx) => (
              <motion.div
                key={card.id}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, delay: idx * 0.06 },
                  },
                }}
                className="bg-white border border-[#C4BCB3]/20 p-6 md:p-7 shadow-sm hover:shadow-lg hover:shadow-[#1a1512]/5 transition-shadow duration-500 flex flex-col"
              >
                <div className="w-11 h-11 flex items-center justify-center border border-[#ba8426]/20 text-[#ba8426] mb-5">
                  {getCardIcon(card.icon)}
                </div>
                <h4 className="text-[10px] font-extrabold tracking-[0.15em] uppercase text-[#1a1512]/60 mb-3 font-sans">
                  {card.title}
                </h4>
                <div className="flex-1">
                  {card.lines.map((line, i) => (
                    <p
                      key={i}
                      className={`font-sans leading-relaxed ${
                        i === 0
                          ? 'text-[13px] md:text-sm text-[#1a1512]/75'
                          : 'text-[11px] text-[#1a1512]/45 mt-0.5'
                      }`}
                    >
                      {line}
                    </p>
                  ))}
                </div>
                {card.actionLabel && card.actionUrl && (
                  <a
                    href={card.actionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 text-[10px] font-extrabold tracking-[0.12em] uppercase text-[#ba8426] hover:text-[#D4AF37] font-sans border-b border-[#ba8426]/25 hover:border-[#ba8426] pb-0.5 transition-all w-fit"
                  >
                    {card.actionLabel}
                  </a>
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* Opening Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-center"
          >
            {data.openingHours.map((item) => (
              <div key={item.id} className="flex items-baseline gap-2">
                <span className="text-[10px] font-extrabold tracking-[0.1em] uppercase text-[#1a1512]/50 font-sans">
                  {item.day}
                </span>
                <span className="text-[11px] font-medium font-sans text-[#1a1512]/70">
                  {item.hours}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 3. CONTACT FORM                                                   */}
      {/* ================================================================ */}
      <section className="py-16 md:py-24 bg-[#f4efed]">
        <div className="container mx-auto px-4 lg:px-12 max-w-2xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUpVariant}
            className="text-center mb-12"
          >
            <SectionLabel text={data.formSectionLabel} color={data.formSectionLabelColor} fontClass={data.formSectionLabelFont} />
            <SectionHeading text={data.formSectionHeading} color={data.formSectionHeadingColor} fontClass={data.formSectionHeadingFont} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="bg-white border border-[#C4BCB3]/20 p-8 md:p-12 shadow-lg shadow-[#1a1512]/3"
          >
            <GoldDivider />

            <form className="mt-4 space-y-6" onSubmit={handleSubmit}>
              {/* Row 1: Name + Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-extrabold tracking-[0.15em] uppercase text-[#1a1512]/50 mb-2 font-sans">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-3.5 text-[13px] font-sans text-[#1a1512] placeholder:text-[#1a1512]/25 focus:outline-none focus:border-[#ba8426]/60 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold tracking-[0.15em] uppercase text-[#1a1512]/50 mb-2 font-sans">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-3.5 text-[13px] font-sans text-[#1a1512] placeholder:text-[#1a1512]/25 focus:outline-none focus:border-[#ba8426]/60 transition-colors"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-[10px] font-extrabold tracking-[0.15em] uppercase text-[#1a1512]/50 mb-2 font-sans">
                  WhatsApp Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  placeholder="+62 812 3456 7890"
                  className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-3.5 text-[13px] font-sans text-[#1a1512] placeholder:text-[#1a1512]/25 focus:outline-none focus:border-[#ba8426]/60 transition-colors"
                />
              </div>

              {/* Row 2: Tattoo Style + Preferred Artist */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-extrabold tracking-[0.15em] uppercase text-[#1a1512]/50 mb-2 font-sans">
                    Tattoo Style
                  </label>
                  <div className="relative">
                    <select
                      name="tattooStyle"
                      value={form.tattooStyle}
                      onChange={handleChange}
                      className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-3.5 text-[13px] font-sans text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60 transition-colors appearance-none pr-10"
                    >
                      <option value="" className="text-[#1a1512]/35">Select a style</option>
                      {tattooStyles.map((s) => (
                        <option key={s} value={s} className="text-[#1a1512]">
                          {s}
                        </option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-[#1a1512]/25">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold tracking-[0.15em] uppercase text-[#1a1512]/50 mb-2 font-sans">
                    Preferred Artist
                  </label>
                  <div className="relative">
                    <select
                      name="preferredArtist"
                      value={form.preferredArtist}
                      onChange={handleChange}
                      className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-3.5 text-[13px] font-sans text-[#1a1512] focus:outline-none focus:border-[#ba8426]/60 transition-colors appearance-none pr-10"
                    >
                      {artists.map((a) => (
                        <option key={a} value={a} className="text-[#1a1512]">
                          {a}
                        </option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-[#1a1512]/25">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-[10px] font-extrabold tracking-[0.15em] uppercase text-[#1a1512]/50 mb-2 font-sans">
                  Your Message *
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell us about your idea — style, placement, size, budget, reference images, and anything else you'd like us to know..."
                  className="w-full bg-[#faf8f6] border border-[#C4BCB3]/35 px-4 py-3.5 text-[13px] font-sans text-[#1a1512] placeholder:text-[#1a1512]/25 focus:outline-none focus:border-[#ba8426]/60 transition-colors resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full text-white text-[11px] md:text-[12px] font-extrabold uppercase tracking-[0.2em] py-4 px-10 transition-colors font-sans hover:opacity-90"
                style={{ backgroundColor: data.formButtonColor }}
              >
                {data.formButtonText}
              </button>

              <p className="text-[10px] font-sans text-[#1a1512]/30 text-center">
                {data.formSuccessMessage}
              </p>
            </form>
          </motion.div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 4. STUDIO LOCATION                                                */}
      {/* ================================================================ */}
      <section className="py-16 md:py-24 bg-[#0f0b0a] border-y border-[#F5EFE6]/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 border-r border-t border-[#ba8426]/8 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 border-l border-b border-[#ba8426]/8 pointer-events-none" />

        <div className="container mx-auto px-4 lg:px-12 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUpVariant}
            className="text-center mb-12"
          >
            <SectionLabel text={data.locationSectionLabel} color={data.locationSectionLabelColor} fontClass={data.locationSectionLabelFont} />
            <SectionHeading text={data.locationSectionHeading} color={data.locationSectionHeadingColor} fontClass={data.locationSectionHeadingFont} />
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7 }}
              className="w-full lg:w-3/5"
            >
              <div className="border border-[#F5EFE6]/10 overflow-hidden">
                <iframe
                  src={data.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  className="w-full aspect-[16/10] lg:aspect-[4/3] min-h-[320px] border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Golden Yellow Tattoo Studio Location"
                />
              </div>
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7 }}
              className="w-full lg:w-2/5 flex flex-col justify-center"
            >
              <h3
                className={`text-[1.1rem] md:text-[1.3rem] font-bold mb-6 leading-tight ${data.locationTitleFont}`}
                style={{ color: data.locationTitleColor }}
              >
                {data.locationTitle}
              </h3>

              <p
                className={`text-[13px] md:text-sm leading-relaxed mb-8 ${data.locationDescriptionFont}`}
                style={{ color: data.locationDescriptionColor }}
              >
                {data.locationDescription}
              </p>

              {/* Landmarks & Parking */}
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <span className="text-[#ba8426] mt-0.5 flex-shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-[11px] font-extrabold tracking-[0.1em] uppercase text-[#F5EFE6]/60 font-sans mb-1">
                      Nearby Landmarks
                    </p>
                    <p className="text-[12px] font-sans text-[#F5EFE6]/40 leading-relaxed">
                      {data.landmarksText}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-[#ba8426] mt-0.5 flex-shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-[11px] font-extrabold tracking-[0.1em] uppercase text-[#F5EFE6]/60 font-sans mb-1">
                      Parking
                    </p>
                    <p className="text-[12px] font-sans text-[#F5EFE6]/40 leading-relaxed">
                      {data.parkingText}
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={getDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#ba8426] hover:bg-[#D4AF37] text-white text-[11px] font-extrabold uppercase tracking-[0.15em] px-8 py-3.5 transition-colors font-sans w-fit"
              >
                {data.locationCtaLabel}
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 5. FAQ                                                            */}
      {/* ================================================================ */}
      <section className="py-16 md:py-24 bg-[#f4efed] relative">
        <div
          className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
            backgroundRepeat: 'repeat',
            backgroundSize: '200px 200px',
          }}
        />

        <div className="container mx-auto px-4 lg:px-12 relative z-10 max-w-3xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUpVariant}
            className="text-center mb-14"
          >
            <SectionLabel text={data.faqSectionLabel} color={data.faqSectionLabelColor} fontClass={data.faqSectionLabelFont} />
            <SectionHeading text={data.faqSectionHeading} color={data.faqSectionHeadingColor} fontClass={data.faqSectionHeadingFont} />
            <GoldDivider />
          </motion.div>

          <div className="space-y-3">
            {data.faqItems.map((faq, idx) => (
              <FAQItemCard key={faq.id} faq={faq} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 6. BOOKING CTA                                                    */}
      {/* ================================================================ */}
      <section className="py-20 md:py-28 bg-[#0f0b0a] border-y border-[#F5EFE6]/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 border-l border-t border-[#ba8426]/10 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-64 h-64 border-r border-b border-[#ba8426]/10 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#ba8426]/[0.03] rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 lg:px-12 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer}
            className="text-center max-w-xl mx-auto"
          >
            <motion.p
              variants={fadeUpVariant}
              className={`text-[10px] font-extrabold tracking-[0.3em] uppercase mb-4 ${data.ctaSectionLabelFont}`}
              style={{ color: data.ctaSectionLabelColor }}
            >
              {data.ctaSectionLabel}
            </motion.p>

            <motion.h2
              variants={fadeUpVariant}
              className={`text-[1.8rem] md:text-[2.6rem] font-bold leading-tight mb-4 ${data.ctaSectionHeadingFont}`}
              style={{ color: data.ctaSectionHeadingColor }}
            >
              {data.ctaSectionHeading}
            </motion.h2>

            <motion.p
              variants={fadeUpVariant}
              className={`text-sm md:text-[15px] leading-relaxed mb-8 ${data.ctaSectionDescriptionFont}`}
              style={{ color: data.ctaSectionDescriptionColor }}
            >
              {data.ctaSectionDescription}
            </motion.p>

            <GoldDivider />

            <motion.div variants={fadeUpVariant} className="mt-4">
              <Link
                href={data.ctaButtonUrl}
                className="inline-flex items-center gap-2 bg-[#ba8426] hover:bg-[#D4AF37] text-white text-[11px] font-extrabold uppercase tracking-[0.2em] px-12 py-4 transition-colors font-sans"
              >
                {data.ctaButtonText}
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}