"use client";

import React from "react";
import PublicShell from "@/components/PublicShell";
import type { SiteSettings } from "@/lib/queries";

/**
 * Layout untuk semua halaman publik.
 *
 * Layout ini adalah Client Component karena Navbar memiliki
 * scroll behavior. Namun data settings tetap di-fetch secara
 * server-side oleh layout di atasnya (root layout) dan
 * dikirim melalui React Context.
 *
 * Layout ini menggunakan Route Group "(public)" sehingga:
 * - Semua halaman di dalamnya (/, /about, /artists, dll)
 *   mendapatkan Navbar + Footer publik.
 * - Halaman di luar route group (adminGoldenYellowTattoo, api)
 *   TIDAK mendapatkan Navbar publik.
 */

interface PublicLayoutProps {
  children: React.ReactNode;
}

export default function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <PublicShell>
      {children}
    </PublicShell>
  );
}