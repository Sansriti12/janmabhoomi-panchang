import { NextRequest, NextResponse } from "next/server";
import { getAdminSessionFromRequest } from "@/lib/server/adminAuth";
import {
  deleteCustomCalendarEvent,
  listCustomCalendarEvents,
  upsertCustomCalendarEvent,
} from "@/lib/server/cmsStore";

export async function GET(req: NextRequest) {
  if (!getAdminSessionFromRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const events = await listCustomCalendarEvents();
  return NextResponse.json({ events });
}

export async function POST(req: NextRequest) {
  if (!getAdminSessionFromRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const { eventDate, titleGu, titleEn, tithiGu = "", tithiEn = "", tag = "festival" } = body || {};
    if (!eventDate || !titleGu?.trim() || !titleEn?.trim()) {
      return NextResponse.json(
        { error: "Date, Gujarati title, and English title are required." },
        { status: 400 }
      );
    }
    const created = await upsertCustomCalendarEvent({
      eventDate,
      titleGu: titleGu.trim(),
      titleEn: titleEn.trim(),
      tithiGu: tithiGu.trim(),
      tithiEn: tithiEn.trim(),
      tag,
    });
    return NextResponse.json({ event: created }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to save calendar event." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!getAdminSessionFromRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing event id" }, { status: 400 });
  await deleteCustomCalendarEvent(id);
  return NextResponse.json({ deleted: true });
}
