import { NextResponse } from "next/server";
import { buildClearAuthCookie } from "@/lib/cookies";

export async function POST() {
  const response = NextResponse.json(
    { success: true, message: "Logged out successfully" },
    { status: 200 }
  );

  response.headers.set("Set-Cookie", buildClearAuthCookie());

  return response;
}
