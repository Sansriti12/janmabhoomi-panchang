import { NextResponse } from "next/server";
import { listCustomCalendarEvents } from "@/lib/server/cmsStore";

export async function GET() {
  const events = await listCustomCalendarEvents();
  return NextResponse.json({ events });
}
