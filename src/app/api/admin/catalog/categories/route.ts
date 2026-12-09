import { NextRequest, NextResponse } from "next/server";
import { getAdminSessionFromRequest } from "@/lib/server/adminAuth";
import {
  deleteCategory,
  listCategories,
  upsertCategory,
} from "@/lib/server/catalogStore";

export async function GET(req: NextRequest) {
  if (!getAdminSessionFromRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const categories = await listCategories();
  return NextResponse.json({ categories });
}

export async function POST(req: NextRequest) {
  if (!getAdminSessionFromRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const {
      id,
      nameGu,
      nameEn,
      displayOrder = 1,
      isActive = true,
    } = body || {};

    if (!nameGu?.trim() || !nameEn?.trim()) {
      return NextResponse.json(
        { error: "Both Gujarati and English category names are required." },
        { status: 400 }
      );
    }

    const catId =
      (id && String(id).trim()) ||
      String(nameEn)
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "_")
        .replace(/^_|_$/g, "") ||
      `cat_${Date.now().toString(36)}`;

    const saved = await upsertCategory({
      id: catId,
      nameGu: String(nameGu),
      nameEn: String(nameEn),
      displayOrder: Number(displayOrder) || 1,
      isActive: Boolean(isActive),
    });

    return NextResponse.json({ category: saved }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to save category." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  return POST(req);
}

export async function DELETE(req: NextRequest) {
  if (!getAdminSessionFromRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Category id is required." }, { status: 400 });
  }
  const result = await deleteCategory(id);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }
  return NextResponse.json({ deleted: true });
}
