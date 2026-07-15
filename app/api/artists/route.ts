import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const artists = await prisma.artist.findMany({
        orderBy: { createdAt: "asc" },
    });

    // Mapping field untuk kompatibilitas dengan halaman public
    const mapped = artists.map((a) => ({
      ...a,
      photo: a.image,       // alias untuk komponen yang menggunakan "photo"
      role: a.specialty,     // alias untuk komponen yang menggunakan "role"
    }));

    return NextResponse.json({ artists: mapped });
  } catch (error) {
    console.error("Get artists error:", error);
    return NextResponse.json(
      { error: "Failed to fetch artists data" },
      { status: 500 }
    );
  }
}