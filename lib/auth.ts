import "server-only";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/jwt";
import { AUTH_COOKIE_NAME } from "@/lib/cookies";

export interface SafeUser {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Get the currently authenticated user (server-side only) based on the
 * HttpOnly auth cookie. Returns null if not authenticated or the token
 * is invalid/expired, or the user no longer exists in MongoDB.
 */
export async function getCurrentUser(): Promise<SafeUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) return null;

  const payload = verifyToken(token);
  if (!payload) return null;

  try {
    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        avatar: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return user;
  } catch (error) {
    console.error("Error fetching current user from MongoDB:", error);
    return null;
  }
}

/**
 * Strip the password field from a Prisma user record before sending it
 * to the client.
 */
export function toSafeUser<T extends { password?: string }>(
  user: T
): Omit<T, "password"> {
  const safeUser = { ...user };
  delete safeUser.password;
  return safeUser;
}
