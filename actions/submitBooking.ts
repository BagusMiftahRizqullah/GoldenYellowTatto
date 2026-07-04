'use server';

import { prisma } from '../lib/prisma';

export interface BookingFormData {
  customerName: string;
  customerEmail: string;
  phone: string;
  artistId: string;
  artistName?: string; // Passed from frontend for the WA message
  date: string; // YYYY-MM-DD
  style: string;
  placement: string;
  details: string;
}

export async function submitBooking(data: BookingFormData) {
  try {
    const {
      customerName,
      customerEmail,
      phone,
      artistId,
      artistName,
      date,
      style,
      placement,
      details,
    } = data;

    // 1. Save intent to PostgreSQL database via Prisma
    const newBooking = await prisma.booking.create({
      data: {
        customerName,
        customerEmail,
        phone,
        artistId,
        date: new Date(date),
        style,
        placement,
        details,
        status: 'PENDING',
      },
    });

    // 2. Format data cleanly for WhatsApp message
    const formattedDate = new Date(date).toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const waMessage = `Hello Golden Yellow Tattoo! I would like to book a session:
*Name:* ${customerName}
*Email:* ${customerEmail}
*Phone:* ${phone}

*Preferred Artist:* ${artistName || 'Any Available'}
*Preferred Date:* ${formattedDate}
*Style:* ${style}
*Placement:* ${placement}

*Description / Notes:* 
${details}

Booking Ref: #${newBooking.id.slice(-6).toUpperCase()}`;

    // 3. Generate WhatsApp redirect link
    // Replace with the actual studio WhatsApp number (e.g., 6281234567890)
    const adminWhatsAppNumber = "6281234567890"; 
    const waLink = `https://wa.me/${adminWhatsAppNumber}?text=${encodeURIComponent(waMessage)}`;

    return { 
      success: true, 
      bookingId: newBooking.id,
      whatsappLink: waLink
    };

  } catch (error) {
    console.error('Error saving booking to database:', error);
    return { 
      success: false, 
      error: 'An error occurred while processing your booking. Please try again.' 
    };
  }
}
