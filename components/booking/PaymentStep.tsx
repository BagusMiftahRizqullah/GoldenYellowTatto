"use client";

import React, { useRef, useState } from "react";

interface PaymentStepProps {
  dpProofFile: File | null;
  onDpProofChange: (file: File | null) => void;
}

export default function PaymentStep({
  dpProofFile,
  onDpProofChange,
}: PaymentStepProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string>("");

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onDpProofChange(file);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-bold text-gray-800 uppercase tracking-wide">
        Deposit Payment
      </h3>

      {/* Deposit Info */}
      <div className="bg-yellow-50 border border-[#D4AF37] p-6 space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-[#D4AF37] rounded-full flex items-center justify-center text-white flex-shrink-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div className="text-sm text-gray-700 space-y-2">
            <p className="font-bold">Deposit Rp 100.000</p>
            <p>
              Please transfer a deposit of <strong>Rp 100.000</strong> to:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="bg-white p-3 border border-gray-200">
                <p className="font-medium">Bank BCA</p>
                <p className="text-lg font-bold text-gray-800">123 456 7890</p>
                <p className="text-xs text-gray-500">a.n. Golden Yellow Tattoo</p>
              </div>
              <div className="bg-white p-3 border border-gray-200">
                <p className="font-medium">Wise (IDR)</p>
                <p className="text-base font-bold text-gray-800 break-all">goldenyellowtattoo@gmail.com</p>
                <p className="text-xs text-gray-500">a.n. Golden Yellow Tattoo</p>
              </div>
            </div>
            <p className="text-xs text-gray-500 italic mt-2">
              * Deposit will be refunded if the studio cancels.
            </p>
          </div>
        </div>
      </div>

      {/* Upload Bukti Transfer */}
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">
          Upload Deposit Transfer Proof *
        </label>
        <div
          onClick={() => fileRef.current?.click()}
          className={`relative border-2 border-dashed p-6 text-center cursor-pointer hover:border-[#D4AF37] transition-colors ${
            preview ? "border-[#D4AF37]" : "border-gray-300"
          }`}
        >
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="hidden"
          />
          {preview ? (
            <div className="space-y-2">
              <img
                src={preview}
                alt="Transfer Proof"
                className="max-h-40 mx-auto object-contain"
              />
              <p className="text-xs text-gray-500">Click to change image</p>
            </div>
          ) : (
            <div className="text-gray-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-10 h-10 mx-auto mb-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <p className="text-sm">Upload transfer proof</p>
              <p className="text-[10px] text-gray-300 mt-1">JPG, PNG (max 5MB)</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}