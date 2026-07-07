import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET: Ambil semua blog kategori
export async function GET() {
  try {
    const blogCategories = await prisma.blogCategory.findMany({
      orderBy: { name: "asc" },
      include: { _count: { select: { blogs: true } } },
    });
    return NextResponse.json({ categories: blogCategories });
  } catch (error) {
    console.error("Get blog categories error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil data blog kategori" },
      { status: 500 }
    );
  }
}

// POST: Tambah blog kategori baru
export async function POST(req: NextRequest) {
  try {
    const { name, slug } = await req.json();
    if (!name) {
      return NextResponse.json({ error: "Nama blog kategori wajib diisi" }, { status: 400 });
    }

    const blogCategory = await prisma.blogCategory.create({
      data: { name, slug: slug || name.toLowerCase().replace(/\s+/g, "-") },
    });
    return NextResponse.json({ blogCategory }, { status: 201 });
  } catch (error) {
    console.error("Create blog category error:", error);
    return NextResponse.json(
      { error: "Gagal membuat blog kategori" },
      { status: 500 }
    );
  }
}

// PUT: Edit blog kategori
export async function PUT(req: NextRequest) {
  try {
    const { id, name, slug } = await req.json();
    if (!id || !name) {
      return NextResponse.json(
        { error: "ID dan nama wajib diisi" },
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
      { error: "Gagal mengupdate blog kategori" },
      { status: 500 }
    );
  }
}

// DELETE: Hapus blog kategori
export async function DELETE(req: NextRequest) {
  try {
    const { id } = await req.json();
    if (!id) {
      return NextResponse.json({ error: "ID blog kategori wajib diisi" }, { status: 400 });
    }

    await prisma.blogCategory.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete blog category error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus blog kategori" },
      { status: 500 }
    );
  }
}