import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { ZodError } from "zod";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/validation";
import { signToken, getExpirySeconds } from "@/lib/jwt";
import { buildAuthCookie } from "@/lib/cookies";
import { toSafeUser } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = loginSchema.parse(body);

    const user = await prisma.user.findUnique({
      where: { email: data.email },
    });

    // Use a generic message so we don't leak whether the email exists.
    const invalidCredentials = () =>
      NextResponse.json(
        { success: false, message: "Invalid email or password" },
        { status: 401 }
      );

    if (!user) {
      return invalidCredentials();
    }

    const passwordMatches = await bcrypt.compare(data.password, user.password);

    if (!passwordMatches) {
      return invalidCredentials();
    }

    const token = signToken(
      { userId: user.id, email: user.email, role: user.role },
      data.rememberMe
    );

    const response = NextResponse.json(
      {
        success: true,
        message: "Logged in successfully",
        user: toSafeUser(user),
      },
      { status: 200 }
    );

    response.headers.set(
      "Set-Cookie",
      buildAuthCookie(token, { maxAge: getExpirySeconds(data.rememberMe) })
    );

    return response;
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          errors: error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    console.error("Login error:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
