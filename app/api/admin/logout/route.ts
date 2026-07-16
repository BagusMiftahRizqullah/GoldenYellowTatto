import { NextResponse } from "next/server";
import { getClearSessionCookieHeader } from "@/lib/auth";

export async function POST() {
  const cookie = getClearSessionCookieHeader();

  const response = NextResponse.json({ success: true });
  response.cookies.set(cookie.name, cookie.value, cookie.options);

  return response;
}
