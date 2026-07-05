'use server';

import { prisma } from '../lib/prisma';
// import { createCalendarEvent } from '../lib/googleCalendar';

export interface BookingFormData {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  artistId: string;
  startTime: string; // ISO String
  endTime: string;   // ISO String
  style?: string;
  placement?: string;
  referenceNotes?: string;
}

export async function bookSession(data: BookingFormData) {
  try {
    const {
      customerName,
      customerEmail,
      customerPhone,
      artistId,
      startTime,
      endTime,
      style,
      placement,
      referenceNotes,
    } = data;

    const start = new Date(startTime);
    const end = new Date(endTime);

    // 1. Validate the artist exists
    const artist = await prisma.artist.findUnique({
      where: { id: artistId },
    });

    if (!artist) {
      return { success: false, error: 'Artist not found.' };
    }

    // 2. Validate the time slot is still available (prevent double-booking)
    const conflictingBookings = await prisma.booking.findMany({
      where: {
        artistId,
        status: { not: 'CANCELLED' },
        AND: [
          { startTime: { lt: end } },
          { endTime: { gt: start } }
        ]
      }
    });

    if (conflictingBookings.length > 0) {
      return { success: false, error: 'The selected time slot is no longer available.' };
    }

    // 3. Save the Booking to PostgreSQL using Prisma
    const newBooking = await prisma.booking.create({
      data: {
        customerName,
        customerEmail,
        phone: customerPhone,
        artistId,
        date: start, // Add date field as required by Prisma schema
        startTime: start,
        endTime: end,
        style,
        placement,
        details: referenceNotes,
        status: 'CONFIRMED'
      }
    });

    // 4. Call Google Calendar Utility
    // const calendarResult = await createCalendarEvent({
    //   artistEmail: artist.email,
    //   artistCalendarId: artist.googleCalendarId || undefined,
    //   customerEmail,
    //   customerName,
    //   startTime: start,
    //   endTime: end,
    //   details: { style, placement, referenceNotes }
    // });

    // Update the booking with the event ID if successful
    // if (calendarResult.success && calendarResult.eventId) {
    //   await prisma.booking.update({
    //     where: { id: newBooking.id },
    //     data: { eventId: calendarResult.eventId }
    //   });
    // }

    // 5. Generate WhatsApp redirect link
    // Formatting date and time for the message
    const formattedDate = start.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    const formattedTime = start.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

    const waMessage = `Hello Golden Yellow Tattoo! I would like to confirm my booking:
Name: ${customerName}
Artist: ${artist.name}
Date: ${formattedDate}
Time: ${formattedTime}
Style: ${style || 'N/A'}
Placement: ${placement || 'N/A'}`;

    const adminWhatsAppNumber = "6281234567890"; // Replace with actual WhatsApp number
    const waLink = `https://wa.me/${adminWhatsAppNumber}?text=${encodeURIComponent(waMessage)}`;

    return { 
      success: true, 
      bookingId: newBooking.id,
      whatsappLink: waLink
    };

  } catch (error) {
    console.error('Error in bookSession server action:', error);
    return { 
      success: false, 
      error: 'An unexpected error occurred while processing your booking.' 
    };
  }
}
