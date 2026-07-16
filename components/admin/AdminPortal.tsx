"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

/**
 * Portal wrapper untuk modal admin.
 * Me-render children ke document.body agar fixed overlay menutupi
 * seluruh layar termasuk header sticky (z-30) pada layout admin.
 */
export default function AdminPortal({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(children, document.body);
}