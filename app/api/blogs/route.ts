import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { toPublicProxyUrl } from "@/lib/media-utils";

/**
 * GET /api/blogs — Public blog list.
 * Hanya mengembalikan blog yang published=true.
 * Semua coverImage dikonversi ke proxy URL publik.
 */
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const search = searchParams.get("search") || "";

    const where: Record<string, unknown> = { published: true };

    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { excerpt: { contains: search, mode: "insensitive" } },
      ];
    }

    const [blogs, total] = await Promise.all([
      prisma.blog.findMany({
        where,
        include: {
          author: { select: { name: true } },
          categories: { include: { blogCategory: true } },
        },
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.blog.count({ where }),
    ]);

    // Konversi coverImage ke proxy URL publik
    const blogsWithProxy = blogs.map((blog) => ({
      ...blog,
      coverImage: toPublicProxyUrl(blog.coverImage),
    }));

    return NextResponse.json({
      blogs: blogsWithProxy,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("Get public blogs error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve blog data" },
      { status: 500 }
    );
  }
}
