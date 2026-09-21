import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { landingDefaults as defaultData } from "@/lib/landing-defaults";
import { normalizeStoredMedia } from "@/lib/media-normalize";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ section: string }> }
) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const { section } = await params;

    if (!defaultData[section]) {
      return NextResponse.json(
        { error: "Section not found" },
        { status: 404 }
      );
    }

    const key = `landing_${section}`;
    const setting = await prisma.siteSetting.findUnique({ where: { key } });

    const baseData = setting
      ? { ...defaultData[section], ...JSON.parse(setting.value) }
      : defaultData[section];

    // Jika section "artists", ambil data artis dari database
    if (section === "artists") {
      const artists = await prisma.artist.findMany({
        orderBy: { createdAt: "asc" },
      });

      const mappedArtists = artists.map((a) => ({
        ...a,
        photo: a.image,       // Alias for components that use "photo"
        role: a.specialty,    // Alias for components that use "role"
      }));

      return NextResponse.json({
        ...baseData,
        artists: mappedArtists,
      });
    }

    return NextResponse.json(baseData);
  } catch (error) {
    console.error(`GET landing-page/[section] error:`, error);
    const { section } = await params;
    return NextResponse.json(defaultData[section] || {});
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ section: string }> }
) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const { section } = await params;

    if (!defaultData[section]) {
      return NextResponse.json(
        { error: "Section not found" },
        { status: 404 }
      );
    }

    // URL media disimpan sebagai path proxy agar tidak ikut kedaluwarsa
    // bersama tanda tangan presigned MinIO.
    const body = normalizeStoredMedia(await request.json());
    const key = `landing_${section}`;
    const merged = { ...defaultData[section], ...body };

    await prisma.siteSetting.upsert({
      where: { key },
      update: { value: JSON.stringify(merged) },
      create: { key, value: JSON.stringify(merged) },
    });

    revalidatePath("/", "layout");

    return NextResponse.json({ success: true, data: merged });
  } catch (error) {
    console.error(`PUT landing-page/[section] error:`, error);
    return NextResponse.json(
      { error: "Failed to save data section" },
      { status: 500 }
    );
  }
}
