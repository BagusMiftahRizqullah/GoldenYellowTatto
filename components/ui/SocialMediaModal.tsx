"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageCircle } from "lucide-react";
import { useUIStore } from "@/stores/uiStore";
import { useSettings } from "@/hooks/usePublicQueries";

/**
 * Data sosial media default — digunakan sebagai fallback
 * jika SiteSetting belum dikonfigurasi.
 */
const DEFAULT_SOCIAL_LINKS = {
  social_whatsapp: "https://wa.me/6282111445704",
  social_instagram: "https://www.instagram.com/goldenyellow_bali",
  social_facebook: "https://facebook.com/goldenyellowtattoo",
};

/** Definisi visual per platform (color, gradien, ikon). */
const PLATFORM_CONFIG: Record<
  string,
  {
    label: string;
    color: string;
    bgGradient: string;
    shadowColor: string;
    icon: React.ReactNode;
  }
> = {
  whatsapp: {
    label: "WhatsApp",
    color: "#25D366",
    bgGradient: "from-[#075e54] via-[#128c7e] to-[#25D366]",
    shadowColor: "shadow-[#25D366]/30",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
  instagram: {
    label: "Instagram",
    color: "#E1306C",
    bgGradient:
      "from-[#f09433] via-[#e6683c] via-[#dc2743] via-[#cc2366] to-[#bc1888]",
    shadowColor: "shadow-[#E1306C]/30",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  facebook: {
    label: "Facebook",
    color: "#1877F2",
    bgGradient: "from-[#166fe5] to-[#1877F2]",
    shadowColor: "shadow-[#1877F2]/30",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
};

/** Key SiteSetting → platform id mapping. */
const SOCIAL_SETTING_KEYS: Record<string, string> = {
  social_whatsapp: "whatsapp",
  social_instagram: "instagram",
  social_facebook: "facebook",
};

/**
 * Bangun array social links dari SiteSetting (atau fallback default).
 * Hanya menampilkan platform yang URL-nya tidak kosong.
 */
function buildSocialLinks(
  settings: Record<string, string> | undefined
): {
  id: string;
  label: string;
  url: string;
  color: string;
  bgGradient: string;
  shadowColor: string;
  icon: React.ReactNode;
}[] {
  const links: ReturnType<typeof buildSocialLinks> = [];
  for (const [settingKey, platformId] of Object.entries(SOCIAL_SETTING_KEYS)) {
    const url =
      settings?.[settingKey] ||
      DEFAULT_SOCIAL_LINKS[settingKey as keyof typeof DEFAULT_SOCIAL_LINKS] ||
      "";
    if (!url) continue; // Skip blank URLs intentionally left empty by the administrator
    const cfg = PLATFORM_CONFIG[platformId];
    if (!cfg) continue;
    links.push({
      id: platformId,
      label: cfg.label,
      url,
      color: cfg.color,
      bgGradient: cfg.bgGradient,
      shadowColor: cfg.shadowColor,
      icon: cfg.icon,
    });
  }
  return links;
}

/**
 * Animation variants for container & items.
 */
const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.85, y: 40 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      damping: 22,
      stiffness: 350,
      mass: 0.9,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: 25,
    transition: { duration: 0.2, ease: "easeInOut" as const },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1 + i * 0.08,
      type: "spring" as const,
      damping: 20,
      stiffness: 320,
    },
  }),
  selected: {
    scale: 1.05,
    y: -6,
    boxShadow:
      "0 20px 40px -12px rgba(0,0,0,0.3), 0 0 0 3px var(--glow-color)",
    transition: {
      type: "spring" as const,
      damping: 14,
      stiffness: 400,
    },
  },
  tap: {
    scale: 0.94,
    transition: { duration: 0.1 },
  },
};

export default function SocialMediaModal() {
  const { isSocialMediaModalOpen, closeSocialMediaModal } = useUIStore();
  const { data: settings } = useSettings();
  const [selectedId, setSelectedId] = React.useState<string | null>(null);

  // Bangun social links dari SiteSetting (dengan fallback default)
  const socialLinks = React.useMemo(
    () => buildSocialLinks(settings as Record<string, string> | undefined),
    [settings]
  );

  return (
    <AnimatePresence>
      {isSocialMediaModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-[#0f0b0a]/75 backdrop-blur-lg"
            onClick={closeSocialMediaModal}
          />

          {/* Modal — compact & modern */}
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative w-full max-w-[400px] bg-[#fdfbf7] rounded-[2rem] shadow-2xl shadow-black/25 
                       border border-[#e6ddd3]/60 overflow-hidden z-10"
          >
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ba8426] via-[#d4a94e] to-[#ba8426]" />

            {/* Dots pattern */}
            <div
              className="absolute inset-0 opacity-[0.03] pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(circle, #ba8426 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            />

            {/* Header */}
            <div className="relative px-6 pt-7 pb-4 text-center">
              {/* Close button */}
              <motion.button
                onClick={closeSocialMediaModal}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0f0b0a]/5 hover:bg-[#0f0b0a]/10 
                           flex items-center justify-center transition-colors group border border-[#e6ddd3]/50"
                aria-label="Close modal"
              >
                <X className="w-3.5 h-3.5 text-[#5c4a3a] group-hover:text-[#ba8426] transition-colors" />
              </motion.button>

              {/* Icon */}
              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  delay: 0.08,
                  type: "spring",
                  stiffness: 400,
                  damping: 14,
                }}
                className="mx-auto mb-4 w-14 h-14 rounded-[1.25rem] bg-gradient-to-br from-[#ba8426] via-[#d4a94e] to-[#8b6914] flex items-center justify-center shadow-lg shadow-[#ba8426]/25 rotate-3"
              >
                <MessageCircle className="w-[26px] h-[26px] text-white -rotate-3 drop-shadow-sm" />
              </motion.div>

              <h2 className="text-xl font-serif font-bold text-[#1a1512] tracking-tight">
                Contact Us
              </h2>
              <p className="text-xs font-sans text-[#7a6a5c] mt-1.5 leading-relaxed">
                Choose a platform to start a consultation
              </p>

              {/* Divider */}
              <div className="flex items-center justify-center gap-2.5 mt-4">
                <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#d4a94e]/40" />
                <span className="w-1 h-1 rounded-full bg-[#d4a94e]/60" />
                <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#d4a94e]/40" />
              </div>
            </div>

            {/* Horizontal Social Links */}
            <div className="px-5 pb-3 flex items-stretch justify-center gap-3">
              {socialLinks.map((link, idx) => (
                <motion.a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  custom={idx}
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  whileHover="selected"
                  whileTap="tap"
                  style={
                    {
                      "--glow-color": link.color,
                    } as React.CSSProperties
                  }
                  className={`flex flex-col items-center justify-center gap-2.5 flex-1 min-w-[90px] 
                             px-3 py-5 rounded-[1.25rem] text-white cursor-pointer
                             bg-gradient-to-br ${link.bgGradient}
                             shadow-md ${link.shadowColor}
                             relative overflow-hidden group`}
                >
                  {/* Overlay glow */}
                  <div className="absolute inset-0 bg-white/0 group-hover:bg-white/8 transition-colors duration-400 rounded-[1.25rem]" />

                  {/* Shine sweep */}
                  <div className="absolute -inset-full h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/18 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 group-hover:animate-[shimmer_0.7s_ease-in-out]" />

                  {/* Icon */}
                  <div className="relative flex-shrink-0 w-11 h-11 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center 
                                  group-hover:bg-white/30 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
                    <div className="transform transition-transform duration-300 group-hover:scale-110">
                      {link.icon}
                    </div>
                  </div>

                  {/* Label */}
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.08em] font-sans text-white/95 
                                   group-hover:text-white transition-colors">
                    {link.label}
                  </span>

                  {/* "Selected" ring indicator */}
                  <motion.div
                    className="absolute inset-0 rounded-[1.25rem] border-2 border-white/30 pointer-events-none"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                </motion.a>
              ))}
            </div>

            {/* Footer */}
            <div className="px-6 pb-5 pt-2 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#f0ebe0]/60 rounded-full mb-2.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22c55e] opacity-70" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22c55e]" />
                </span>
                <p className="text-[11px] font-sans font-medium text-[#5c4a3a]">
                  Online • Responds in 1–2 hours
                </p>
              </div>
              <p className="text-[10px] font-sans text-[#b8a799] leading-relaxed">
                24/7 — Every Day
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
