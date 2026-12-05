import { NextResponse } from "next/server";
import { getMergedRashifalSigns } from "@/lib/server/cmsStore";

export async function GET() {
  const signs = await getMergedRashifalSigns();
  return NextResponse.json({ signs });
}
