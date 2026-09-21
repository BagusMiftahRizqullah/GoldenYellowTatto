import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const { id, message } = await req.json();
    if (!id) {
      return NextResponse.json({ error: "Booking ID is required" }, { status: 400 });
    }

    const booking = await prisma.booking.findUnique({
      where: { id },
      include: { artist: { select: { name: true } } },
    });

    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    if (!booking.phone) {
      return NextResponse.json({ error: "The customer does not have a phone number" }, { status: 400 });
    }

    // Build default message
    const defaultMessage = `Hello ${booking.customerName},\n\nThis is a reminder for your tattoo session:\n📅 ${new Date(booking.date).toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}\n🕐 ${booking.slotTime}\n🎨 Artist: ${booking.artist?.name || "Not assigned yet"}\n\nStatus: ${booking.status}\n\nGolden Yellow Tattoo — Your Legacy, Your Story.`;
    const finalMessage = message || defaultMessage;

    // Format phone: remove +, -, spaces
    const phone = booking.phone.replace(/[+\- ]/g, "");

    // Build WhatsApp API URL via fonnte / wa gateway
    // Jika ada env FONNTE_API_KEY, kirim via API
    const fonnteKey = process.env.FONNTE_API_KEY;
    if (fonnteKey) {
      const fonnteRes = await fetch("https://api.fonnte.com/send", {
        method: "POST",
        headers: {
          Authorization: fonnteKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          target: phone,
          message: finalMessage,
          countryCode: "62",
        }),
      });

      if (!fonnteRes.ok) {
        const err = await fonnteRes.json().catch(() => ({}));
        return NextResponse.json(
          { error: "Failed to send a WhatsApp message through Fonnte", detail: err },
          { status: 502 }
        );
      }

      return NextResponse.json({
        success: true,
        message: "WhatsApp message sent successfully",
        via: "fonnte",
      });
    }

    // Fallback: return wa.me URL untuk dibuka manual
    const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(finalMessage)}`;

    return NextResponse.json({
      success: true,
      message: "WhatsApp URL is ready (open it manually)",
      waUrl,
      via: "wa.me",
    });
  } catch (error) {
    console.error("Send WA error:", error);
    return NextResponse.json({ error: "Failed to send the WhatsApp message" }, { status: 500 });
  }
}
