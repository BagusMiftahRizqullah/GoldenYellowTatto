import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/** Public blog categories, including counts for published articles only. */
export async function GET() {
  try {
    const categories = await prisma.blogCategory.findMany({
      orderBy: { name: "asc" },
      include: {
        blogs: {
          where: { blog: { published: true } },
          select: { blogId: true },
        },
      },
    });

    return NextResponse.json({
      categories: categories.map(({ blogs, ...category }) => ({
        ...category,
        publishedBlogCount: blogs.length,
      })),
    });
  } catch (error) {
    console.error("Get public blog categories error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve blog category data" },
      { status: 500 },
    );
  }
}
