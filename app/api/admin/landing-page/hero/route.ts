import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const HERO_KEY = "landing_hero";

export async function GET() {
  try {
    const setting = await prisma.siteSetting.findUnique({
      where: { key: HERO_KEY },
    });

    // Jika tidak ada data di database, kembalikan objek kosong
    if (!setting) {
      return NextResponse.json({});
    }

    return NextResponse.json(JSON.parse(setting.value));
  } catch (error) {
    console.error("GET landing-page/hero error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil data hero section" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();

    // Simpan data apa adanya dari admin (tanpa merge dengan default)
    await prisma.siteSetting.upsert({
      where: { key: HERO_KEY },
      update: { value: JSON.stringify(body) },
      create: { key: HERO_KEY, value: JSON.stringify(body) },
    });

    return NextResponse.json({ success: true, data: body });
  } catch (error) {
    console.error("PUT landing-page/hero error:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan data hero section" },
      { status: 500 }
    );
  }
}