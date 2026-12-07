import { NextRequest, NextResponse } from "next/server";
import { generateCustomerOtp } from "@/lib/server/customerAuth";
import { sendCustomerOtpEmail } from "@/lib/server/emailNotifier";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const otp = await generateCustomerOtp(email);
    const log = await sendCustomerOtpEmail(email, otp);

    return NextResponse.json({
      sent: true,
      mode: log.providerStatus,
      // When RESEND_API_KEY is not configured (local sandbox), expose OTP hint for smooth testing
      sandboxOtpHint: log.providerStatus === "sandbox_logged" ? otp : undefined,
    });
  } catch {
    return NextResponse.json({ error: "Could not send verification code." }, { status: 500 });
  }
}
