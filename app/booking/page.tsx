"use client";

import React, { useState } from "react";
import { format } from "date-fns";
import BookingStepper from "@/components/booking/BookingStepper";
import CalendarStep from "@/components/booking/CalendarStep";
import DetailFormStep from "@/components/booking/DetailFormStep";
import PaymentStep from "@/components/booking/PaymentStep";
import { bookSession } from "@/actions/bookSession";
import { uploadFile } from "@/actions/uploadFile";

/**
 * Kompres gambar client-side menjadi max 2 MB.
 * Menggunakan Canvas API untuk resize + quality reduction.
 */
async function compressImage(file: File, maxSizeMB: number = 2): Promise<File> {
  // Jika ukuran sudah di bawah batas, langsung return
  if (file.size <= maxSizeMB * 1024 * 1024) return file;

  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(url);

      const canvas = document.createElement("canvas");
      let { width, height } = img;

      // Resize jika terlalu besar (max 1920px sisi terpanjang)
      const MAX_DIM = 1920;
      if (width > MAX_DIM || height > MAX_DIM) {
        if (width > height) {
          height = Math.round((height * MAX_DIM) / width);
          width = MAX_DIM;
        } else {
          width = Math.round((width * MAX_DIM) / height);
          height = MAX_DIM;
        }
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0, width, height);

      // Mulai dengan quality 0.8, turunkan sampai < maxSizeMB
      const tryCompress = (quality: number) => {
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error("Gagal kompresi gambar"));
              return;
            }

            if (blob.size <= maxSizeMB * 1024 * 1024 || quality <= 0.2) {
              // Buat File baru dari blob
              const compressed = new File([blob], file.name, {
                type: "image/jpeg",
                lastModified: Date.now(),
              });
              resolve(compressed);
            } else {
              // Turunkan quality dan coba lagi
              tryCompress(quality - 0.1);
            }
          },
          "image/jpeg",
          quality
        );
      };

      tryCompress(0.8);
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Gagal membaca gambar"));
    };

    img.src = url;
  });
}

export default function BookingPage() {
  const [step, setStep] = useState(1);

  // Step 1: Calendar
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState("");

  // Step 2: Customer + Tattoo detail
  const [customerInfo, setCustomerInfo] = useState({
    customerName: "",
    customerEmail: "",
    phone: "",
  });

  const [tattooDetail, setTattooDetail] = useState({
    style: "",
    placement: "",
    details: "",
    referenceFile: null as File | null,
  });

  // Step 3: DP Payment
  const [dpProofFile, setDpProofFile] = useState<File | null>(null);

  // Loading + result
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [resultMessage, setResultMessage] = useState("");

  const canProceedStep1 = selectedDate && selectedTime;
  const canProceedStep2 =
    customerInfo.customerName &&
    customerInfo.customerEmail &&
    customerInfo.phone &&
    tattooDetail.style &&
    tattooDetail.placement;
  const canProceedStep3 = !!dpProofFile;

  const handleNext = () => {
    if (step < 4) setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep((prev) => prev - 1);
  };

  const handleSubmit = async () => {
    if (!selectedDate || !selectedTime) return;
    setLoading(true);
    setError("");
    setResultMessage("");

    try {
      // Compress & upload reference image (if any)
      let referenceImageUrl = "";
      if (tattooDetail.referenceFile) {
        const compressedRef = await compressImage(tattooDetail.referenceFile, 2);
        const refBytes = await compressedRef.arrayBuffer();
        referenceImageUrl = await uploadFile(refBytes, compressedRef.name, "ref");
      }

      // Compress & upload DP proof
      const compressedDp = await compressImage(dpProofFile!, 2);
      const dpBytes = await compressedDp.arrayBuffer();
      const dpProofUrl = await uploadFile(dpBytes, compressedDp.name, "dp");

      // Submit booking
      const result = await bookSession({
        customerName: customerInfo.customerName,
        customerEmail: customerInfo.customerEmail,
        phone: customerInfo.phone,
        date: format(selectedDate, "yyyy-MM-dd"),
        slotTime: selectedTime,
        style: tattooDetail.style,
        placement: tattooDetail.placement,
        details: tattooDetail.details,
        referenceImageUrl: referenceImageUrl || undefined,
        dpProofUrl,
      });

      if (result.success) {
        setSuccess(true);
        setStep(4);
        setResultMessage(result.message);

        // Auto-download .ics file untuk customer
        if (result.icsContent) {
          const blob = new Blob([result.icsContent], {
            type: "text/calendar;charset=utf-8",
          });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `tattoo-appointment-${format(selectedDate, "yyyyMMdd")}.ics`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        }
      } else {
        setError(result.error || "Booking failed. Please try again.");
      }
    } catch {
      setError("Server error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-white pt-20 md:pt-24">
      {/* Header */}
      <section className="bg-black text-white text-center py-16 sm:py-20 px-4">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-widest">
          Booking
        </h1>
        <p className="mt-3 text-sm sm:text-base text-gray-300 max-w-xl mx-auto">
          Reserve your tattoo session online. Choose a date, fill in your details, and complete the deposit to confirm.
        </p>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-10 sm:py-16">
        <BookingStepper currentStep={step} />

        {/* Step Content */}
        <div className="bg-white border border-gray-200 p-6 sm:p-8">
          {step === 1 && (
            <CalendarStep
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              onDateSelect={setSelectedDate}
              onTimeSelect={setSelectedTime}
            />
          )}

          {step === 2 && (
            <DetailFormStep
              customerInfo={customerInfo}
              tattooDetail={tattooDetail}
              onCustomerChange={setCustomerInfo}
              onTattooChange={setTattooDetail}
            />
          )}

          {step === 3 && (
            <PaymentStep
              dpProofFile={dpProofFile}
              onDpProofChange={setDpProofFile}
            />
          )}

          {step === 4 && (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-8 h-8 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800">Booking Submitted!</h3>
              <p className="text-gray-600 max-w-md mx-auto">{resultMessage}</p>
              <a
                href="/"
                className="inline-block mt-4 bg-black text-white px-6 py-2 uppercase text-sm tracking-widest hover:bg-[#D4AF37] hover:text-black transition-colors"
              >
                Back to Home
              </a>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-600 text-sm">
              {error}
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        {step < 4 && (
          <div className="flex justify-between mt-6">
            <button
              type="button"
              onClick={handleBack}
              disabled={step === 1}
              className="px-6 py-2 border border-gray-300 text-gray-600 uppercase text-sm tracking-widest hover:bg-gray-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Back
            </button>

            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                disabled={
                  (step === 1 && !canProceedStep1) ||
                  (step === 2 && !canProceedStep2)
                }
                className="px-6 py-2 bg-black text-white uppercase text-sm tracking-widest hover:bg-[#D4AF37] hover:text-black transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!canProceedStep3 || loading}
                className="px-6 py-2 bg-[#D4AF37] text-white uppercase text-sm tracking-widest hover:bg-black transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Processing...
                  </span>
                ) : (
                  "Confirm & Pay"
                )}
              </button>
            )}
          </div>
        )}
      </div>
    </main>
  );
}