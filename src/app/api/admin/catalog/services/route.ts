import { NextRequest, NextResponse } from "next/server";
import { getAdminSessionFromRequest } from "@/lib/server/adminAuth";
import {
  deleteService,
  listCategories,
  listServices,
  upsertService,
} from "@/lib/server/catalogStore";

export async function GET(req: NextRequest) {
  if (!getAdminSessionFromRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const [services, categories] = await Promise.all([
    listServices(),
    listCategories(),
  ]);
  return NextResponse.json({ services, categories });
}

export async function POST(req: NextRequest) {
  if (!getAdminSessionFromRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const {
      id,
      categoryId,
      nameGu,
      nameEn,
      rateInr,
      displayOrder = 1,
      isActive = true,
    } = body || {};

    if (!categoryId?.trim() || !nameGu?.trim() || !nameEn?.trim()) {
      return NextResponse.json(
        { error: "Category, Gujarati Name, and English Name are required." },
        { status: 400 }
      );
    }
    const numericRate = Number(rateInr);
    if (!Number.isFinite(numericRate) || numericRate < 0) {
      return NextResponse.json(
        { error: "Please enter a valid rate in INR." },
        { status: 400 }
      );
    }

    const serviceId =
      (id && String(id).trim()) ||
      `svc_${Date.now().toString(36)}`;

    const saved = await upsertService({
      id: serviceId,
      categoryId: String(categoryId),
      nameGu: String(nameGu),
      nameEn: String(nameEn),
      rateInr: numericRate,
      displayOrder: Number(displayOrder) || 1,
      isActive: Boolean(isActive),
    });

    return NextResponse.json({ service: saved }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to save service." },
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
    return NextResponse.json({ error: "Service id is required." }, { status: 400 });
  }
  await deleteService(id);
  return NextResponse.json({ deleted: true });
}
