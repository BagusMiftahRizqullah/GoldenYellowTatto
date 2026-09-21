import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const SECRET = new TextEncoder().encode(process.env.JWT_SECRET!);
const COOKIE_NAME = "admin_token";

// Path admin yang boleh diakses tanpa sesi.
const PUBLIC_ADMIN_PATHS = new Set([
  "/adminGoldenYellowTattoo/login",
  "/api/admin/login",
  "/api/admin/logout",
]);

async function isValidToken(token: string): Promise<boolean> {
  try {
    await jwtVerify(token, SECRET);
    return true;
  } catch {
    return false;
  }
}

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

  // Proteksi panel admin: halaman /adminGoldenYellowTattoo/* dan API /api/admin/*.
  // Route handler juga memeriksa sesi (lib/auth.ts); ini lapisan pertama agar
  // route yang lupa memeriksa tidak otomatis terbuka ke publik.
  const isAdminPage = pathname.startsWith("/adminGoldenYellowTattoo");
  const isAdminApi = pathname.startsWith("/api/admin/");

  if (isAdminPage || isAdminApi) {
    if (PUBLIC_ADMIN_PATHS.has(pathname)) {
      return NextResponse.next();
    }

    const token = request.cookies.get(COOKIE_NAME)?.value;
    const isValid = token ? await isValidToken(token) : false;
    if (isValid) {
      return NextResponse.next();
    }

    if (isAdminApi) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }
    return NextResponse.redirect(
      new URL("/adminGoldenYellowTattoo/login", request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Semua request kecuali static assets
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|mp4|webm)).*)",
    // API admin selalu lewat proxy, termasuk path berakhiran ekstensi gambar
    // (mis. /api/admin/media/proxy/x.webp) yang dikecualikan pola di atas.
    "/api/admin/:path*",
  ],
};
