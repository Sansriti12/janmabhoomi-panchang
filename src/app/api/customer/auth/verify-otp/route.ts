import { NextRequest, NextResponse } from "next/server";
import {
  CUSTOMER_COOKIE_NAME,
  signCustomerSession,
  verifyCustomerOtp,
} from "@/lib/server/customerAuth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const otp = typeof body?.otp === "string" ? body.otp.trim() : "";

    if (!email || !otp || !(await verifyCustomerOtp(email, otp))) {
      return NextResponse.json({ error: "Invalid or expired 6-digit code." }, { status: 401 });
    }

    const token = signCustomerSession(email);
    const res = NextResponse.json({ authenticated: true, email });
    res.cookies.set(CUSTOMER_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Verification failed." }, { status: 400 });
  }
}
