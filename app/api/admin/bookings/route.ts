import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const status = searchParams.get("status");
    const search = searchParams.get("search");

    const where: Record<string, unknown> = {};
    if (status && status !== "ALL") {
      where.status = status;
    }
    if (search) {
      where.OR = [
        { customerName: { contains: search, mode: "insensitive" } },
        { customerEmail: { contains: search, mode: "insensitive" } },
        { phone: { contains: search } },
      ];
    }

    const [bookings, total] = await Promise.all([
      prisma.booking.findMany({
        where,
        include: { artist: { select: { name: true } } },
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.booking.count({ where }),
    ]);

    return NextResponse.json({
      bookings,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("Get bookings error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve booking data" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const body = await req.json();
    const {
      id,
      customerName,
      customerEmail,
      phone,
      artistId,
      date,
      slotTime,
      style,
      placement,
      sizeCategory,
      sizeLabel,
      referenceImage,
      details,
      dpAmount,
      status,
      eventId,
    } = body;

    if (!id) {
      return NextResponse.json(
        { error: "ID is required" },
        { status: 400 }
      );
    }

    const data: Record<string, unknown> = {};

    if (customerName) data.customerName = customerName;
    if (customerEmail) data.customerEmail = customerEmail;
    if (phone) data.phone = phone;
    if (artistId !== undefined) data.artistId = artistId || null;
    if (date) data.date = new Date(date);
    if (slotTime) data.slotTime = slotTime;
    if (style !== undefined) data.style = style || null;
    if (placement !== undefined) data.placement = placement || null;
    if (sizeCategory !== undefined) data.sizeCategory = sizeCategory || null;
    if (sizeLabel !== undefined) data.sizeLabel = sizeLabel || null;
    if (referenceImage !== undefined) data.referenceImage = referenceImage || null;
    if (details !== undefined) data.details = details || null;
    if (dpAmount !== undefined) data.dpAmount = Number(dpAmount);

    if (status) {
      const validStatuses = [
        "PENDING_DP",
        "DP_CONFIRMED",
        "CONFIRMED",
        "CANCELLED",
        "COMPLETED",
      ];
      if (!validStatuses.includes(status)) {
        return NextResponse.json(
          { error: "Invalid status" },
          { status: 400 }
        );
      }
      data.status = status;
    }

    if (eventId) data.eventId = eventId;

    const booking = await prisma.booking.update({
      where: { id },
      data,
      include: { artist: { select: { name: true, id: true } } },
    });

    return NextResponse.json({ booking });
  } catch (error) {
    console.error("Update booking error:", error);
    return NextResponse.json(
      { error: "Failed to update the booking" },
      { status: 500 }
    );
  }
}
