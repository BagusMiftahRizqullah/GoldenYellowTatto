import { NextRequest, NextResponse } from "next/server";
import { fetchBusySlots, getSlotConfig } from "@/lib/googleCalendar";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date");

  if (!date) {
    return NextResponse.json(
      { error: "Parameter 'date' is required (YYYY-MM-DD)" },
      { status: 400 }
    );
  }

  let googleError: string | null = null;
  let dbError: string | null = null;

  try {
    // 0. Cek operating days — tolak jika tanggal bukan hari operasional
    const operatingDaysSetting = await prisma.siteSetting.findUnique({
      where: { key: "booking_operating_days" },
      select: { value: true },
    });

    if (operatingDaysSetting?.value) {
      try {
        const operatingDays: number[] = JSON.parse(operatingDaysSetting.value);
        // react-day-picker: 0 = Minggu, 1 = Senin, ..., 6 = Sabtu
        const dayOfWeek = new Date(date).getDay();
        if (!operatingDays.includes(dayOfWeek)) {
          // Kembalikan array kosong — bukan hari operasional
          return NextResponse.json({
            success: true,
            date,
            slots: [],
            message: "Studio tidak beroperasi pada hari ini",
          });
        }
      } catch {
        // JSON tidak valid — lanjutkan dengan semua hari
      }
    }

    // 1. Ambil konfigurasi slot dari DB
    const { slotTimes, maxBookings } = await getSlotConfig();

    // 1. Fetch event dari Google Calendar
    let googleSlots: Record<string, { booked: number }> = {};
    try {
      googleSlots = await fetchBusySlots(date, slotTimes);
    } catch (error) {
      googleError = error instanceof Error ? error.message : String(error);
      console.error("Google Calendar error:", googleError);
    }

    // 2. Fetch booking dari database
    let dbBookings: Array<{ startTime: Date }> = [];
    try {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);

      dbBookings = await prisma.booking.findMany({
        where: {
          date: { gte: startOfDay, lte: endOfDay },
          status: { not: "CANCELLED" },
        },
        select: { startTime: true },
      });
    } catch (error) {
      dbError = error instanceof Error ? error.message : String(error);
      console.error("Database error:", dbError);
    }

    // 3. Gabungkan data
    const combinedSlotCounts: Record<string, number> = {};
    for (const slot of slotTimes) {
      combinedSlotCounts[slot] = googleSlots[slot]?.booked || 0;
    }

    for (const booking of dbBookings) {
      // Gunakan getHours() (waktu lokal) karena startTime disimpan
      // dalam timezone server (Asia/Makassar, UTC+8), BUKAN getUTCHours()
      const hour = booking.startTime.getHours();
      const minute = booking.startTime.getMinutes();
      const bookingTimeStr = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;

      if (combinedSlotCounts[bookingTimeStr] !== undefined) {
        combinedSlotCounts[bookingTimeStr]++;
      }
    }

    // 4. Kembalikan daftar slot
    const slots = slotTimes.map((time) => ({
      time,
      booked: combinedSlotCounts[time] || 0,
      max: maxBookings,
      available: (combinedSlotCounts[time] || 0) < maxBookings,
    }));

    return NextResponse.json({
      success: true,
      date,
      slots,
      googleError,
      dbError,
    });
  } catch (unexpectedError) {
    const message = unexpectedError instanceof Error ? unexpectedError.message : String(unexpectedError);
    console.error("Unexpected error in slots API:", unexpectedError);
    return NextResponse.json(
      { error: message, success: false },
      { status: 500 }
    );
  }
}
