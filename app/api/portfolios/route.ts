import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { seededShuffle } from "@/lib/seeded-shuffle";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");
    const categoryId = searchParams.get("categoryId") || "";
    const categorySlug = searchParams.get("categorySlug") || "";
    const seed = searchParams.get("seed") || "portfolio-all";

    const skip = (page - 1) * limit;

    // Bangun where clause
    const where: Record<string, unknown> = {};

    // Filter berdasarkan categoryId atau categorySlug
    if (categoryId) {
      where.categoryId = categoryId;
    } else if (categorySlug) {
      where.portfolioCategory = {
        slug: categorySlug,
      };
    }

    // Ambil data portfolio
    const shouldShuffle = !categoryId && !categorySlug;
    const [queriedItems, total] = await Promise.all([
      prisma.portfolioItem.findMany({
        where,
        include: {
          artist: {
            select: {
              id: true,
              name: true,
            },
          },
          portfolioCategory: {
            select: {
              id: true,
              name: true,
              slug: true,
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
        ...(shouldShuffle ? {} : { skip, take: limit }),
      }),
      prisma.portfolioItem.count({ where }),
    ]);
    const items = shouldShuffle
      ? seededShuffle(queriedItems, seed).slice(skip, skip + limit)
      : queriedItems;

    // Ambil semua category untuk filter
    const categories = await prisma.portfolioCategory.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
      },
      orderBy: {
        name: "asc",
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          items,
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
          categories,
        },
      },
      {
        headers: {
          "Cache-Control": "public, max-age=30, s-maxage=60, stale-while-revalidate=300",
        },
      },
    );
  } catch (error) {
    console.error("Error fetching portfolios:", error);
    return NextResponse.json(
      { success: false, error: "Failed to retrieve portfolio data" },
      { status: 500 }
    );
  }
}
