"use client";

import React, { useEffect } from "react";
import { format } from "date-fns";
import BookingStepper from "@/components/booking/BookingStepper";
import CalendarStep from "@/components/booking/CalendarStep";
import DetailFormStep from "@/components/booking/DetailFormStep";
import PaymentStep from "@/components/booking/PaymentStep";
import { useBookingStore } from "@/stores/bookingStore";

export default function BookingPage() {
  const {
    step,
    selectedDate,
    selectedTime,
    customerInfo,
    tattooDetail,
    dpProofFile,
    loading,
    success,
    error,
    resultMessage,
    canProceedStep1,
    canProceedStep2,
    canProceedStep3,
    nextStep,
    prevStep,
    setSelectedDate,
    setSelectedTime,
    setCustomerInfo,
    setTattooDetail,
    setDpProofFile,
    submitBooking,
    reset,
  } = useBookingStore();

  // Reset store on unmount (fresh state setiap kali masuk halaman)
  useEffect(() => {
    return () => reset();
  }, [reset]);

  const handleSubmit = () => submitBooking();

  return (
    <main className="min-h-screen bg-[#f4efed] pt-20 md:pt-24">
      {/* Header */}
      <section className="bg-[#0f0b0a] text-[#F5EFE6] text-center py-16 sm:py-20 px-4">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight">
          BOOK <span className="italic font-normal">a session</span>
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#F5EFE6]/60 max-w-xl mx-auto font-sans">
          Reserve your tattoo session online. Choose a date, fill in your details, and complete the deposit to confirm.
        </p>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-10 sm:py-16">
        <BookingStepper currentStep={step} />

        {/* Step Content */}
        <div className="bg-white border border-[#C4BCB3]/30 p-6 sm:p-8">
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
              onClick={prevStep}
              disabled={step === 1}
              className="px-6 py-2 border border-gray-300 text-gray-600 uppercase text-sm tracking-widest hover:bg-gray-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Back
            </button>

            {step < 3 ? (
              <button
                type="button"
                onClick={nextStep}
                disabled={
                  (step === 1 && !canProceedStep1()) ||
                  (step === 2 && !canProceedStep2())
                }
                className="px-6 py-2 bg-black text-white uppercase text-sm tracking-widest hover:bg-[#D4AF37] hover:text-black transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!canProceedStep3() || loading}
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