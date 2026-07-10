"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const STEPS = [
  "Select Date & Time",
  "Your Details",
  "Design & Deposit",
  "Done",
];

interface BookingStepperProps {
  currentStep: number;
  onStepClick?: (step: number) => void;
}

function StepConnector({
  filled,
  index,
}: {
  filled: boolean;
  index: number;
}) {
  return (
    <div className="relative w-6 sm:w-16 h-[2px] overflow-hidden">
      {/* Base line — always visible */}
      <div className="absolute inset-0 bg-[#ba8426]/15" />
      {/* Filled portion — animates in */}
      <motion.div
        key={`connector-fill-${index}`}
        className="absolute inset-y-0 left-0 bg-[#ba8426]"
        initial={{ width: filled ? "100%" : "0%" }}
        animate={{ width: filled ? "100%" : "0%" }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      />
    </div>
  );
}

export default function BookingStepper({
  currentStep,
  onStepClick,
}: BookingStepperProps) {
  return (
    <div className="flex items-start justify-center gap-0 sm:gap-1 mb-10 px-1 sm:px-2">
      {STEPS.map((label, index) => {
        const stepNum = index + 1;
        const isActive = stepNum === currentStep;
        const isDone = stepNum < currentStep;

        return (
          <React.Fragment key={label}>
            {/* Connector line — always visible */}
            {index > 0 && (
              <div className="flex items-center pt-[14px] sm:pt-[20px]">
                <StepConnector filled={isDone} index={index} />
              </div>
            )}

            {/* Step circle + label */}
            <button
              type="button"
              disabled={!onStepClick || stepNum > currentStep}
              onClick={() => onStepClick?.(stepNum)}
              className="flex flex-col items-center gap-1 sm:gap-2 group cursor-pointer disabled:cursor-default relative"
            >
              {/* Circle */}
              <div className="relative w-7 h-7 sm:w-10 sm:h-10">
                {/* Active pulse ring */}
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-[#ba8426]/30"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1.15 }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      repeatType: "reverse",
                      ease: "easeInOut",
                    }}
                  />
                )}

                {/* The circle itself */}
                <div
                  className={`
                    relative w-full h-full rounded-full flex items-center justify-center
                    text-[10px] sm:text-sm font-bold font-sans transition-colors duration-500
                    z-10
                    ${
                      isDone
                        ? "bg-[#ba8426] text-white"
                        : isActive
                        ? "bg-[#ba8426] text-white shadow-[0_0_14px_rgba(186,132,38,0.45)]"
                        : "bg-white text-[#A89F91] border-2 border-[#ba8426]/15"
                    }
                  `}
                >
                  <AnimatePresence mode="wait">
                    {isDone ? (
                      <motion.svg
                        key={`check-${stepNum}`}
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-3 h-3 sm:w-4 sm:h-4"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        initial={{ scale: 0, rotate: -90 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0, rotate: 90 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </motion.svg>
                    ) : (
                      <motion.span
                        key={`num-${stepNum}`}
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.6 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      >
                        {stepNum}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Label */}
              <span
                className={`text-[8px] sm:text-[10px] font-extrabold uppercase tracking-[0.15em] transition-colors duration-500 text-center leading-tight font-sans ${
                  isActive
                    ? "text-[#ba8426]"
                    : isDone
                    ? "text-[#A89F91]"
                    : "text-[#A89F91]/50"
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
