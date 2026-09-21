import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// GET: Ambil semua blog category
export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const blogCategories = await prisma.blogCategory.findMany({
      orderBy: { name: "asc" },
      include: { _count: { select: { blogs: true } } },
    });
    return NextResponse.json({ categories: blogCategories });
  } catch (error) {
    console.error("Get blog categories error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve blog category data" },
      { status: 500 }
    );
  }
}

// POST: Add blog category baru
export async function POST(req: NextRequest) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const { name, slug } = await req.json();
    if (!name) {
      return NextResponse.json({ error: "Blog category name is required" }, { status: 400 });
    }

    const blogCategory = await prisma.blogCategory.create({
      data: { name, slug: slug || name.toLowerCase().replace(/\s+/g, "-") },
    });
    return NextResponse.json({ blogCategory }, { status: 201 });
  } catch (error) {
    console.error("Create blog category error:", error);
    return NextResponse.json(
      { error: "Failed to create the blog category" },
      { status: 500 }
    );
  }
}

// PUT: Edit blog category
export async function PUT(req: NextRequest) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const { id, name, slug } = await req.json();
    if (!id || !name) {
      return NextResponse.json(
        { error: "ID and name are required" },
        { status: 400 }
      );
    }

    const blogCategory = await prisma.blogCategory.update({
      where: { id },
      data: { name, ...(slug ? { slug } : {}) },
    });
    return NextResponse.json({ blogCategory });
  } catch (error) {
    console.error("Update blog category error:", error);
    return NextResponse.json(
      { error: "Failed to update the blog category" },
      { status: 500 }
    );
  }
}

// DELETE: Delete blog category
export async function DELETE(req: NextRequest) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const { id } = await req.json();
    if (!id) {
      return NextResponse.json({ error: "Blog category ID is required" }, { status: 400 });
    }

    await prisma.blogCategory.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete blog category error:", error);
    return NextResponse.json(
      { error: "Failed to delete the blog category" },
      { status: 500 }
    );
  }
}
