import { NextRequest, NextResponse } from "next/server";
import {
  queryPortfolios,
  PORTFOLIO_LIST_CACHE_HEADER,
} from "@/lib/portfolio-query";

/**
 * GET /api/portfolio-items — daftar portfolio untuk halaman publik.
 *
 * Logikanya dibagi dengan route admin lewat queryPortfolios. Endpoint ini ada
 * supaya halaman publik tidak perlu memanggil /api/admin/*, yang sekarang
 * seluruhnya menuntut sesi admin.
 */
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const result = await queryPortfolios(searchParams, 12);
    return NextResponse.json(result, {
      headers: { "Cache-Control": PORTFOLIO_LIST_CACHE_HEADER },
    });
  } catch (error) {
    console.error("Get public portfolio items error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve portfolio data" },
      { status: 500 }
    );
  }
}
