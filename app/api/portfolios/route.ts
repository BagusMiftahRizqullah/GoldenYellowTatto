import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");
    const categoryId = searchParams.get("categoryId") || "";
    const categorySlug = searchParams.get("categorySlug") || "";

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
    const [items, total] = await Promise.all([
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
        skip,
        take: limit,
      }),
      prisma.portfolioItem.count({ where }),
    ]);

    // Ambil semua kategori untuk filter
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
      { success: false, error: "Gagal mengambil data portfolio" },
      { status: 500 }
    );
  }
}
