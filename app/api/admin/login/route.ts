import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  verifyPassword,
  signToken,
  getSessionCookieHeader,
  hashPassword,
  needsRehash,
} from "@/lib/auth";
import { checkRateLimit, getClientIP, resetRateLimit } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    // Rate limiting: maksimal 5 percobaan per 15 menit per IP
    const clientIP = getClientIP(req);
    const rateLimit = checkRateLimit(clientIP, {
      maxAttempts: 5,
      windowMs: 15 * 60 * 1000, // 15 menit
    });

    if (!rateLimit.allowed) {
      const retryAfterSeconds = Math.ceil(
        (rateLimit.resetAt - Date.now()) / 1000
      );
      return NextResponse.json(
        {
          error: `Too many login attempts. Try again in ${retryAfterSeconds} seconds.`,
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(retryAfterSeconds),
          },
        }
      );
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return NextResponse.json(
        { error: "Incorrect email or password" },
        { status: 401 }
      );
    }

    const isValid = await verifyPassword(password, user.password);
    if (!isValid) {
      return NextResponse.json(
        { error: "Incorrect email or password" },
        { status: 401 }
      );
    }

    resetRateLimit(clientIP);

    // Upgrade hash lama (cost 12) ke cost saat ini tanpa menahan respons login.
    if (needsRehash(user.password)) {
      void hashPassword(password)
        .then((hash) =>
          prisma.user.update({ where: { id: user.id }, data: { password: hash } })
        )
        .catch((error) => console.error("Rehash password gagal:", error));
    }

    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const token = await signToken({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    const cookie = getSessionCookieHeader(token);

    const response = NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      expiresAt: expiresAt.toISOString(),
    });

    response.cookies.set(cookie.name, cookie.value, cookie.options);

    return response;
  } catch (error) {
    console.error("Login error:", error);
    console.error("Login error stack:", error instanceof Error ? error.stack : "No stack");
    return NextResponse.json(
      { error: "An error occurred server" },
      { status: 500 }
    );
  }
}
