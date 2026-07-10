"use client";

import React from "react";

const FONT_OPTIONS = [
  { value: "font-serif", label: "Serif (Oswald)" },
  { value: "font-sans", label: "Sans (Montserrat)" },
  { value: "font-mono", label: "Mono" },
];

interface FontSelectorProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export default function FontSelector({ label, value, onChange }: FontSelectorProps) {
  return (
    <div>
      {label && (
        <label className="block text-[10px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50 mb-2">
          {label}
        </label>
      )}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 rounded-lg border border-[#ba8426]/20 bg-white text-sm text-[#0f0b0a] focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426]/20 transition-all"
      >
        {FONT_OPTIONS.map((f) => (
          <option key={f.value} value={f.value}>
            {f.label}
          </option>
        ))}
      </select>
    </div>
  );
}