import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { normalizeStoredMedia } from "@/lib/media-normalize";

// GET — list all artists (full detail for admin, or minimal for dropdown)
export async function GET(req: NextRequest) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const { searchParams } = new URL(req.url);
    const minimal = searchParams.get("minimal") === "1";

    if (minimal) {
      const artists = await prisma.artist.findMany({
        select: { id: true, name: true },
        orderBy: { name: "asc" },
      });
      return NextResponse.json({ artists });
    }

    const artists = await prisma.artist.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        _count: { select: { bookings: true, portfolioItems: true } },
      },
    });

    return NextResponse.json({ artists });
  } catch (error) {
    console.error("Get artists error:", error);
    return NextResponse.json({ error: "Failed to retrieve artist data" }, { status: 500 });
  }
}

// POST — create new artist
export async function POST(req: NextRequest) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const body = normalizeStoredMedia(await req.json());
    const { name, email, bio, specialty, image, socialLinks, googleCalendarId, workingHours } = body;

    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required" }, { status: 400 });
    }

    const artist = await prisma.artist.create({
      data: {
        name,
        email,
        bio: bio || null,
        specialty: specialty || null,
        image: image || null,
        socialLinks: socialLinks || null,
        googleCalendarId: googleCalendarId || null,
        workingHours: workingHours || null,
      },
    });

    return NextResponse.json({ artist }, { status: 201 });
  } catch (error: any) {
    if (error?.code === "P2002") {
      return NextResponse.json({ error: "This artist email is already in use" }, { status: 409 });
    }
    console.error("Create artist error:", error);
    return NextResponse.json({ error: "Failed to create the artist" }, { status: 500 });
  }
}

// PATCH — update artist
export async function PATCH(req: NextRequest) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const body = await req.json();
    const { id, name, email, bio, specialty, image, socialLinks, googleCalendarId, workingHours } = body;

    if (!id) {
      return NextResponse.json({ error: "ID artist diperlukan" }, { status: 400 });
    }

    const artist = await prisma.artist.update({
      where: { id },
      data: {
        ...(name !== undefined && { name }),
        ...(email !== undefined && { email }),
        ...(bio !== undefined && { bio }),
        ...(specialty !== undefined && { specialty }),
        ...(image !== undefined && { image }),
        ...(socialLinks !== undefined && { socialLinks }),
        ...(googleCalendarId !== undefined && { googleCalendarId }),
        ...(workingHours !== undefined && { workingHours }),
      },
    });

    return NextResponse.json({ artist });
  } catch (error: any) {
    if (error?.code === "P2002") {
      return NextResponse.json({ error: "This artist email is already in use" }, { status: 409 });
    }
    console.error("Update artist error:", error);
    return NextResponse.json({ error: "Failed to update the artist" }, { status: 500 });
  }
}

// DELETE — delete artist
export async function DELETE(req: NextRequest) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const body = await req.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json({ error: "ID artist diperlukan" }, { status: 400 });
    }

    await prisma.artist.delete({ where: { id } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete artist error:", error);
    return NextResponse.json({ error: "Failed to delete the artist" }, { status: 500 });
  }
}
