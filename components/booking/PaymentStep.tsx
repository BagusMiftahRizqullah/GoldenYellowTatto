"use client";

import React, { useRef, useState, useEffect } from "react";

interface PaymentMethod {
  id: string;
  bank: string;
  accountNumber: string;
  accountName: string;
}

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
  const [depositAmount, setDepositAmount] = useState(100000);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);

  useEffect(() => {
    fetch("/api/admin/booking-settings")
      .then((res) => res.json())
      .then((data) => {
        if (data.booking_deposit_amount) {
          setDepositAmount(Number(data.booking_deposit_amount) || 100000);
        }
        if (data.booking_payment_methods) {
          try {
            const methods = JSON.parse(data.booking_payment_methods);
            if (Array.isArray(methods) && methods.length > 0) {
              setPaymentMethods(methods);
            } else {
              // Fallback default jika tidak ada metode yang diset
              setPaymentMethods(defaultMethods);
            }
          } catch {
            setPaymentMethods(defaultMethods);
          }
        } else {
          setPaymentMethods(defaultMethods);
        }
      })
      .catch(() => {
        setPaymentMethods(defaultMethods);
      });
  }, []);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onDpProofChange(file);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="space-y-4 sm:space-y-6 w-full max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-4">
        <div className="h-px flex-1 bg-[#ba8426]/15" />
        <h3 className="text-[10px] sm:text-xs font-extrabold text-[#1a1512] uppercase tracking-[0.15em] sm:tracking-[0.2em] font-sans whitespace-nowrap">
          Deposit Payment
        </h3>
        <div className="h-px flex-1 bg-[#ba8426]/15" />
      </div>

      {/* Deposit Info */}
      <div className="bg-[#ba8426]/5 border border-[#ba8426]/20 p-4 sm:p-6 space-y-3 sm:space-y-4">
        <div className="flex items-start gap-2 sm:gap-3">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#ba8426] rounded-full flex items-center justify-center text-white flex-shrink-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 sm:w-5 sm:h-5"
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
          <div className="text-xs sm:text-sm text-[#1a1512]/70 space-y-1.5 sm:space-y-2 min-w-0 flex-1">
            <p className="font-bold text-[#1a1512] text-sm sm:text-base">
              Deposit {formatRupiah(depositAmount)}
            </p>
            <p className="leading-relaxed">
              Silakan transfer deposit sebesar{" "}
              <strong>{formatRupiah(depositAmount)}</strong> ke:
            </p>

            {paymentMethods.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                {paymentMethods.map((pm) => (
                  <div
                    key={pm.id}
                    className="bg-white p-2.5 sm:p-3 border border-[#ba8426]/10"
                  >
                    <p className="font-medium text-[#ba8426] text-xs sm:text-sm">{pm.bank}</p>
                    <p className="text-sm sm:text-base font-bold text-[#1a1512] break-all">
                      {pm.accountNumber}
                    </p>
                    <p className="text-[10px] sm:text-xs text-[#1a1512]/50">
                      a.n. {pm.accountName}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white p-2.5 sm:p-3 border border-[#ba8426]/10">
                <p className="font-medium text-xs sm:text-sm">Bank BCA</p>
                <p className="text-base sm:text-lg font-bold text-[#1a1512]">123 456 7890</p>
                <p className="text-[10px] sm:text-xs text-[#1a1512]/50">a.n. Golden Yellow Tattoo</p>
              </div>
            )}

            <p className="text-[9px] sm:text-[10px] text-[#1a1512]/40 italic mt-1 sm:mt-2 leading-relaxed">
              * Deposit akan dikembalikan jika pihak studio yang membatalkan.
            </p>
          </div>
        </div>
      </div>

      {/* Upload Bukti Transfer */}
      <div>
        <label className="block text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.12em] sm:tracking-[0.15em] text-[#A89F91] mb-1.5 sm:mb-2 font-sans">
          Upload Bukti Transfer Deposit *
        </label>
        <div
          onClick={() => fileRef.current?.click()}
          className={`relative border-2 border-dashed p-4 sm:p-6 text-center cursor-pointer transition-colors ${
            preview
              ? "border-[#ba8426] bg-[#ba8426]/[0.02]"
              : "border-[#ba8426]/20 bg-[#ba8426]/[0.02] hover:border-[#ba8426]/50"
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
                className="max-h-32 sm:max-h-40 mx-auto object-contain rounded w-full"
              />
              <p className="text-[10px] text-[#A89F91] font-sans">
                Klik untuk mengganti gambar
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1.5 sm:gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 sm:w-8 sm:h-8 text-[#ba8426]/40"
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
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.15em] text-[#A89F91] font-sans">
                Upload bukti transfer
              </span>
              <span className="text-[9px] sm:text-[10px] text-[#A89F91]/50 font-sans">
                JPG, PNG, WebP (Max 10MB)
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const defaultMethods: PaymentMethod[] = [
  {
    id: "default-1",
    bank: "Bank BCA",
    accountNumber: "123 456 7890",
    accountName: "Golden Yellow Tattoo",
  },
  {
    id: "default-2",
    bank: "Wise (IDR)",
    accountNumber: "goldenyellowtattoo@gmail.com",
    accountName: "Golden Yellow Tattoo",
  },
];