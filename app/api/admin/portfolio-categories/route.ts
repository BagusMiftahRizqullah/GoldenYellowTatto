import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// GET: Ambil semua category portfolio
export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const categories = await prisma.portfolioCategory.findMany({
      orderBy: { name: "asc" },
      include: { _count: { select: { portfolioItems: true } } },
    });
    return NextResponse.json({ categories });
  } catch (error) {
    console.error("Get portfolio categories error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve portfolio category data" },
      { status: 500 }
    );
  }
}

// POST: Add category portfolio baru
export async function POST(req: NextRequest) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const { name, slug } = await req.json();
    if (!name) {
      return NextResponse.json({ error: "Category name is required" }, { status: 400 });
    }

    const category = await prisma.portfolioCategory.create({
      data: { name, slug: slug || name.toLowerCase().replace(/\s+/g, "-") },
    });
    return NextResponse.json({ category }, { status: 201 });
  } catch (error) {
    console.error("Create portfolio category error:", error);
    const err = error as { code?: string; meta?: { target?: string[] } };
    if (err.code === "P2002") {
      const target = err.meta?.target?.join(", ") || "field";
      return NextResponse.json(
        { error: `Duplicate: ${target} is already in use` },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Failed to create the portfolio category" },
      { status: 500 }
    );
  }
}

// PUT: Edit category portfolio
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

    const category = await prisma.portfolioCategory.update({
      where: { id },
      data: { name, ...(slug ? { slug } : {}) },
    });
    return NextResponse.json({ category });
  } catch (error) {
    console.error("Update portfolio category error:", error);
    const err = error as { code?: string };
    if (err.code === "P2025") {
      return NextResponse.json(
        { error: "Category not found" },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { error: "Failed to update the portfolio category" },
      { status: 500 }
    );
  }
}

// DELETE: Delete category portfolio
export async function DELETE(req: NextRequest) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const { id } = await req.json();
    if (!id) {
      return NextResponse.json({ error: "Category ID is required" }, { status: 400 });
    }

    await prisma.portfolioCategory.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete portfolio category error:", error);
    const err = error as { code?: string };
    if (err.code === "P2025") {
      return NextResponse.json(
        { error: "Category not found" },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { error: "Failed to delete the portfolio category" },
      { status: 500 }
    );
  }
}
