"use client";

import { useState } from "react";
import { Palette, Layout, ChevronRight, ArrowLeft } from "lucide-react";
import HeroSectionEditor from "@/components/admin/HeroSectionEditor";

type SectionKey = "hero" | "about" | "artists" | "portfolio" | "achievements" | "process" | "consultation" | "studio" | "cta" | "faq";

interface SubMenu {
  key: SectionKey;
  label: string;
  description: string;
  enabled: boolean;
}

const subMenus: SubMenu[] = [
  { key: "hero", label: "Hero Section", description: "Atur background, heading, deskripsi, dan tombol CTA", enabled: true },
  { key: "about", label: "About Us Section", description: "Coming soon", enabled: false },
  { key: "artists", label: "Artists Section", description: "Coming soon", enabled: false },
  { key: "portfolio", label: "Portfolio Section", description: "Coming soon", enabled: false },
  { key: "achievements", label: "Achievements Section", description: "Coming soon", enabled: false },
  { key: "process", label: "Process Section", description: "Coming soon", enabled: false },
  { key: "consultation", label: "Consultation Banner", description: "Coming soon", enabled: false },
  { key: "studio", label: "Studio Section", description: "Coming soon", enabled: false },
  { key: "cta", label: "CTA Banner", description: "Coming soon", enabled: false },
  { key: "faq", label: "FAQ Section", description: "Coming soon", enabled: false },
];

export default function AppearancePage() {
  const [activeSection, setActiveSection] = useState<SectionKey | null>(null);

  // Jika ada section yang aktif, tampilkan editor section tersebut
  if (activeSection === "hero") {
    return (
      <div>
        <button
          onClick={() => setActiveSection(null)}
          className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50 hover:text-[#ba8426] mb-6 transition-colors"
        >
          <ArrowLeft size={14} />
          Kembali ke Menu Appearance
        </button>
        <HeroSectionEditor />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-lg bg-[#ba8426]/10 flex items-center justify-center">
          <Palette size={22} className="text-[#ba8426]" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-[#0f0b0a] tracking-tight">Menu Appearance</h1>
          <p className="text-xs text-[#0f0b0a]/50 mt-0.5">Atur tampilan landing page per section</p>
        </div>
      </div>

      {/* Sub Menu Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {subMenus.map((menu) => (
          <button
            key={menu.key}
            onClick={() => menu.enabled && setActiveSection(menu.key)}
            disabled={!menu.enabled}
            className={`group flex items-start gap-4 p-5 rounded-xl border transition-all duration-300 text-left ${
              menu.enabled
                ? "bg-white border-[#ba8426]/10 hover:border-[#ba8426]/40 hover:shadow-md cursor-pointer"
                : "bg-[#f4efed]/30 border-[#0f0b0a]/5 cursor-not-allowed opacity-50"
            }`}
          >
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                menu.enabled
                  ? "bg-[#ba8426]/10 group-hover:bg-[#ba8426]/20 transition-colors"
                  : "bg-[#0f0b0a]/5"
              }`}
            >
              <Layout
                size={20}
                className={menu.enabled ? "text-[#ba8426]" : "text-[#0f0b0a]/30"}
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3
                  className={`text-sm font-bold tracking-tight ${
                    menu.enabled ? "text-[#0f0b0a] group-hover:text-[#ba8426]" : "text-[#0f0b0a]/40"
                  } transition-colors`}
                >
                  {menu.label}
                </h3>
                {!menu.enabled && (
                  <span className="text-[9px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/25 bg-[#0f0b0a]/5 px-2 py-0.5 rounded-full">
                    Soon
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#0f0b0a]/40 mt-1 leading-relaxed">{menu.description}</p>
            </div>
            {menu.enabled && (
              <ChevronRight
                size={16}
                className="text-[#0f0b0a]/20 group-hover:text-[#ba8426] group-hover:translate-x-1 transition-all shrink-0 mt-1"
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}