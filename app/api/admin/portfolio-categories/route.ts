import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET: Ambil semua kategori portofolio
export async function GET() {
  try {
    const categories = await prisma.portfolioCategory.findMany({
      orderBy: { name: "asc" },
      include: { _count: { select: { portfolioItems: true } } },
    });
    return NextResponse.json({ categories });
  } catch (error) {
    console.error("Get portfolio categories error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil data kategori portofolio" },
      { status: 500 }
    );
  }
}

// POST: Tambah kategori portofolio baru
export async function POST(req: NextRequest) {
  try {
    const { name, slug } = await req.json();
    if (!name) {
      return NextResponse.json({ error: "Nama kategori wajib diisi" }, { status: 400 });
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
        { error: `Duplikat: ${target} sudah digunakan` },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Gagal membuat kategori portofolio" },
      { status: 500 }
    );
  }
}

// PUT: Edit kategori portofolio
export async function PUT(req: NextRequest) {
  try {
    const { id, name, slug } = await req.json();
    if (!id || !name) {
      return NextResponse.json(
        { error: "ID dan nama wajib diisi" },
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
        { error: "Kategori tidak ditemukan" },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { error: "Gagal mengupdate kategori portofolio" },
      { status: 500 }
    );
  }
}

// DELETE: Hapus kategori portofolio
export async function DELETE(req: NextRequest) {
  try {
    const { id } = await req.json();
    if (!id) {
      return NextResponse.json({ error: "ID kategori wajib diisi" }, { status: 400 });
    }

    await prisma.portfolioCategory.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete portfolio category error:", error);
    const err = error as { code?: string };
    if (err.code === "P2025") {
      return NextResponse.json(
        { error: "Kategori tidak ditemukan" },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { error: "Gagal menghapus kategori portofolio" },
      { status: 500 }
    );
  }
}