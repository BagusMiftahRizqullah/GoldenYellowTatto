import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const SECRET = new TextEncoder().encode(process.env.JWT_SECRET!);
const COOKIE_NAME = "admin_token";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Proteksi semua rute admin (kecuali halaman login & API login)
  if (pathname.startsWith("/adminGoldenYellowTattoo")) {
    if (
      pathname === "/adminGoldenYellowTattoo/login" ||
      pathname === "/api/admin/login"
    ) {
      return NextResponse.next();
    }

    const token = request.cookies.get(COOKIE_NAME)?.value;
    if (!token) {
      return NextResponse.redirect(
        new URL("/adminGoldenYellowTattoo/login", request.url)
      );
    }

    try {
      await jwtVerify(token, SECRET);
      return NextResponse.next();
    } catch {
      return NextResponse.redirect(
        new URL("/adminGoldenYellowTattoo/login", request.url)
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Semua request kecuali static assets
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|mp4|webm)).*)",
  ],
};