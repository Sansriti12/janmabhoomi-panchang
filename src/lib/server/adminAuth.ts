import crypto from "crypto";
import { NextRequest } from "next/server";

export type StaffRole = "ADMIN" | "JYOTISH_SCHOLAR" | "DISPATCH_STAFF";

export interface StaffSession {
  email: string;
  name: string;
  role: StaffRole;
  exp: number;
}

export const ADMIN_COOKIE_NAME = "jbp_admin_session";

const STAFF_DIRECTORY: Array<{
  email: string;
  name: string;
  role: StaffRole;
  defaultPin: string;
}> = [
  {
    email: "admin@janmabhoomi.in",
    name: "Panchang Chief Admin",
    role: "ADMIN",
    defaultPin: process.env.ADMIN_ACCESS_PIN || "2083",
  },
  {
    email: "jyotish@janmabhoomi.in",
    name: "Pandit Shastri (Jyotish Vidwan)",
    role: "JYOTISH_SCHOLAR",
    defaultPin: "2084",
  },
  {
    email: "dispatch@janmabhoomi.in",
    name: "Fort Office Dispatch Desk",
    role: "DISPATCH_STAFF",
    defaultPin: "2085",
  },
];

function getJwtSecret(): string {
  return process.env.ADMIN_JWT_SECRET || "jbp_saurashtra_trust_admin_secret_2083";
}

export function authenticateStaffCredentials(
  email: string,
  pinOrPassword: string
): StaffSession | null {
  const cleanEmail = email.trim().toLowerCase();
  const cleanPin = pinOrPassword.trim();

  // Match by email + pin, OR allow quick PIN-only login for Chief Admin
  const match = STAFF_DIRECTORY.find(
    (u) =>
      (u.email === cleanEmail && u.defaultPin === cleanPin) ||
      (!cleanEmail && u.role === "ADMIN" && u.defaultPin === cleanPin)
  );
  if (!match) return null;

  return {
    email: match.email,
    name: match.name,
    role: match.role,
    exp: Date.now() + 12 * 60 * 60 * 1000, // 12 hours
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

  // Backwards-compatible PIN header for automated API tests
  const pinHeader = req.headers.get("x-admin-pin");
  if (pinHeader) {
    return authenticateStaffCredentials("", pinHeader);
  }
  return null;
}
