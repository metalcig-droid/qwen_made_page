import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sign } from "@/lib/auth";
import axios from "axios";

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const GOOGLE_REDIRECT_URI = `${process.env.NEXTAUTH_URL || "http://localhost:3000"}/api/auth/callback`;

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get("code");

  if (!code) {
    return NextResponse.redirect("/");
  }

  try {
    // Exchange code for tokens
    const tokenResponse = await axios.post(
      "https://oauth2.googleapis.com/token",
      new URLSearchParams({
        client_id: GOOGLE_CLIENT_ID || "",
        client_secret: GOOGLE_CLIENT_SECRET || "",
        code,
        redirect_uri: GOOGLE_REDIRECT_URI,
        grant_type: "authorization_code",
      }),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    const { id_token } = tokenResponse.data;

    // Get user info from id_token
    const userInfoResponse = await axios.get(
      `https://www.googleapis.com/oauth2/v3/userinfo?id_token=${id_token}`
    );

    const { email, name, picture, sub: googleId } = userInfoResponse.data;

    // Find or create user
    let user = await prisma.user.findUnique({
      where: { email },
      include: { accounts: true },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          email,
          name,
          image: picture,
          minutesTotal: 1000, // 무료 1000 분 제공
          subscription: "FREE",
        },
      });
    }

    // Update or create account
    const existingAccount = await prisma.account.findUnique({
      where: {
        provider_providerAccountId: {
          provider: "google",
          providerAccountId: googleId,
        },
      },
    });

    if (!existingAccount) {
      await prisma.account.create({
        data: {
          userId: user.id,
          type: "oauth",
          provider: "google",
          providerAccountId: googleId,
          access_token: tokenResponse.data.access_token,
          refresh_token: tokenResponse.data.refresh_token,
          expires_at: tokenResponse.data.expires_in,
          token_type: "Bearer",
          scope: "openid email profile",
          id_token,
        },
      });
    } else {
      // Update tokens
      await prisma.account.update({
        where: { id: existingAccount.id },
        data: {
          access_token: tokenResponse.data.access_token,
          refresh_token: tokenResponse.data.refresh_token,
          expires_at: tokenResponse.data.expires_in,
          id_token,
        },
      });
    }

    // Create session
    const session = await sign({
      userId: user.id,
      email: user.email,
      name: user.name,
      image: user.image,
    });

    const response = NextResponse.redirect("/dashboard");
    response.cookies.set("session", session, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Google OAuth error:", error);
    return NextResponse.redirect("/?error=auth_failed");
  }
}
