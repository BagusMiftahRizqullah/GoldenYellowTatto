"use client";

import React from "react";

interface ColorPickerProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export default function ColorPicker({ label, value, onChange }: ColorPickerProps) {
  return (
    <div>
      {label && (
        <label className="block text-[10px] font-bold tracking-[0.1em] uppercase text-[#0f0b0a]/50 mb-2">
          {label}
        </label>
      )}
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-10 h-9 rounded border border-[#ba8426]/20 cursor-pointer bg-transparent p-0.5 shrink-0"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 px-3 py-2 rounded-lg border border-[#ba8426]/20 bg-white text-sm text-[#0f0b0a] font-mono focus:outline-none focus:border-[#ba8426] focus:ring-1 focus:ring-[#ba8426]/20 transition-all"
          placeholder="#000000"
        />
      </div>
    </div>
  );
}