"use client";

import React, { useState, useCallback } from "react";
import { DayPicker } from "react-day-picker";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import "react-day-picker/dist/style.css";

interface SlotInfo {
  time: string;
  booked: number;
  max: number;
  available: boolean;
}

interface CalendarStepProps {
  selectedDate: Date | undefined;
  selectedTime: string;
  onDateSelect: (date: Date) => void;
  onTimeSelect: (time: string) => void;
}

export default function CalendarStep({
  selectedDate,
  selectedTime,
  onDateSelect,
  onTimeSelect,
}: CalendarStepProps) {
  const [slots, setSlots] = useState<SlotInfo[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [slotError, setSlotError] = useState("");

  const fetchSlots = useCallback(async (date: Date) => {
    setLoadingSlots(true);
    setSlotError("");
    setSlots([]);
    onTimeSelect(""); // Reset selected time

    try {
      const dateStr = format(date, "yyyy-MM-dd");
      const res = await fetch(`/api/calendar/slots?date=${dateStr}`);
      const data = await res.json();

      if (data.success) {
        setSlots(data.slots);
      } else {
        setSlotError(data.error || "Failed to load slots");
      }
    } catch {
      setSlotError("Failed to connect to server");
    } finally {
      setLoadingSlots(false);
    }
  }, [onTimeSelect]);

  const handleDateSelect = (date: Date | undefined) => {
    if (!date) return;
    onDateSelect(date);
    fetchSlots(date);
  };

  // Disable Sundays & past dates
  const disabledDays = [
    { dayOfWeek: [0] }, // Sunday
    { before: new Date() },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="h-px flex-1 bg-[#ba8426]/15" />
        <h3 className="text-xs font-extrabold text-[#1a1512] uppercase tracking-[0.2em] font-sans whitespace-nowrap">
          Select Date & Time
        </h3>
        <div className="h-px flex-1 bg-[#ba8426]/15" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Kalender */}
        <div className="flex justify-center md:justify-start">
          <div className="border border-[#ba8426]/10 p-4 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
            <DayPicker
              mode="single"
              selected={selectedDate}
              onSelect={handleDateSelect}
              disabled={disabledDays}
              locale={id}
              modifiersClassNames={{
                selected: "bg-[#ba8426] text-white rounded-full",
                today: "text-[#ba8426] font-bold",
              }}
              styles={{
                day: { margin: 0, width: 36, height: 36 },
              }}
            />
          </div>
        </div>

        {/* Slot Jam */}
        <div>
          <h4 className="text-[10px] font-extrabold text-[#A89F91] mb-3 uppercase tracking-[0.2em] font-sans">
            Available Time Slots
          </h4>

          {!selectedDate && (
            <p className="text-[#A89F91]/60 text-xs italic font-sans">
              Please select a date first
            </p>
          )}

          {loadingSlots && (
            <div className="space-y-2">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-full border border-[#ba8426]/10 p-3 animate-pulse bg-[#ba8426]/5 h-12"
                />
              ))}
            </div>
          )}

          {slotError && (
            <p className="text-red-500/80 text-xs font-sans">{slotError}</p>
          )}

          {!loadingSlots && slots.length > 0 && (
            <div className="space-y-2">
              {slots.map((slot) => {
                const isFull = !slot.available;
                const isSelected = selectedTime === slot.time;

                return (
                  <button
                    key={slot.time}
                    type="button"
                    disabled={isFull}
                    onClick={() => onTimeSelect(slot.time)}
                    className={`
                      w-full p-3 border text-left flex justify-between items-center
                      transition-all duration-200 font-sans
                      ${
                        isFull
                          ? "border-red-100 bg-red-50/50 text-red-300 cursor-not-allowed"
                          : isSelected
                          ? "border-[#ba8426] bg-[#ba8426] text-white"
                          : "border-[#ba8426]/10 bg-white text-[#1a1512] hover:border-[#ba8426]/40 hover:bg-[#ba8426]/[0.04]"
                      }
                    `}
                  >
                    <span className="font-bold text-sm">{slot.time}</span>
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-[0.1em] ${
                        isFull
                          ? "text-red-300"
                          : isSelected
                          ? "text-white/80"
                          : "text-[#A89F91]"
                      }`}
                    >
                      {isFull
                        ? "Full"
                        : `${slot.booked}/${slot.max} available`}
                    </span>
                  </button>
                );
              })}

              {/* Divider */}
              <div className="flex items-center gap-2 py-1">
                <div className="h-px flex-1 bg-[#ba8426]/10" />
                <span className="text-[9px] text-[#A89F91] uppercase tracking-[0.1em] font-semibold">or</span>
                <div className="h-px flex-1 bg-[#ba8426]/10" />
              </div>

              {/* Custom Time Input */}
              <div>
                <label className="block text-[9px] font-extrabold text-[#A89F91] mb-1.5 uppercase tracking-[0.15em]">
                  Custom Time
                </label>
                <input
                  type="time"
                  value={selectedTime && !slots.some((s) => s.time === selectedTime) ? selectedTime : ""}
                  onChange={(e) => {
                    if (e.target.value) {
                      onTimeSelect(e.target.value);
                    }
                  }}
                  className="w-full px-3 py-3 border border-[#ba8426]/10 bg-white text-[#1a1512] text-sm font-sans focus:outline-none focus:border-[#ba8426]/50 transition-colors"
                />
                <p className="text-[8px] text-[#A89F91]/60 mt-1">
                  Enter your own time if not available above
                </p>
              </div>
            </div>
          )}

          {!loadingSlots && slots.length === 0 && selectedDate && (
            <div className="space-y-3">
              <p className="text-[#A89F91]/60 text-xs italic font-sans">
                No slots available for this date
              </p>

              {/* Divider */}
              <div className="flex items-center gap-2 py-1">
                <div className="h-px flex-1 bg-[#ba8426]/10" />
                <span className="text-[9px] text-[#A89F91] uppercase tracking-[0.1em] font-semibold">or</span>
                <div className="h-px flex-1 bg-[#ba8426]/10" />
              </div>

              {/* Custom Time Input — fallback when no slots */}
              <div>
                <label className="block text-[9px] font-extrabold text-[#A89F91] mb-1.5 uppercase tracking-[0.15em]">
                  Custom Time
                </label>
                <input
                  type="time"
                  value={selectedTime}
                  onChange={(e) => {
                    if (e.target.value) {
                      onTimeSelect(e.target.value);
                    }
                  }}
                  className="w-full px-3 py-3 border border-[#ba8426]/10 bg-white text-[#1a1512] text-sm font-sans focus:outline-none focus:border-[#ba8426]/50 transition-colors"
                />
                <p className="text-[8px] text-[#A89F91]/60 mt-1">
                  Enter your own time (HH:MM format)
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}