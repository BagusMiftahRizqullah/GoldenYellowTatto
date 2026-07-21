import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const SECRET = new TextEncoder().encode(process.env.JWT_SECRET!);
const COOKIE_NAME = "admin_token";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hostname = request.headers.get("host") || "";
  const url = request.nextUrl.clone();

  // 🔀 Redirect 301: www + HTTPS kanonis
  // http://goldenyellowtattoo.com     → https://www.goldenyellowtattoo.com
  // https://goldenyellowtattoo.com    → https://www.goldenyellowtattoo.com
  // http://www.goldenyellowtattoo.com → https://www.goldenyellowtattoo.com
  const needsWww = !hostname.startsWith("www.");
  const needsHttps = url.protocol === "http:";

  if (needsWww || needsHttps) {
    url.host = "www.goldenyellowtattoo.com";
    url.protocol = "https:";
    return NextResponse.redirect(url, 301);
  }

  // Protect /adminGoldenYellowTattoo routes
  if (pathname.startsWith("/adminGoldenYellowTattoo")) {
    if (pathname === "/adminGoldenYellowTattoo/login") {
      return NextResponse.next();
    }
    if (pathname === "/api/admin/login") {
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