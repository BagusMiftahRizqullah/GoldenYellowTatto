import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * GET /api/blogs/[slug] — Public blog detail.
 * Hanya mengembalikan blog yang published=true.
 */
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    const blog = await prisma.blog.findFirst({
      where: { slug, published: true },
      include: {
        author: { select: { name: true } },
        categories: { include: { blogCategory: true } },
      },
    });

    if (!blog) {
      return NextResponse.json(
        { error: "Blog tidak ditemukan" },
        { status: 404 }
      );
    }

    return NextResponse.json(blog);
  } catch (error) {
    console.error("Get public blog error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil data blog" },
      { status: 500 }
    );
  }
}