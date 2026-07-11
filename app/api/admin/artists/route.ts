import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const artists = await prisma.artist.findMany({
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    });

    return NextResponse.json({ artists });
  } catch (error) {
    console.error("Get artists error:", error);
    return NextResponse.json({ error: "Gagal mengambil data artist" }, { status: 500 });
  }
}