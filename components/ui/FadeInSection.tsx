"use client";

import React from "react";
import { motion } from "framer-motion";

interface FadeInSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
}

/**
 * Komponen wrapper untuk animasi fade-in + slide-up saat section masuk viewport.
 * Animasi hanya berjalan sekali (once: true) saat pertama kali section terlihat.
 */
export default function FadeInSection({
  children,
  className = "",
  delay = 0,
  duration = 0.7,
  yOffset = 40,
}: FadeInSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94], // easeOutQuad
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}