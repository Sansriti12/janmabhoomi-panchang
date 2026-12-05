import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  authenticateStaffCredentials,
  signSessionToken,
} from "@/lib/server/adminAuth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = typeof body?.email === "string" ? body.email : "";
    const pin = typeof body?.pin === "string" ? body.pin : "";

    const session = authenticateStaffCredentials(email, pin);
    if (!session) {
      return NextResponse.json(
        { error: "Invalid staff email or PIN." },
        { status: 401 }
      );
    }

    const token = signSessionToken(session);
    const res = NextResponse.json({ authenticated: true, staff: session });
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 12 * 60 * 60,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Login failed." }, { status: 400 });
  }
}
