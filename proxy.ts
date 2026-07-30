import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const SECRET = new TextEncoder().encode(process.env.JWT_SECRET!);
const COOKIE_NAME = "admin_token";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const host = request.headers.get("host")?.split(":")[0].toLowerCase();
  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0].trim();
  const normalizedPathname = pathname.replace(/\/{2,}/g, "/");
  const isProductionHost = host === "goldenyellowtattoo.com" || host === "www.goldenyellowtattoo.com";

  if (
    isProductionHost &&
    (host !== "goldenyellowtattoo.com" || forwardedProto === "http" || normalizedPathname !== pathname)
  ) {
    const destination = new URL(request.url);
    destination.protocol = "https:";
    destination.host = "goldenyellowtattoo.com";
    destination.pathname = normalizedPathname;
    return NextResponse.redirect(destination, 308);
  }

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
