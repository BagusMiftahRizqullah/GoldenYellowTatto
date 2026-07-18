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

  // Validasi input
  if (!customerName || !customerEmail || !phone || !date || !slotTime) {
    return {
      success: false,
      error: "Data tidak lengkap. Mohon isi semua field wajib.",
    };
  }

  // Create datetime untuk start dan end
  // ⚠️ PENTING: Jangan gunakan new Date(date) lalu setHours() karena
  //    new Date("YYYY-MM-DD") di JavaScript diinterpretasikan sebagai UTC,
  //    sehingga setHours() mengubah jam UTC, bukan jam lokal WITA.
  //    Gunakan konstruktor Date(year, month-1, day, hours, minutes) yang
  //    selalu menggunakan waktu lokal sistem (WITA/Asia/Makassar).
  const [hour, minute] = slotTime.split(":").map(Number);
  const [y, m, d] = date.split("-").map(Number);
  const startTime = new Date(y, m - 1, d, hour, minute, 0, 0);
  const endTime = new Date(y, m - 1, d, hour + 2, minute, 0, 0); // Default durasi 2 jam

  // FLOW WAJIB: Google Calendar dulu, jika berhasil baru insert ke database.
  // Jika calendar gagal, seluruh transaksi gagal — tidak ada yang tersimpan.

  // 1. Buat calendar event di Google Calendar dulu (WAJIB — gagal = batalkan semua)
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
    console.error("❌ Gagal membuat event di Google Calendar (exception):", calendarError);
    return {
      success: false,
      error:
        "Gagal membuat jadwal di Google Calendar. " +
        "Silakan coba lagi atau hubungi admin. " +
        (calendarError instanceof Error ? calendarError.message : String(calendarError)),
    };
  }

  if (!calendarResult.success) {
    // Calendar API gagal — jangan lanjut ke database
    console.error(
      "❌ Google Calendar API menolak pembuatan event:",
      calendarResult.error
    );
    return {
      success: false,
      error:
        "Gagal membuat jadwal di Google Calendar (" +
        (calendarResult.error || "unknown error") +
        "). Silakan coba lagi atau hubungi admin.",
    };
  }

  // 2. Calendar berhasil, baru simpan ke database
  let booking;
  try {
    booking = await prisma.booking.create({
      data: {
        customerName,
        customerEmail,
        phone,
        date: new Date(y, m - 1, d), // Waktu lokal WITA, hindari bug UTC new Date("YYYY-MM-DD")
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
    console.error("❌ Gagal menyimpan booking ke database:", dbError);

    // Rollback: hapus event dari Google Calendar karena DB gagal
    if (calendarResult.eventId) {
      console.log("🔄 Rollback: menghapus calendar event", calendarResult.eventId);
      const deleteResult = await deleteCalendarEvent(calendarResult.eventId);
      if (!deleteResult.success) {
        console.error("⚠️ Gagal rollback calendar event:", deleteResult.error);
      }
    }

    return {
      success: false,
      error: "Booking gagal disimpan ke database. " +
             "Silakan coba lagi atau hubungi admin.",
    };
  }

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
    status: "PENDING_DP",
    message: "Booking berhasil! Silakan cek email untuk konfirmasi.",
    eventLink: calendarResult.eventLink,
    icsContent,
  };
}