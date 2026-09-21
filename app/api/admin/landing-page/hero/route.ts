import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { landingDefaults } from "@/lib/landing-defaults";
import { normalizeStoredMedia } from "@/lib/media-normalize";

const HERO_KEY = "landing_hero";

const defaultHero = landingDefaults.hero;

export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const setting = await prisma.siteSetting.findUnique({
      where: { key: HERO_KEY },
    });

    if (!setting) {
      return NextResponse.json(defaultHero);
    }

    return NextResponse.json({ ...defaultHero, ...JSON.parse(setting.value) });
  } catch (error) {
    console.error("GET landing-page/hero error:", error);
    return NextResponse.json(defaultHero);
  }
}

export async function PUT(request: NextRequest) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    // URL media disimpan sebagai path proxy agar tidak ikut kedaluwarsa
    // bersama tanda tangan presigned MinIO.
    const body = normalizeStoredMedia(await request.json());

    const merged = { ...defaultHero, ...body };

    await prisma.siteSetting.upsert({
      where: { key: HERO_KEY },
      update: { value: JSON.stringify(merged) },
      create: { key: HERO_KEY, value: JSON.stringify(merged) },
    });

    return NextResponse.json({ success: true, data: merged });
  } catch (error) {
    console.error("PUT landing-page/hero error:", error);
    return NextResponse.json(
      { error: "Failed to save data hero section" },
      { status: 500 }
    );
  }
}
