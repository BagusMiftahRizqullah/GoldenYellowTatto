"use client";

import React, { useMemo } from "react";
import { usePublicBookingSettings } from "@/hooks/usePublicQueries";
import {
  formatDepositRange,
  parseDepositTiers,
} from "@/lib/booking-deposit";

interface DetailFormStepProps {
  customerName: string;
  customerEmail: string;
  phone: string;
  style: string;
  placement: string;
  sizeCategory: string;
  details: string;
  referenceFile: File | null;
  onCustomerChange: (partial: { customerName?: string; customerEmail?: string; phone?: string }) => void;
  onTattooChange: (partial: { style?: string; placement?: string; sizeCategory?: string; details?: string; referenceFile?: File | null }) => void;
}

const STYLE_OPTIONS = [
  "Realism",
  "Neo-Traditional",
  "Traditional / Old School",
  "Japanese / Irezumi",
  "Tribal",
  "Blackwork / Dotwork",
  "Geometric",
  "Watercolor",
  "Minimalist / Fine Line",
  "Illustrative",
  "Sketch",
  "Lettering / Script",
  "Other",
];

const PLACEMENT_OPTIONS = [
  "Arm",
  "Forearm",
  "Wrist",
  "Chest",
  "Back",
  "Shoulder",
  "Leg",
  "Thigh",
  "Calf",
  "Ankle",
  "Neck",
  "Hand",
  "Foot",
  "Other",
];

export default function DetailFormStep({
  customerName,
  customerEmail,
  phone,
  style,
  placement,
  sizeCategory,
  details,
  referenceFile,
  onCustomerChange,
  onTattooChange,
}: DetailFormStepProps) {
  const { data: bookingSettings } = usePublicBookingSettings();
  const depositTiers = useMemo(
    () => parseDepositTiers(bookingSettings?.booking_deposit_tiers),
    [bookingSettings],
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    onTattooChange({ referenceFile: file });
  };

  return (
    <div className="space-y-8">
      {/* Section: Customer Information */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px flex-1 bg-[#ba8426]/15" />
          <h3 className="text-xs font-extrabold text-[#1a1512] uppercase tracking-[0.2em] font-sans whitespace-nowrap">
            Your Details
          </h3>
          <div className="h-px flex-1 bg-[#ba8426]/15" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#A89F91] mb-2 font-sans">
              Full Name *
            </label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => onCustomerChange({ customerName: e.target.value })}
              placeholder="Enter your full name"
              className="w-full px-4 py-3 border border-[#ba8426]/10 bg-white text-[#1a1512] text-sm font-sans placeholder:text-[#A89F91]/50 focus:outline-none focus:border-[#ba8426]/50 transition-colors"
            />
          </div>

          <div>
            <label className="block text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#A89F91] mb-2 font-sans">
              Email *
            </label>
            <input
              type="email"
              value={customerEmail}
              onChange={(e) => onCustomerChange({ customerEmail: e.target.value })}
              placeholder="you@example.com"
              className="w-full px-4 py-3 border border-[#ba8426]/10 bg-white text-[#1a1512] text-sm font-sans placeholder:text-[#A89F91]/50 focus:outline-none focus:border-[#ba8426]/50 transition-colors"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#A89F91] mb-2 font-sans">
              Phone / WhatsApp *
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => onCustomerChange({ phone: e.target.value })}
              placeholder="+62 812-3456-7890"
              className="w-full px-4 py-3 border border-[#ba8426]/10 bg-white text-[#1a1512] text-sm font-sans placeholder:text-[#A89F91]/50 focus:outline-none focus:border-[#ba8426]/50 transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Section: Tattoo Details */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px flex-1 bg-[#ba8426]/15" />
          <h3 className="text-xs font-extrabold text-[#1a1512] uppercase tracking-[0.2em] font-sans whitespace-nowrap">
            Tattoo Details
          </h3>
          <div className="h-px flex-1 bg-[#ba8426]/15" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#A89F91] mb-2 font-sans">
              Style *
            </label>
            <select
              value={style}
              onChange={(e) => onTattooChange({ style: e.target.value })}
              className="w-full px-4 py-3 border border-[#ba8426]/10 bg-white text-[#1a1512] text-sm font-sans focus:outline-none focus:border-[#ba8426]/50 transition-colors appearance-none cursor-pointer"
            >
              <option value="" disabled className="text-[#A89F91]">
                Select style
              </option>
              {STYLE_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#A89F91] mb-2 font-sans">
              Placement *
            </label>
            <select
              value={placement}
              onChange={(e) => onTattooChange({ placement: e.target.value })}
              className="w-full px-4 py-3 border border-[#ba8426]/10 bg-white text-[#1a1512] text-sm font-sans focus:outline-none focus:border-[#ba8426]/50 transition-colors appearance-none cursor-pointer"
            >
              <option value="" disabled className="text-[#A89F91]">
                Select placement
              </option>
              {PLACEMENT_OPTIONS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#A89F91] mb-2 font-sans">
              Tattoo Size / Coverage *
            </label>
            <select
              value={sizeCategory}
              onChange={(e) =>
                onTattooChange({ sizeCategory: e.target.value })
              }
              className="w-full px-4 py-3 border border-[#ba8426]/10 bg-white text-[#1a1512] text-sm font-sans focus:outline-none focus:border-[#ba8426]/50 transition-colors appearance-none cursor-pointer"
            >
              <option value="" disabled className="text-[#A89F91]">
                Select tattoo size or coverage
              </option>
              {depositTiers.map((tier) => (
                <option key={tier.id} value={tier.id}>
                  {tier.name} — {tier.description} — DP {formatDepositRange(tier)}
                </option>
              ))}
            </select>
            <p className="text-[9px] text-[#A89F91]/70 mt-1.5 font-sans">
              Choose the closest category. The studio will verify the final size from your reference and consultation.
            </p>
          </div>

          <div className="md:col-span-2">
            <label className="block text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#A89F91] mb-2 font-sans">
              Design Description
            </label>
            <textarea
              value={details}
              onChange={(e) =>
                onTattooChange({ details: e.target.value })
              }
              placeholder="Describe your desired tattoo design, style, elements, colors, or attach a reference image below..."
              rows={4}
              className="w-full px-4 py-3 border border-[#ba8426]/10 bg-white text-[#1a1512] text-sm font-sans placeholder:text-[#A89F91]/50 focus:outline-none focus:border-[#ba8426]/50 transition-colors resize-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#A89F91] mb-2 font-sans">
              Reference Image (optional)
            </label>
            <div className="border border-dashed border-[#ba8426]/20 bg-[#ba8426]/[0.02] p-6 text-center">
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="hidden"
                id="reference-image-upload"
              />
              <label
                htmlFor="reference-image-upload"
                className="cursor-pointer flex flex-col items-center gap-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-8 h-8 text-[#ba8426]/40"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#A89F91] font-sans">
                  {referenceFile
                    ? referenceFile.name
                    : "Click to upload image"}
                </span>
                <span className="text-[9px] text-[#A89F91]/50 font-sans">
                  JPG, PNG, WebP (Max 10MB)
                </span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
