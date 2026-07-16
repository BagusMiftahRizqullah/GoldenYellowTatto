import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Daftar section yang valid (tanpa default data — semua dikelola admin dari editor)
const VALID_SECTIONS = new Set([
  "hero",
  "artists",
  "about",
  "portfolio",
  "page_portfolio",
  "achievements",
  "process",
  "consultation",
  "studio",
  "cta",
  "page_studio",
  "page_contact",
  "page_about",
  "page_blog",
  "faq",
  "stats",
]);

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ section: string }> }
) {
  try {
    const { section } = await params;

    // Validasi section
    if (!VALID_SECTIONS.has(section)) {
      return NextResponse.json(
        { error: "Section tidak ditemukan" },
        { status: 404 }
      );
    }

    const key = `landing_${section}`;
    const setting = await prisma.siteSetting.findUnique({ where: { key } });

    // Section "artists" selalu fetch dari database Artist
    if (section === "artists") {
      const artists = await prisma.artist.findMany({
        orderBy: { createdAt: "asc" },
      });
      const mappedArtists = artists.map((a) => ({
        ...a,
        photo: a.image,
        role: a.specialty,
      }));

      // Jika ada setting landing_artists, merge; jika tidak, kembalikan hanya artists
      if (setting) {
        const storedData = JSON.parse(setting.value);
        return NextResponse.json({ ...storedData, artists: mappedArtists });
      }
      return NextResponse.json({ artists: mappedArtists });
    }

    // Jika tidak ada data di database, kembalikan objek kosong
    if (!setting) {
      return NextResponse.json({});
    }

    // Kembalikan data dari database apa adanya
    return NextResponse.json(JSON.parse(setting.value));
  } catch (error) {
    console.error(`GET landing-page/${(await params).section} error:`, error);
    return NextResponse.json(
      { error: "Gagal mengambil data section" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ section: string }> }
) {
  try {
    const { section } = await params;

    // Validasi section
    if (!VALID_SECTIONS.has(section)) {
      return NextResponse.json(
        { error: "Section tidak ditemukan" },
        { status: 404 }
      );
    }

    const body = await request.json();
    const key = `landing_${section}`;

    // Simpan data apa adanya dari admin (tanpa merge dengan default)
    await prisma.siteSetting.upsert({
      where: { key },
      update: { value: JSON.stringify(body) },
      create: { key, value: JSON.stringify(body) },
    });

    return NextResponse.json({ success: true, data: body });
  } catch (error) {
    console.error(`PUT landing-page/${(await params).section} error:`, error);
    return NextResponse.json(
      { error: "Gagal menyimpan data section" },
      { status: 500 }
    );
  }
}