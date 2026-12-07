import crypto from "crypto";
import { NextRequest } from "next/server";
import { ensurePgSchema } from "@/lib/server/db";

export const CUSTOMER_COOKIE_NAME = "jbp_customer_session";

export interface CustomerSession {
  email: string;
  exp: number;
}

interface PendingOtp {
  code: string;
  exp: number;
}

const OTP_INIT_SQL = `
CREATE TABLE IF NOT EXISTS panchang_customer_otps (
  email       VARCHAR(160) PRIMARY KEY,
  otp_code    VARCHAR(12) NOT NULL,
  expires_at  TIMESTAMPTZ NOT NULL
);
`;

declare global {
  // eslint-disable-next-line no-var
  var __jbpCustomerOtps: Map<string, PendingOtp> | undefined;
  // eslint-disable-next-line no-var
  var __jbpOtpTableReady: boolean | undefined;
}

function getOtpMap() {
  if (!globalThis.__jbpCustomerOtps) {
    globalThis.__jbpCustomerOtps = new Map();
  }
  return globalThis.__jbpCustomerOtps;
}

async function ensureOtpTable() {
  const pool = await ensurePgSchema();
  if (!pool) return null;
  if (!globalThis.__jbpOtpTableReady) {
    await pool.query(OTP_INIT_SQL);
    globalThis.__jbpOtpTableReady = true;
  }
  return pool;
}

function getSecret() {
  return process.env.ADMIN_JWT_SECRET || "jbp_saurashtra_trust_customer_secret_2083";
}

export async function generateCustomerOtp(email: string): Promise<string> {
  const clean = email.trim().toLowerCase();
  const code = String(crypto.randomInt(100000, 999999));
  const expMs = Date.now() + 10 * 60 * 1000;

  const pool = await ensureOtpTable();
  if (pool) {
    await pool.query(
      `INSERT INTO panchang_customer_otps (email, otp_code, expires_at)
       VALUES ($1, $2, $3)
       ON CONFLICT (email) DO UPDATE SET
         otp_code = EXCLUDED.otp_code,
         expires_at = EXCLUDED.expires_at`,
      [clean, code, new Date(expMs).toISOString()]
    );
  } else {
    getOtpMap().set(clean, { code, exp: expMs });
  }
  return code;
}

export async function verifyCustomerOtp(email: string, code: string): Promise<boolean> {
  const clean = email.trim().toLowerCase();
  const cleanCode = code.trim();

  const pool = await ensureOtpTable();
  if (pool) {
    const res = await pool.query(
      "SELECT otp_code, expires_at FROM panchang_customer_otps WHERE email = $1 LIMIT 1",
      [clean]
    );
    if (res.rows.length === 0) return false;
    const row = res.rows[0];
    if (new Date(row.expires_at).getTime() < Date.now()) {
      await pool.query("DELETE FROM panchang_customer_otps WHERE email = $1", [clean]);
      return false;
    }
    if (row.otp_code !== cleanCode) return false;
    await pool.query("DELETE FROM panchang_customer_otps WHERE email = $1", [clean]);
    return true;
  }

  const record = getOtpMap().get(clean);
  if (!record || Date.now() > record.exp) return false;
  if (record.code !== cleanCode) return false;
  getOtpMap().delete(clean);
  return true;
}

export function signCustomerSession(email: string): string {
  const session: CustomerSession = {
    email: email.trim().toLowerCase(),
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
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
