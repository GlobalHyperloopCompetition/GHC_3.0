import type { CookieOptions, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";

const cookieName = "ghc_session";

export interface SessionUser {
  email: string;
  name: string;
  picture: string;
  uid: string;
}

export function sessionCookieOptions(): CookieOptions {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 30 * 24 * 60 * 60 * 1000,
    path: "/",
  };
}

export function createSessionToken(user: SessionUser): string {
  const secret = process.env.NEXTAUTH_SECRET;
  if (!secret) {
    throw new Error("NEXTAUTH_SECRET is not configured.");
  }
  return jwt.sign(user, secret, { expiresIn: "30d" });
}

export function readSessionToken(req: Request): SessionUser | null {
  const secret = process.env.NEXTAUTH_SECRET;
  const token = req.cookies[cookieName];
  if (!secret || typeof token !== "string") {
    return null;
  }

  try {
    return jwt.verify(token, secret) as SessionUser;
  } catch {
    return null;
  }
}

export function setSession(res: Response, user: SessionUser): void {
  res.cookie(cookieName, createSessionToken(user), sessionCookieOptions());
}

export function clearSession(res: Response): void {
  res.clearCookie(cookieName, sessionCookieOptions());
}

export function googleClient(): OAuth2Client {
  return new OAuth2Client({
    clientId: process.env.GOOGLE_ID,
    clientSecret: process.env.GOOGLE_SECRET,
  });
}
