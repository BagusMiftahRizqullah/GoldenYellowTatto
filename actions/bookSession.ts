"use server";

import { prisma } from "@/lib/prisma";
import { createCalendarEvent } from "@/lib/googleCalendar";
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

  // Validasi input
  if (!customerName || !customerEmail || !phone || !date || !slotTime) {
    return {
      success: false,
      error: "Data tidak lengkap. Mohon isi semua field wajib.",
    };
  }

  // Create datetime untuk start dan end
  const [hour, minute] = slotTime.split(":").map(Number);
  const startTime = new Date(date);
  startTime.setHours(hour, minute, 0, 0);

  const endTime = new Date(startTime);
  endTime.setHours(hour + 2, minute, 0, 0); // Default durasi 2 jam

  // 1. Simpan ke database (WAJIB — gagal = error)
  let booking;
  try {
    booking = await prisma.booking.create({
      data: {
        customerName,
        customerEmail,
        phone,
        date: new Date(date),
        slotTime,
        startTime,
        endTime,
        style,
        placement,
        details: details || "",
        referenceImage: referenceImageUrl || null,
        dpProofUrl: dpProofUrl || null,
        dpAmount: 100000,
        status: dpProofUrl ? "DP_CONFIRMED" : "PENDING_DP",
      },
    });

    revalidatePath("/booking");
  } catch (dbError) {
    console.error("Gagal menyimpan booking ke database:", dbError);
    return {
      success: false,
      error: "Gagal menyimpan booking. Silakan coba lagi atau hubungi admin.",
    };
  }

  // 2. Buat calendar event DI Google Calendar (WAJIB — gagal = info ke user)
  //    DP proof selalu ada karena step 3 mewajibkan upload sebelum submit
  if (dpProofUrl) {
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
      console.error("❌ Calendar event exception:", calendarError);
      // Tetap lanjut — booking sudah tersimpan di DB
      return {
        success: true,
        bookingId: booking.id,
        status: "DP_CONFIRMED",
        message:
          "Booking tersimpan! Namun gagal membuat event di Google Calendar. " +
          "Tim kami akan menghubungi Anda untuk konfirmasi jadwal.",
        calendarError:
          calendarError instanceof Error
            ? calendarError.message
            : String(calendarError),
      };
    }

    if (calendarResult.success) {
      await prisma.booking.update({
        where: { id: booking.id },
        data: {
          status: "CONFIRMED",
          eventId: calendarResult.eventId,
        },
      });

      revalidatePath("/booking");

      // Generate .ics file content untuk auto-download customer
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
        status: "CONFIRMED",
        message: "Booking berhasil! Silakan cek email untuk konfirmasi.",
        eventLink: calendarResult.eventLink,
        icsContent,
      };
    } else {
      // Calendar API return success: false (misal: permission, quota, dll)
      console.error(
        "❌ Calendar API gagal membuat event:",
        calendarResult.error
      );

      return {
        success: true,
        bookingId: booking.id,
        status: "DP_CONFIRMED",
        message:
          "Booking tersimpan! Namun gagal membuat event di Google Calendar (" +
          (calendarResult.error || "unknown error") +
          "). Tim kami akan menghubungi Anda untuk konfirmasi jadwal.",
        calendarError: calendarResult.error,
      };
    }
  }

  // Tanpa DP proof (fallback — seharusnya tidak terjadi di flow normal)
  return {
    success: true,
    bookingId: booking.id,
    status: "PENDING_DP",
    message:
      "Booking menunggu verifikasi DP. Kami akan mengkonfirmasi setelah pembayaran diverifikasi.",
  };
}