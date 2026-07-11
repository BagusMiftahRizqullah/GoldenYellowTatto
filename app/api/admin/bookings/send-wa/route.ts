import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { id, message } = await req.json();
    if (!id) {
      return NextResponse.json({ error: "ID booking wajib diisi" }, { status: 400 });
    }

    const booking = await prisma.booking.findUnique({
      where: { id },
      include: { artist: { select: { name: true } } },
    });

    if (!booking) {
      return NextResponse.json({ error: "Booking tidak ditemukan" }, { status: 404 });
    }

    if (!booking.phone) {
      return NextResponse.json({ error: "Customer tidak memiliki nomor telepon" }, { status: 400 });
    }

    // Build default message
    const defaultMessage = `Halo ${booking.customerName},\n\nIni pengingat untuk sesi tato Anda:\n📅 ${new Date(booking.date).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}\n🕐 ${booking.slotTime}\n🎨 Artist: ${booking.artist?.name || "Belum ditentukan"}\n\nStatus: ${booking.status}\n\nGolden Yellow Tattoo — Your Legacy, Your Story.`;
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
          { error: "Gagal mengirim WA via Fonnte", detail: err },
          { status: 502 }
        );
      }

      return NextResponse.json({
        success: true,
        message: "Pesan WA berhasil dikirim",
        via: "fonnte",
      });
    }

    // Fallback: return wa.me URL untuk dibuka manual
    const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(finalMessage)}`;

    return NextResponse.json({
      success: true,
      message: "URL WhatsApp siap (buka manual)",
      waUrl,
      via: "wa.me",
    });
  } catch (error) {
    console.error("Send WA error:", error);
    return NextResponse.json({ error: "Gagal mengirim WA" }, { status: 500 });
  }
}