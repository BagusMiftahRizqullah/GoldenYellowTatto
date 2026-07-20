"use server";

import { prisma } from "@/lib/prisma";
import { createCalendarEvent, deleteCalendarEvent } from "@/lib/googleCalendar";
import { revalidatePath } from "next/cache";
import generateICS from "@/lib/generateICS";

interface BookingInput {
  customerName: string;
  customerEmail: string;
  phone: string;
  date: string; // ISO date string
  slotTime: string;
  style: string;
  placement: string;
  details?: string;
  referenceImageUrl?: string;
  dpProofUrl?: string;
}

export async function bookSession(input: BookingInput) {
  const {
    customerName,
    customerEmail,
    phone,
    date,
    slotTime,
    style,
    placement,
    details,
    referenceImageUrl,
    dpProofUrl,
  } = input;

  // Validate input
  if (!customerName || !customerEmail || !phone || !date || !slotTime) {
    return {
      success: false,
      error: "Incomplete data. Please fill in all required fields.",
    };
  }

  // Create datetime for start and end
  // ⚠️ IMPORTANT: Do not use new Date(date) then setHours() because
  //    new Date("YYYY-MM-DD") in JavaScript is interpreted as UTC,
  //    so setHours() modifies UTC hours, not local WITA hours.
  //    Use the Date(year, month-1, day, hours, minutes) constructor which
  //    always uses the system's local time (WITA/Asia/Makassar).
  const [hour, minute] = slotTime.split(":").map(Number);
  const [y, m, d] = date.split("-").map(Number);
  const startTime = new Date(y, m - 1, d, hour, minute, 0, 0);
  const endTime = new Date(y, m - 1, d, hour + 2, minute, 0, 0); // Default durasi 2 jam

  // REQUIRED FLOW: Google Calendar first, if successful then insert into database.
  // If calendar fails, the entire transaction fails — nothing gets saved.

  // 1. Create calendar event in Google Calendar first (REQUIRED — failure = cancel everything)
  let calendarResult;
  try {
    calendarResult = await createCalendarEvent({
      customerEmail,
      customerName,
      phone,
      startTime,
      endTime,
      details: { style, placement, notes: details },
    });
  } catch (calendarError) {
    console.error("❌ Failed to create Google Calendar event (exception):", calendarError);
    return {
      success: false,
      error:
        "Failed to create schedule in Google Calendar. " +
        "Please try again or contact admin. " +
        (calendarError instanceof Error ? calendarError.message : String(calendarError)),
    };
  }

  if (!calendarResult.success) {
    // Calendar API failed — do not proceed to database
    console.error(
      "❌ Google Calendar API rejected event creation:",
      calendarResult.error
    );
    return {
      success: false,
      error:
        "Failed to create schedule in Google Calendar (" +
        (calendarResult.error || "unknown error") +
        "). Please try again or contact admin.",
    };
  }

  // 2. Calendar succeeded, now save to database
  let booking;
  try {
    booking = await prisma.booking.create({
      data: {
        customerName,
        customerEmail,
        phone,
        date: new Date(y, m - 1, d), // Local WITA time, avoid UTC bug from new Date("YYYY-MM-DD")
        slotTime,
        startTime,
        endTime,
        style,
        placement,
        details: details || "",
        referenceImage: referenceImageUrl || null,
        dpProofUrl: dpProofUrl || null,
        dpAmount: 100000,
        status: "PENDING_DP",
        eventId: calendarResult.eventId,
      },
    });

    revalidatePath("/booking");
  } catch (dbError) {
    console.error("❌ Failed to save booking to database:", dbError);

    // Rollback: delete event from Google Calendar because DB failed
    if (calendarResult.eventId) {
      console.log("🔄 Rollback: deleting calendar event", calendarResult.eventId);
      const deleteResult = await deleteCalendarEvent(calendarResult.eventId);
      if (!deleteResult.success) {
        console.error("⚠️ Failed to rollback calendar event:", deleteResult.error);
      }
    }

    return {
      success: false,
      error: "Booking failed to save to database. " +
             "Please try again or contact admin.",
    };
  }

  // Generate .ics file content for customer auto-download
  const icsContent = generateICS({
    customerName,
    customerEmail,
    phone,
    startTime,
    endTime,
    style,
    placement,
    notes: details,
    eventId: calendarResult.eventId,
  });

  return {
    success: true,
    bookingId: booking.id,
    status: "PENDING_DP",
    message: "Booking successful! Please check your email for confirmation.",
    eventLink: calendarResult.eventLink,
    icsContent,
  };
}