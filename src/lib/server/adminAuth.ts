import crypto from "crypto";
import { NextRequest } from "next/server";

export type StaffRole = "ADMIN";

export interface StaffSession {
  email: string;
  name: string;
  role: StaffRole;
  exp: number;
}

export const ADMIN_COOKIE_NAME = "jbp_admin_session";

function getAdminEmail(): string {
  return (process.env.ADMIN_EMAIL || "admin@janmabhoomi.in").trim().toLowerCase();
}

function getAdminPin(): string {
  return (process.env.ADMIN_ACCESS_PIN || "2083").trim();
}

function getJwtSecret(): string {
  return process.env.ADMIN_JWT_SECRET || "jbp_saurashtra_trust_admin_secret_2083";
}

export function authenticateStaffCredentials(
  email: string,
  pinOrPassword: string
): StaffSession | null {
  const cleanEmail = email.trim().toLowerCase();
  const cleanPin = pinOrPassword.trim();
  const configuredEmail = getAdminEmail();
  const configuredPin = getAdminPin();

  if (cleanPin !== configuredPin) return null;
  if (cleanEmail && cleanEmail !== configuredEmail) return null;

  return {
    email: configuredEmail,
    name: "Janmabhoomi Panchang Admin",
    role: "ADMIN",
    exp: Date.now() + 12 * 60 * 60 * 1000,
  };
}

export function signSessionToken(session: StaffSession): string {
  const payload = Buffer.from(JSON.stringify(session), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getJwtSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): StaffSession | null {
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;

  const expected = crypto
    .createHmac("sha256", getJwtSecret())
    .update(payload)
    .digest("base64url");

  try {
    if (!crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(sig))) {
      return null;
    }
    const parsed: StaffSession = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    );
    if (!parsed.exp || Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function getAdminSessionFromRequest(req: NextRequest): StaffSession | null {
  const cookieToken = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const fromCookie = verifySessionToken(cookieToken);
  if (fromCookie) return fromCookie;

  const pinHeader = req.headers.get("x-admin-pin");
  if (pinHeader) {
    return authenticateStaffCredentials("", pinHeader);
  }
  return null;
}
