import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "goldenyellowtattoo-admin-secret-2026"
);

const COOKIE_NAME = "admin_token";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect /adminGoldenYellowTattoo routes
  if (pathname.startsWith("/adminGoldenYellowTattoo")) {
    // Allow login page without auth
    if (pathname === "/adminGoldenYellowTattoo/login") {
      return NextResponse.next();
    }

    // Allow API login
    if (pathname === "/api/admin/login") {
      return NextResponse.next();
    }

    const token = request.cookies.get(COOKIE_NAME)?.value;
    if (!token) {
      const loginUrl = new URL(
        "/adminGoldenYellowTattoo/login",
        request.url
      );
      return NextResponse.redirect(loginUrl);
    }

    try {
      await jwtVerify(token, SECRET);
      return NextResponse.next();
    } catch {
      const loginUrl = new URL(
        "/adminGoldenYellowTattoo/login",
        request.url
      );
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/adminGoldenYellowTattoo/:path*", "/api/admin/:path*"],
};