import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const artists = await prisma.artist.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ artists });
  } catch (error) {
    console.error("Get artists error:", error);
    return NextResponse.json(
      { error: "Failed to fetch artists data" },
      { status: 500 }
    );
  }
}