import { NextResponse } from "next/server";
import { listCategories, listServices } from "@/lib/server/catalogStore";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [categories, services] = await Promise.all([
      listCategories(),
      listServices(),
    ]);
    return NextResponse.json({
      categories: categories.filter((c) => c.isActive),
      services,
    });
  } catch {
    return NextResponse.json({ categories: [], services: [] }, { status: 200 });
  }
}
