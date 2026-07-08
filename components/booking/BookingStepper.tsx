"use client";

import React from "react";

const STEPS = ["Select Date & Time", "Your Details", "Design & Deposit", "Done"];

interface BookingStepperProps {
  currentStep: number;
  onStepClick?: (step: number) => void;
}

export default function BookingStepper({ currentStep, onStepClick }: BookingStepperProps) {
  return (
    <div className="flex items-center justify-center gap-0.5 sm:gap-3 mb-10 flex-wrap px-1 sm:px-2">
      {STEPS.map((label, index) => {
        const stepNum = index + 1;
        const isActive = stepNum === currentStep;
        const isDone = stepNum < currentStep;

        return (
          <React.Fragment key={label}>
            {/* Connector line (kecuali item pertama) */}
            {index > 0 && (
              <div
                className={`h-[1px] w-3 sm:w-12 transition-colors ${
                  isDone ? "bg-[#D4AF37]" : "bg-gray-300"
                }`}
              />
            )}

            {/* Step circle + label */}
            <button
              type="button"
              disabled={!onStepClick || stepNum > currentStep}
              onClick={() => onStepClick?.(stepNum)}
              className="flex flex-col items-center gap-0.5 sm:gap-1 group cursor-pointer disabled:cursor-default"
            >
              <div
                className={`
                  w-7 h-7 sm:w-10 sm:h-10 rounded-full flex items-center justify-center
                  text-[10px] sm:text-sm font-bold transition-all duration-300
                  ${
                    isDone
                      ? "bg-[#D4AF37] text-white border-[#D4AF37]"
                      : isActive
                      ? "bg-[#D4AF37] text-white border-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.4)]"
                      : "bg-white text-gray-400 border-2 border-gray-300"
                  }
                `}
              >
                {isDone ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 sm:w-4 sm:h-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                ) : (
                  stepNum
                )}
              </div>
              <span
                className={`text-[8px] sm:text-xs font-medium transition-colors text-center leading-tight ${
                  isActive ? "text-[#D4AF37]" : isDone ? "text-gray-500" : "text-gray-400"
                }`}
              >
                {label}
              </span>
            </button>
          </React.Fragment>
        );
      })}
    </div>
  );
}