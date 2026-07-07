"use client";

import React, { useState, useCallback } from "react";
import { DayPicker } from "react-day-picker";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import "react-day-picker/dist/style.css";

const SLOT_TIMES = [
  "09:00", "10:00", "11:00", "12:00",
  "13:00", "14:00", "15:00", "16:00",
  "17:00", "18:00", "19:00", "20:00",
];

const MAX_BOOKINGS_PER_SLOT = 2;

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
      <h3 className="text-lg font-bold text-gray-800 uppercase tracking-wide">
        Select Date & Time
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Kalender */}
        <div className="flex justify-center md:justify-start">
          <div className="border border-gray-200 p-4 rounded-none bg-white">
            <DayPicker
              mode="single"
              selected={selectedDate}
              onSelect={handleDateSelect}
              disabled={disabledDays}
              locale={id}
              modifiersClassNames={{
                selected: "bg-[#D4AF37] text-white rounded-full",
                today: "text-[#D4AF37] font-bold",
              }}
              styles={{
                day: { margin: 0, width: 36, height: 36 },
              }}
            />
          </div>
        </div>

        {/* Slot Jam */}
        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
            Available Time Slots
          </h4>

          {!selectedDate && (
            <p className="text-gray-400 text-sm italic">
              Please select a date first
            </p>
          )}

          {loadingSlots && (
            <div className="space-y-2">
              {SLOT_TIMES.map((t) => (
                <div
                  key={t}
                  className="w-full border border-gray-200 p-3 animate-pulse bg-gray-100 h-12"
                />
              ))}
            </div>
          )}

          {slotError && (
            <p className="text-red-500 text-sm">{slotError}</p>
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
                      transition-all duration-200
                      ${
                        isFull
                          ? "border-red-200 bg-red-50 text-red-400 cursor-not-allowed"
                          : isSelected
                          ? "border-[#D4AF37] bg-[#D4AF37] text-white"
                          : "border-gray-200 bg-white text-gray-700 hover:border-[#D4AF37] hover:bg-yellow-50"
                      }
                    `}
                  >
                    <span className="font-medium">{slot.time}</span>
                    <span
                      className={`text-xs ${
                        isFull
                          ? "text-red-400"
                          : isSelected
                          ? "text-white"
                          : "text-gray-500"
                      }`}
                    >
                      {isFull
                        ? `FULL (${slot.booked}/${slot.max})`
                        : `${slot.booked}/${slot.max} available`}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}