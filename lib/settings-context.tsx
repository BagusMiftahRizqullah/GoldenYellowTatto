"use client";

import React, { createContext, useContext } from "react";
import type { SiteSettings } from "@/lib/queries";

/**
 * SiteSettingsContext — menyediakan data Site Settings ke seluruh
 * komponen client tanpa perlu client-side fetch.
 *
 * Data diisi oleh Root Layout (Server Component) dan dikonsumsi
 * oleh PublicShell, Navbar, Footer, dan komponen publik lainnya.
 */

const SiteSettingsContext = createContext<SiteSettings | null>(null);

export function useSiteSettings(): SiteSettings {
  const ctx = useContext(SiteSettingsContext);
  if (!ctx) {
    throw new Error(
      "useSiteSettings() harus digunakan di dalam <SiteSettingsProvider>"
    );
  }
  return ctx;
}

export function SiteSettingsProvider({
  settings,
  children,
}: {
  settings: SiteSettings;
  children: React.ReactNode;
}) {
  return React.createElement(
    SiteSettingsContext.Provider,
    { value: settings },
    children
  );
}