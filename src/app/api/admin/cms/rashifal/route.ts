import { NextRequest, NextResponse } from "next/server";
import { getAdminSessionFromRequest } from "@/lib/server/adminAuth";
import { getMergedRashifalSigns, saveRashifalOverride } from "@/lib/server/cmsStore";

export async function GET(req: NextRequest) {
  if (!getAdminSessionFromRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const signs = await getMergedRashifalSigns();
  return NextResponse.json({ signs });
}

export async function PATCH(req: NextRequest) {
  if (!getAdminSessionFromRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    if (!body?.signSlug) {
      return NextResponse.json({ error: "signSlug is required." }, { status: 400 });
    }
    const saved = await saveRashifalOverride({
      signSlug: body.signSlug,
      dailyGu: body.dailyGu || "",
      dailyEn: body.dailyEn || "",
      weeklyGu: body.weeklyGu || "",
      weeklyEn: body.weeklyEn || "",
      yearlyGu: body.yearlyGu || "",
      yearlyEn: body.yearlyEn || "",
      luckyColorGu: body.luckyColorGu || "",
      luckyColorEn: body.luckyColorEn || "",
      luckyNumber: String(body.luckyNumber || ""),
    });
    return NextResponse.json({ saved });
  } catch {
    return NextResponse.json({ error: "Failed to update Rashifal." }, { status: 500 });
  }
}
