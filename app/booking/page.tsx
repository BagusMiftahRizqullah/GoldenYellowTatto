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
    updateCustomerInfo,
    updateTattooDetail,
    setDpProofFile,
    submitBooking,
    reset,
  } = useBookingStore();

  // Reset store on unmount (fresh state setiap kali masuk page)
  useEffect(() => {
    return () => reset();
  }, [reset]);

  const handleSubmit = () => submitBooking();

  return (
    <main className="min-h-screen bg-[#f4efed]">
      {/* Hero Header — full dark section */}
      <section className="relative bg-[#0f0b0a] text-center py-20 md:py-28 px-4 overflow-hidden">
        {/* Decorative corner accents */}
        <div className="absolute top-0 left-0 w-32 h-32 border-l border-t border-[#ba8426]/15 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-32 h-32 border-r border-b border-[#ba8426]/15 pointer-events-none" />

        {/* Gold glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#ba8426]/[0.03] rounded-full blur-3xl pointer-events-none" />

        {/* Gold accent lines — left */}
        <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-2 pointer-events-none">
          <div className="w-[1px] h-12 bg-[#ba8426]/20" />
          <div className="w-[1px] h-20 bg-[#ba8426]/35" />
          <div className="w-[1px] h-12 bg-[#ba8426]/20" />
        </div>

        {/* Gold accent lines — right */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-2 pointer-events-none">
          <div className="w-[1px] h-12 bg-[#ba8426]/20 ml-auto" />
          <div className="w-[1px] h-20 bg-[#ba8426]/35 ml-auto" />
          <div className="w-[1px] h-12 bg-[#ba8426]/20 ml-auto" />
        </div>

        <div className="relative z-10">
          <p className="font-sans text-[10px] md:text-xs font-bold tracking-[0.35em] uppercase text-[#ba8426] mb-4">
            Reserve Your Spot
          </p>
          <h1 className="text-[2.5rem] sm:text-[3.5rem] lg:text-[4.5rem] font-serif font-bold text-[#F5EFE6] leading-[1.08] tracking-tight">
            Book Your{" "}
            <span className="italic font-normal text-[#ba8426]">
              Tattoo Session
            </span>
          </h1>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-[1px] w-10 bg-[#ba8426]/25" />
            <span className="text-[#ba8426]/50 text-xs">✦</span>
            <div className="h-[1px] w-10 bg-[#ba8426]/25" />
          </div>
          <p className="mt-6 text-sm md:text-base text-[#A89F91] max-w-xl mx-auto font-sans leading-relaxed">
            Choose a date, fill in your details, and complete the deposit to
            confirm your tattoo session.
          </p>
        </div>

        {/* Gradient transition to ivory */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-[#f4efed] pointer-events-none" />
      </section>

      <div className="max-w-4xl mx-auto px-4 py-10 sm:py-16">
        <BookingStepper currentStep={step} />

        {/* Step Content */}
        <div className="bg-white border border-[#ba8426]/10 shadow-[0_2px_20px_rgba(0,0,0,0.04)] p-6 sm:p-8">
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
              customerName={customerInfo.customerName}
              customerEmail={customerInfo.customerEmail}
              phone={customerInfo.phone}
              style={tattooDetail.style}
              placement={tattooDetail.placement}
              sizeCategory={tattooDetail.sizeCategory}
              details={tattooDetail.details}
              referenceFile={tattooDetail.referenceFile}
              onCustomerChange={updateCustomerInfo}
              onTattooChange={updateTattooDetail}
            />
          )}

          {step === 3 && (
            <PaymentStep
              sizeCategory={tattooDetail.sizeCategory}
              dpProofFile={dpProofFile}
              onDpProofChange={setDpProofFile}
            />
          )}

          {step === 4 && (
            <div className="text-center py-10 space-y-6">
              <div className="w-20 h-20 bg-[#ba8426]/10 rounded-full flex items-center justify-center mx-auto">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-10 h-10 text-[#ba8426]"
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
              <h3 className="text-2xl font-serif font-bold text-[#1a1512]">
                Booking Submitted!
              </h3>
              <p className="text-[#A89F91] max-w-md mx-auto font-sans leading-relaxed">
                {resultMessage}
              </p>
              <div className="flex items-center justify-center gap-3 pt-2">
                <span className="block w-6 h-px bg-[#ba8426]/30" />
                <span className="block w-1.5 h-1.5 rotate-45 bg-[#ba8426]/40" />
                <span className="block w-6 h-px bg-[#ba8426]/30" />
              </div>
              <a
                href="/"
                className="inline-flex items-center gap-3 mt-4 bg-[#ba8426] hover:bg-[#D4AF37] text-white text-[11px] md:text-[12px] font-extrabold uppercase tracking-[0.2em] py-4 px-10 transition-colors font-sans"
              >
                Back to Home
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-600 text-sm font-sans">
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
              className="px-6 py-3 border border-[#ba8426]/20 text-[#A89F91] uppercase text-[11px] tracking-[0.2em] font-extrabold font-sans hover:border-[#ba8426]/50 hover:text-[#1a1512] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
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
                className="px-6 py-3 bg-[#ba8426] hover:bg-[#D4AF37] text-white uppercase text-[11px] tracking-[0.2em] font-extrabold font-sans transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!canProceedStep3() || loading}
                className="px-6 py-3 bg-[#ba8426] hover:bg-[#D4AF37] text-white uppercase text-[11px] tracking-[0.2em] font-extrabold font-sans transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg
                      className="animate-spin w-4 h-4"
                      viewBox="0 0 24 24"
                    >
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
