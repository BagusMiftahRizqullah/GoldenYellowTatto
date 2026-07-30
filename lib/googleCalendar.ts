import { google } from "googleapis";
import { prisma } from "@/lib/prisma";

/**
 * ============================================================
 * SETUP GOOGLE CALENDAR UNTUK hellogoldenyellowtattoo@gmail.com
 * ============================================================
 *
 * Syarat agar integrasi berfungsi:
 *
 * 1. BUAT SERVICE ACCOUNT di Google Cloud Console:
 *    - Buka https://console.cloud.google.com
 *    - Choose/buat project → APIs & Services → Enable Google Calendar API
 *    - IAM & Admin → Service Accounts → Create Service Account
 *    - Download JSON key
 *
 * 2. ISI .env dengan credential dari JSON key:
 *    GOOGLE_CLIENT_EMAIL = client_email dari JSON key
 *      (format: xxx@xxx.iam.gserviceaccount.com) ← INI BUKAN email Gmail!
 *    GOOGLE_PRIVATE_KEY   = private_key dari JSON key
 *      (dengan \n tetap utuh, library akan replace otomatis)
 *
 * 3. BERIKAN AKSES SERVICE ACCOUNT KE CALENDAR:
 *    - Login ke Google Calendar sebagai hellogoldenyellowtattoo@gmail.com
 *    - Settings → "Share with specific people or groups"
 *    - Addkan email service account (dari langkah 2)
 *    - Permission: "See all event details" (untuk membaca event)
 *      atau "Make changes to events" (untuk membaca + membuat event)
 *
 * Setelah 3 langkah di atas, API akan berfungsi:
 * - GET /api/calendar/slots?date=YYYY-MM-DD → cek slot available
 * - createCalendarEvent() → buat booking di calendar
 * ============================================================
 */

// Calendar ID studio — ini email Gmail yang kalendernya diakses
const STUDIO_CALENDAR_ID = process.env.GOOGLE_CALENDAR_ID!;

// Default slot jam yang tersedia per hari (fallback jika belum di-set di admin)
const DEFAULT_SLOT_TIMES = ["10:00", "13:00", "15:00", "17:00"];
const DEFAULT_MAX_BOOKINGS = 3;

/**
 * Membaca konfigurasi slot dari SiteSetting (tabel setting global).
 * Fallback ke default jika belum ada di database.
 */
export async function getSlotConfig(): Promise<{
  slotTimes: string[];
  maxBookings: number;
}> {
  try {
    const settings = await prisma.siteSetting.findMany({
      where: {
        key: { in: ["booking_time_slots", "booking_max_bookings"] },
      },
    });

    const timeSlotsSetting = settings.find((s) => s.key === "booking_time_slots");
    const maxBookingsSetting = settings.find((s) => s.key === "booking_max_bookings");

    let slotTimes: string[] = DEFAULT_SLOT_TIMES;
    if (timeSlotsSetting?.value) {
      slotTimes = timeSlotsSetting.value
        .split(",")
        .map((t) => t.trim())
        .filter((t) => /^\d{2}:\d{2}$/.test(t));
    }

    let maxBookings = DEFAULT_MAX_BOOKINGS;
    if (maxBookingsSetting?.value) {
      const parsed = parseInt(maxBookingsSetting.value, 10);
      if (!isNaN(parsed) && parsed > 0) {
        maxBookings = parsed;
      }
    }

    return { slotTimes, maxBookings };
  } catch {
    return { slotTimes: DEFAULT_SLOT_TIMES, maxBookings: DEFAULT_MAX_BOOKINGS };
  }
}

// Deprecated — gunakan getSlotConfig() untuk baca dari DB
export const SLOT_TIMES = DEFAULT_SLOT_TIMES;
export const MAX_BOOKINGS_PER_SLOT = DEFAULT_MAX_BOOKINGS;

/**
 * Membuat Google Calendar API client menggunakan Service Account JWT.
 * Service account bertindak ATAS NAMA akun Gmail studio.
 */
const getCalendarClient = () => {
  let privateKey = process.env.GOOGLE_PRIVATE_KEY!;
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL!;

  // Bersihkan private key dari kutip luar (jika ada)
  privateKey = privateKey.replace(/^"(.*)"$/, "$1");
  // Ganti literal \n (backslash+n) menjadi newline — handle double escape juga
  privateKey = privateKey.replace(/\\\\n/g, "\n").replace(/\\n/g, "\n");

  if (!privateKey || !clientEmail) {
    throw new Error(
      `Google Calendar credentials missing: ` +
        `CLIENT_EMAIL=${!!clientEmail}, PRIVATE_KEY=${!!privateKey}`
    );
  }

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/calendar"],
  });

  return google.calendar({ version: "v3", auth });
};

/**
 * Fetch slot yang sudah di-booking di date tertentu.
 * Mengembalikan jumlah booking per slot jam.
 */
export async function fetchBusySlots(
  date: string,
  slotTimes: string[]
): Promise<
  Record<
    string,
    { booked: number; events: Array<{ summary: string; start: string }> }
  >
> {
  const calendar = getCalendarClient();

  // ⚠️ new Date("YYYY-MM-DD") di JavaScript diinterpretasikan sebagai UTC.
  //    Gunakan konstruktor Date(year, month-1, day) untuk waktu lokal WITA.
  const [y, m, d] = date.split("-").map(Number);
  const startOfDay = new Date(y, m - 1, d, 0, 0, 0, 0);
  const endOfDay = new Date(y, m - 1, d, 23, 59, 59, 999);

  const result: Record<
    string,
    { booked: number; events: Array<{ summary: string; start: string }> }
  > = {};
  for (const slot of slotTimes) {
    result[slot] = { booked: 0, events: [] };
  }

  try {
    const response = await calendar.events.list({
      calendarId: STUDIO_CALENDAR_ID,
      timeMin: startOfDay.toISOString(),
      timeMax: endOfDay.toISOString(),
      singleEvents: true,
      orderBy: "startTime",
    });

    const events = response.data.items || [];
    for (const event of events) {
      const start = event.start?.dateTime || event.start?.date || "";
      if (!start) continue;

      // Search slot jam yang cocok
      const d = new Date(start);
      const hour = d.getHours();
      const minute = d.getMinutes();
      const timeString = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;

      if (result[timeString] !== undefined) {
        result[timeString].booked++;
        result[timeString].events.push({
          summary: event.summary || "Booked",
          start,
        });
      }
    }
  } catch (error) {
    console.error("Error fetching busy slots from Google Calendar:", error);
    // Lempar ulang error agar route.ts bisa menampilkan detailnya
    throw error;
  }

  return result;
}

export interface CreateCalendarEventParams {
  customerEmail: string;
  customerName: string;
  phone: string;
  startTime: Date;
  endTime: Date;
  details: {
    style?: string;
    placement?: string;
    notes?: string;
  };
}

/**
 * Buat event di Google Calendar studio + undang customer + owner.
 * Mengembalikan eventId dan htmlLink.
 */
export async function createCalendarEvent({
  customerEmail,
  customerName,
  phone,
  startTime,
  endTime,
  details,
}: CreateCalendarEventParams) {
  const calendar = getCalendarClient();

  const description = `
Golden Yellow Tattoo — Booking Confirmation

Customer: ${customerName}
Phone: ${phone}
Email: ${customerEmail}

Style: ${details.style || "N/A"}
Placement: ${details.placement || "N/A"}
Notes: ${details.notes || "None"}

Date: ${startTime.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
Time: ${startTime.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}

Please arrive 10 minutes early.
  `.trim();

  /**
   * Format Date ke string "YYYY-MM-DDTHH:mm:ss" TANPA timezone offset.
   * Google Calendar akan menggunakan `timeZone` yang disediakan
   * untuk menginterpretasikan string ini sebagai waktu lokal WITA.
   *
   * ⚠️ JANGAN gunakan .toISOString() karena menghasilkan UTC dengan "Z" suffix,
   *    yang akan menyebabkan konversi ganda (+8 jam).
   */
  const formatLocalDateTime = (d: Date): string => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    const hours = String(d.getHours()).padStart(2, "0");
    const minutes = String(d.getMinutes()).padStart(2, "0");
    const seconds = String(d.getSeconds()).padStart(2, "0");
    return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
  };

  // Event paling minimal — hindari field yang bisa menyebabkan error
  const event = {
    summary: `Tattoo: ${customerName}`,
    description,
    start: {
      dateTime: formatLocalDateTime(startTime),
      timeZone: "Asia/Makassar",
    },
    end: {
      dateTime: formatLocalDateTime(endTime),
      timeZone: "Asia/Makassar",
    },
  };

  try {
    console.log("🔵 Attempting to insert calendar event...");
    console.log("  Start (local WITA):", formatLocalDateTime(startTime));
    console.log("  End   (local WITA):", formatLocalDateTime(endTime));
    console.log("  Calendar ID:", STUDIO_CALENDAR_ID);
    console.log("  Service Account:", process.env.GOOGLE_CLIENT_EMAIL || "(not set)");

    const response = await calendar.events.insert({
      calendarId: STUDIO_CALENDAR_ID,
      requestBody: event,
    });

    console.log("🟢 Calendar event created:", response.data.id);
    return {
      success: true,
      eventId: response.data.id || "",
      eventLink: response.data.htmlLink || "",
    };
  } catch (error: any) {
    // Kumpulkan SEMUA detail error dari Google API
    const errorDetails: string[] = [];
    
    if (error?.message) errorDetails.push("Message: " + error.message);
    if (error?.code) errorDetails.push("Code: " + error.code);
    if (error?.status) errorDetails.push("Status: " + error.status);
    if (error?.errors?.length) {
      errorDetails.push("Errors: " + JSON.stringify(error.errors));
    }
    
    // Google API biasanya mengembalikan detail di response.data
    const responseData = error?.response?.data;
    if (responseData) {
      errorDetails.push("API Response: " + JSON.stringify(responseData));
    }
    
    const fullErrorDetail = errorDetails.join(" | ") || String(error);
    
    console.error("❌ Google Calendar insert error:", fullErrorDetail);
    if (error?.stack) console.error("  Stack:", error.stack);

    return {
      success: false,
      error: fullErrorDetail,
    };
  }
}

/**
 * Delete event dari Google Calendar (untuk rollback jika DB gagal).
 */
export async function deleteCalendarEvent(eventId: string): Promise<{ success: boolean; error?: string }> {
  const calendar = getCalendarClient();

  try {
    console.log("🗑️ Deleting calendar event:", eventId);
    await calendar.events.delete({
      calendarId: STUDIO_CALENDAR_ID,
      eventId,
    });
    console.log("✅ Calendar event deleted:", eventId);
    return { success: true };
  } catch (error: any) {
    const errorMsg = error?.message || String(error);
    console.error("❌ Failed to delete calendar event during rollback:", errorMsg);
    return { success: false, error: errorMsg };
  }
}
