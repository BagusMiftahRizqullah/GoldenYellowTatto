"use client";

import React, { useRef, useState } from "react";

const STYLES = [
  "Fine Line",
  "Black & Grey Realism",
  "Traditional / Japanese",
  "Color",
  "Watercolor",
  "Tribal",
  "Minimalist",
];

const PLACEMENTS = [
  "Arm",
  "Forearm",
  "Wrist",
  "Shoulder",
  "Back",
  "Chest",
  "Leg",
  "Thigh",
  "Calf",
  "Neck",
  "Other",
];

interface CustomerInfo {
  customerName: string;
  customerEmail: string;
  phone: string;
}

interface TattooDetail {
  style: string;
  placement: string;
  details: string;
  referenceFile: File | null;
}

interface DetailFormStepProps {
  customerInfo: CustomerInfo;
  tattooDetail: TattooDetail;
  onCustomerChange: (info: CustomerInfo) => void;
  onTattooChange: (detail: TattooDetail) => void;
}

export default function DetailFormStep({
  customerInfo,
  tattooDetail,
  onCustomerChange,
  onTattooChange,
}: DetailFormStepProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string>("");

  const handleCustomer = (field: keyof CustomerInfo, value: string) => {
    onCustomerChange({ ...customerInfo, [field]: value });
  };

  const handleTattoo = (field: keyof TattooDetail, value: string | File | null) => {
    onTattooChange({ ...tattooDetail, [field]: value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleTattoo("referenceFile", file);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-8">
      {/* Step 2a: Personal Details */}
      <div>
        <h3 className="text-lg font-bold text-gray-800 uppercase tracking-wide mb-4">
          Personal Details
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">
              Full Name *
            </label>
            <input
              type="text"
              value={customerInfo.customerName}
              onChange={(e) => handleCustomer("customerName", e.target.value)}
              placeholder="Your Name"
              required
              className="w-full border border-gray-200 p-3 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">
              Email *
            </label>
            <input
              type="email"
              value={customerInfo.customerEmail}
              onChange={(e) => handleCustomer("customerEmail", e.target.value)}
              placeholder="email@example.com"
              required
              className="w-full border border-gray-200 p-3 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
            />
          </div>
        </div>

        <div className="mt-4">
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">
              WhatsApp No. *
            </label>
          <input
            type="tel"
            value={customerInfo.phone}
            onChange={(e) => handleCustomer("phone", e.target.value)}
            placeholder="6281234567890"
            required
            className="w-full border border-gray-200 p-3 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
          />
        </div>
      </div>

      {/* Step 2b: Tattoo Details */}
      <div>
        <h3 className="text-lg font-bold text-gray-800 uppercase tracking-wide mb-4">
          Tattoo Details
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">
              Style *
            </label>
            <select
              value={tattooDetail.style}
              onChange={(e) => handleTattoo("style", e.target.value)}
              required
              className="w-full border border-gray-200 p-3 text-sm text-gray-700 focus:outline-none focus:border-[#D4AF37] transition-colors bg-white"
            >
              <option value="" disabled>
                Select Style
              </option>
              {STYLES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">
              Placement *
            </label>
            <select
              value={tattooDetail.placement}
              onChange={(e) => handleTattoo("placement", e.target.value)}
              required
              className="w-full border border-gray-200 p-3 text-sm text-gray-700 focus:outline-none focus:border-[#D4AF37] transition-colors bg-white"
            >
              <option value="" disabled>
                Select Placement
              </option>
              {PLACEMENTS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4">
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">
              Description / Notes
            </label>
            <textarea
              value={tattooDetail.details}
              onChange={(e) => handleTattoo("details", e.target.value)}
              placeholder="Describe the tattoo design you want..."
            rows={3}
            className="w-full border border-gray-200 p-3 text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
          />
        </div>

        <div className="mt-4">
            <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">
              Upload Reference Image
            </label>
          <div
            onClick={() => fileRef.current?.click()}
            className="relative border-2 border-dashed border-gray-300 p-4 text-center cursor-pointer hover:border-[#D4AF37] transition-colors"
          >
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            {preview ? (
              <div className="space-y-2">
                <img
                  src={preview}
                  alt="Preview"
                  className="max-h-32 mx-auto object-contain"
                />
                <p className="text-xs text-gray-500">Click to change image</p>
              </div>
            ) : (
              <div className="text-gray-400">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-8 h-8 mx-auto mb-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                <p className="text-xs">Click to upload reference image</p>
                <p className="text-[10px] text-gray-300">JPG, PNG, WebP (max 5MB)</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}