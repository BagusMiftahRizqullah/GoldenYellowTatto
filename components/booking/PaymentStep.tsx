"use client";

import React, { useRef, useState, useMemo } from "react";
import { usePublicBookingSettings } from "@/hooks/usePublicQueries";
import {
  DEFAULT_DEPOSIT_TIERS,
  findDepositTier,
  formatDepositRange,
  formatRupiah,
  parseDepositTiers,
} from "@/lib/booking-deposit";

interface PaymentMethod {
  id: string;
  bank: string;
  accountNumber: string;
  accountName: string;
}

interface PaymentStepProps {
  sizeCategory: string;
  dpProofFile: File | null;
  onDpProofChange: (file: File | null) => void;
}

export default function PaymentStep({
  sizeCategory,
  dpProofFile,
  onDpProofChange,
}: PaymentStepProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string>("");
  const { data: bookingSettings } = usePublicBookingSettings();

  const depositTier = useMemo(() => {
    const tiers = parseDepositTiers(bookingSettings?.booking_deposit_tiers);
    return findDepositTier(tiers, sizeCategory) ?? tiers[0] ?? DEFAULT_DEPOSIT_TIERS[0];
  }, [bookingSettings, sizeCategory]);

  const paymentMethods = useMemo<PaymentMethod[]>(() => {
    const raw = (bookingSettings as Record<string, unknown> | null)?.booking_payment_methods;
    if (!raw) return [];
    try {
      const methods = JSON.parse(raw as string);
      if (Array.isArray(methods) && methods.length > 0) return methods;
    } catch {
      // fallback ke array kosong
    }
    return [];
  }, [bookingSettings]);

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
    <div className="space-y-4 sm:space-y-6 md:space-y-8 w-full max-w-2xl mx-auto px-3 sm:px-5 md:px-0">
      {/* Header */}
      <div className="flex items-center gap-2 sm:gap-3 md:gap-4 mb-2 sm:mb-4 md:mb-6">
        <div className="h-px flex-1 bg-[#ba8426]/15" />
        <h3 className="text-[10px] sm:text-xs md:text-sm lg:text-base font-extrabold text-[#1a1512] uppercase tracking-[0.15em] sm:tracking-[0.2em] md:tracking-[0.25em] font-sans whitespace-nowrap">
          Deposit Payment
        </h3>
        <div className="h-px flex-1 bg-[#ba8426]/15" />
      </div>

      {/* Deposit Info */}
      <div className="bg-[#ba8426]/5 border border-[#ba8426]/20 p-3 sm:p-5 md:p-6 lg:p-8 space-y-3 sm:space-y-4 md:space-y-5">
        <div className="flex items-start gap-2 sm:gap-3 md:gap-4">
          <div className="w-7 h-7 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-[#ba8426] rounded-full flex items-center justify-center text-white flex-shrink-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-3.5 h-3.5 sm:w-5 sm:h-5 md:w-6 md:h-6"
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
          <div className="text-[11px] sm:text-sm md:text-base text-[#1a1512]/70 space-y-1.5 sm:space-y-2 md:space-y-3 min-w-0 flex-1">
            <p className="font-bold text-[#1a1512] text-sm sm:text-base md:text-lg lg:text-xl">
              Deposit {formatDepositRange(depositTier)}
            </p>
            <p className="text-[10px] sm:text-xs font-semibold text-[#ba8426]">
              {depositTier.name} — {depositTier.description}
            </p>
            <p className="leading-relaxed">
              Silakan transfer deposit minimum sebesar{" "}
              <strong>{formatRupiah(depositTier.amount)}</strong> ke:
            </p>
            {depositTier.maxAmount && depositTier.maxAmount > depositTier.amount && (
              <p className="text-[10px] sm:text-xs text-[#1a1512]/55 leading-relaxed">
                Kategori ini memiliki rentang DP {formatDepositRange(depositTier)}.
                Nominal awal yang dibayarkan adalah nilai minimum; studio akan
                mengonfirmasi penyesuaian berdasarkan desain dan coverage final.
              </p>
            )}

            {paymentMethods.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 md:gap-4">
                {paymentMethods.map((pm) => (
                  <div
                    key={pm.id}
                    className="bg-white p-2 sm:p-3 md:p-4 border border-[#ba8426]/10 rounded-sm hover:border-[#ba8426]/30 transition-colors"
                  >
                    <p className="font-semibold text-[#ba8426] text-[11px] sm:text-sm md:text-base">
                      {pm.bank}
                    </p>
                    <p className="text-sm sm:text-base md:text-lg font-bold text-[#1a1512] break-all mt-0.5">
                      {pm.accountNumber}
                    </p>
                    <p className="text-[10px] sm:text-xs md:text-sm text-[#1a1512]/50 mt-0.5">
                      a.n. {pm.accountName}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white p-3 md:p-4 border border-[#ba8426]/10 rounded-sm">
                <p className="text-[11px] sm:text-sm text-[#1a1512]/50 italic">
                  Belum ada metode pembayaran yang tersedia. Silakan hubungi studio untuk informasi lebih lanjut.
                </p>
              </div>
            )}

            <p className="text-[8px] sm:text-[10px] md:text-xs text-[#1a1512]/40 italic mt-1 sm:mt-2 md:mt-3 leading-relaxed">
              * Deposit akan dikembalikan jika pihak studio yang membatalkan.
            </p>
          </div>
        </div>
      </div>

      {/* Upload Bukti Transfer */}
      <div>
        <label className="block text-[10px] sm:text-[11px] md:text-xs font-extrabold uppercase tracking-[0.12em] sm:tracking-[0.15em] md:tracking-[0.18em] text-[#A89F91] mb-1.5 sm:mb-2 md:mb-3 font-sans">
          Upload Bukti Transfer Deposit *
        </label>
        <div
          onClick={() => fileRef.current?.click()}
          className={`relative border-2 border-dashed rounded-sm p-4 sm:p-6 md:p-8 lg:p-10 text-center cursor-pointer transition-all duration-200 ${
            preview
              ? "border-[#ba8426] bg-[#ba8426]/[0.03]"
              : "border-[#ba8426]/20 bg-[#ba8426]/[0.02] hover:border-[#ba8426]/50 hover:bg-[#ba8426]/[0.04]"
          }`}
        >
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFile}
            className="hidden"
          />
          {preview ? (
            <div className="space-y-2 md:space-y-3">
              <img
                src={preview}
                alt="Transfer Proof"
                width={800}
                height={600}
                className="max-h-36 sm:max-h-44 md:max-h-52 lg:max-h-64 mx-auto object-contain rounded w-full"
                decoding="async"
              />
              <p className="text-[10px] sm:text-xs md:text-sm text-[#A89F91] font-sans">
                Klik untuk mengganti gambar
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1.5 sm:gap-2 md:gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 sm:w-8 sm:h-8 md:w-10 md:h-10 text-[#ba8426]/40"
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
              <span className="text-[10px] sm:text-[11px] md:text-sm font-bold uppercase tracking-[0.12em] sm:tracking-[0.15em] md:tracking-[0.18em] text-[#A89F91] font-sans">
                Upload bukti transfer
              </span>
              <span className="text-[9px] sm:text-[10px] md:text-xs text-[#A89F91]/50 font-sans">
                JPG, PNG, WebP (Max 10MB)
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
