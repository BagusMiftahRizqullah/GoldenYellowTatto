import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

function getSecret(): Uint8Array {
  const secret = (process.env.JWT_SECRET ?? "").trim();
  if (!secret) {
    throw new Error("JWT_SECRET environment variable is empty or unset");
  }
  const keyBytes = new TextEncoder().encode(secret);
  if (keyBytes.length === 0) {
    throw new Error("JWT_SECRET produced a zero-length key");
  }
  return keyBytes;
}

const COOKIE_NAME = "admin_token";
const MAX_AGE = 60 * 60 * 24; // 1 day

export interface AdminPayload {
  id: string;
  email: string;
  name: string;
  role: string;
}

// Cost bcrypt. bcryptjs berjalan murni di JavaScript sehingga tiap kenaikan
// satu angka menggandakan waktu cek password di setiap login: cost 12 butuh
// ~0,3 dtk di Mac M-series dan beberapa kali lipat di VPS. Cost 10 tetap di
// atas minimum rekomendasi OWASP; brute force online juga ditahan rate limit.
const BCRYPT_COST = 10;

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, BCRYPT_COST);
}

/**
 * true bila hash tersimpan memakai cost berbeda dari BCRYPT_COST, sehingga
 * perlu di-hash ulang setelah login berhasil (password asli hanya tersedia
 * saat itu).
 */
export function needsRehash(hash: string): boolean {
  try {
    return bcrypt.getRounds(hash) !== BCRYPT_COST;
  } catch {
    return false;
  }
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function signToken(payload: AdminPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1d")
    .sign(getSecret());
}

export async function verifyToken(token: string): Promise<AdminPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    return payload as unknown as AdminPayload;
  } catch {
    return null;
  }
}

export async function getSession(): Promise<AdminPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
}

/**
 * Guard untuk route handler admin. Mengembalikan respons 401 bila tidak ada
 * sesi valid, atau null bila boleh lanjut:
 *
 *   const unauthorized = await requireAdmin();
 *   if (unauthorized) return unauthorized;
 */
export async function requireAdmin(): Promise<NextResponse | null> {
  const session = await getSession();
  if (session) return null;
  return NextResponse.json(
    { success: false, error: "Unauthorized" },
    { status: 401 }
  );
}

export function getSessionCookieHeader(token: string): {
  name: string;
  value: string;
  options: {
    httpOnly: boolean;
    secure: boolean;
    sameSite: "strict" | "lax" | "none";
    maxAge: number;
    path: string;
  };
} {
  return {
    name: COOKIE_NAME,
    value: token,
    options: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: MAX_AGE,
      path: "/",
    },
  };
}

export function getClearSessionCookieHeader(): {
  name: string;
  value: string;
  options: {
    httpOnly: boolean;
    secure: boolean;
    sameSite: "strict" | "lax" | "none";
    maxAge: number;
    path: string;
  };
} {
  return {
    name: COOKIE_NAME,
    value: "",
    options: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 0,
      path: "/",
    },
  };
}
