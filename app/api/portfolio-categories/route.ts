import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * GET /api/portfolio-categories — kategori portfolio untuk filter publik.
 */
export async function GET() {
  try {
    const categories = await prisma.portfolioCategory.findMany({
      orderBy: { name: "asc" },
      include: { _count: { select: { portfolioItems: true } } },
    });
    return NextResponse.json(
      { categories },
      {
        headers: {
          "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=600",
        },
      }
    );
  } catch (error) {
    console.error("Get public portfolio categories error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve portfolio category data" },
      { status: 500 }
    );
  }
}
