/**
 * Generate file .ics (iCalendar) untuk customer.
 * File ini bisa di-import ke Google Calendar, Apple Calendar, Outlook, dll.
 */
export interface ICSEventParams {
  customerName: string;
  customerEmail: string;
  phone: string;
  startTime: Date;
  endTime: Date;
  style?: string;
  placement?: string;
  notes?: string;
  eventId: string;
}

export default function generateICS({
  customerName,
  customerEmail,
  phone,
  startTime,
  endTime,
  style,
  placement,
  notes,
  eventId,
}: ICSEventParams): string {
  const now = new Date();

  // Format tanggal ke format iCalendar: YYYYMMDDTHHMMSSZ
  const formatICSDate = (d: Date): string => {
    const year = d.getUTCFullYear();
    const month = String(d.getUTCMonth() + 1).padStart(2, "0");
    const day = String(d.getUTCDate()).padStart(2, "0");
    const hour = String(d.getUTCHours()).padStart(2, "0");
    const minute = String(d.getUTCMinutes()).padStart(2, "0");
    const second = String(d.getUTCSeconds()).padStart(2, "0");
    return `${year}${month}${day}T${hour}${minute}${second}Z`;
  };

  // Escape karakter khusus di teks
  const escapeICS = (text: string): string => {
    return text
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\n/g, "\\n");
  };

  const description = [
    `Golden Yellow Tattoo — Booking Confirmation`,
    ``,
    `Customer: ${customerName}`,
    `Phone: ${phone}`,
    `Email: ${customerEmail}`,
    ``,
    `Style: ${style || "N/A"}`,
    `Placement: ${placement || "N/A"}`,
    `Notes: ${notes || "None"}`,
    ``,
    `Please arrive 10 minutes early.`,
  ].join("\\n");

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Golden Yellow Tattoo//Booking System//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `DTSTART:${formatICSDate(startTime)}`,
    `DTEND:${formatICSDate(endTime)}`,
    `DTSTAMP:${formatICSDate(now)}`,
    `UID:${eventId}@goldenyellowtattoo.com`,
    `SUMMARY:Tattoo Appointment — ${escapeICS(customerName)}`,
    `DESCRIPTION:${description}`,
    `LOCATION:Golden Yellow Tattoo Studio`,
    "STATUS:CONFIRMED",
    "BEGIN:VALARM",
    "TRIGGER:-PT1H",
    "ACTION:DISPLAY",
    "DESCRIPTION:Reminder: Tattoo appointment in 1 hour",
    "END:VALARM",
    "BEGIN:VALARM",
    "TRIGGER:-PT24H",
    "ACTION:DISPLAY",
    "DESCRIPTION:Reminder: Tattoo appointment tomorrow",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return lines.join("\r\n");
}