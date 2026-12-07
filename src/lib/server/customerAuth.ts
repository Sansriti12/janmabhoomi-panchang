import crypto from "crypto";
import { NextRequest } from "next/server";

export const CUSTOMER_COOKIE_NAME = "jbp_customer_session";

export interface CustomerSession {
  email: string;
  exp: number;
}

interface PendingOtp {
  code: string;
  exp: number;
}

declare global {
  // eslint-disable-next-line no-var
  var __jbpCustomerOtps: Map<string, PendingOtp> | undefined;
}

function getOtpMap() {
  if (!globalThis.__jbpCustomerOtps) {
    globalThis.__jbpCustomerOtps = new Map();
  }
  return globalThis.__jbpCustomerOtps;
}

function getSecret() {
  return process.env.ADMIN_JWT_SECRET || "jbp_saurashtra_trust_customer_secret_2083";
}

export function generateCustomerOtp(email: string): string {
  const clean = email.trim().toLowerCase();
  const code = String(crypto.randomInt(100000, 999999));
  getOtpMap().set(clean, { code, exp: Date.now() + 10 * 60 * 1000 });
  return code;
}

export function verifyCustomerOtp(email: string, code: string): boolean {
  const clean = email.trim().toLowerCase();
  const record = getOtpMap().get(clean);
  if (!record || Date.now() > record.exp) return false;
  if (record.code !== code.trim()) return false;
  getOtpMap().delete(clean);
  return true;
}

export function signCustomerSession(email: string): string {
  const session: CustomerSession = {
    email: email.trim().toLowerCase(),
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
  };
  const payload = Buffer.from(JSON.stringify(session), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", getSecret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function getCustomerSession(req: NextRequest): CustomerSession | null {
  const token = req.cookies.get(CUSTOMER_COOKIE_NAME)?.value;
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = crypto.createHmac("sha256", getSecret()).update(payload).digest("base64url");
  try {
    if (!crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(sig))) return null;
    const parsed: CustomerSession = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    );
    if (!parsed.exp || Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}
