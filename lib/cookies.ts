import { serialize, parse } from "cookie";
import { NextRequest } from "next/server";

export const AUTH_COOKIE_NAME = "auth_token";

interface CookieOptions {
  maxAge?: number;
}

/**
 * Build a Set-Cookie header string for the auth token.
 * HttpOnly + Secure (in production) + SameSite=Lax.
 */
export function buildAuthCookie(token: string, options: CookieOptions = {}): string {
  return serialize(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: options.maxAge ?? 60 * 60 * 24, // default 1 day
  });
}

/**
 * Build a Set-Cookie header string that clears the auth token cookie.
 */
export function buildClearAuthCookie(): string {
  return serialize(AUTH_COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

/**
 * Read the auth token from an incoming NextRequest's cookies.
 */
export function getTokenFromRequest(request: NextRequest): string | null {
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  return token ?? null;
}

/**
 * Read the auth token from a raw Cookie header string (useful outside NextRequest).
 */
export function getTokenFromCookieHeader(cookieHeader: string | null): string | null {
  if (!cookieHeader) return null;
  const parsed = parse(cookieHeader);
  return parsed[AUTH_COOKIE_NAME] ?? null;
}
