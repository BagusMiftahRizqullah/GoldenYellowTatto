"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useSiteSettings } from "@/lib/settings-context";

/**
 * PublicShell — Shell untuk semua halaman publik.
 *
 * Membungkus children dengan Navbar dan Footer.
 * Data settings diambil dari SiteSettingsContext
 * (diisi oleh Root Layout tanpa client-side fetch).
 *
 * Route Group "(public)" memastikan PublicShell hanya
 * dirender untuk halaman publik, BUKAN untuk admin atau API.
 */

export default function PublicShell({ children }: { children: React.ReactNode }) {
  const settings = useSiteSettings();

  return (
    <>
      <Navbar settings={settings} />
      <main className="min-h-screen">{children}</main>
      <Footer settings={settings} />
    </>
  );
}