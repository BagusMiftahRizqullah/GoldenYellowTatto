import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * GET /api/studio-photos — galeri studio untuk halaman /studio.
 */
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const limit = Math.min(parseInt(searchParams.get("limit") || "50"), 100);

    const [studioPhotos, total] = await Promise.all([
      prisma.studioPhoto.findMany({ orderBy: { order: "asc" }, take: limit }),
      prisma.studioPhoto.count(),
    ]);

    return NextResponse.json(
      { studioPhotos, total, page: 1, totalPages: 1 },
      {
        headers: {
          "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=600",
        },
      }
    );
  } catch (error) {
    console.error("Get public studio photos error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve studio photo data" },
      { status: 500 }
    );
  }
}
