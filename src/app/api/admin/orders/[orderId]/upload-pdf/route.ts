import fs from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import {
  findOrderById,
  REPORTS_DIR,
  saveOrder,
  verifyAdminPin,
} from "@/lib/server/orderStore";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ orderId: string }> }
) {
  const pin = req.headers.get("x-admin-pin");
  if (!verifyAdminPin(pin)) {
    return NextResponse.json({ error: "Unauthorized: Invalid Admin PIN." }, { status: 401 });
  }

  const { orderId } = await context.params;
  const order = findOrderById(orderId);
  if (!order) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "Please attach a PDF file." }, { status: 400 });
    }

    if (!file.name.toLowerCase().endsWith(".pdf") && file.type !== "application/pdf") {
      return NextResponse.json({ error: "Only PDF files are accepted." }, { status: 400 });
    }

    if (!fs.existsSync(REPORTS_DIR)) {
      fs.mkdirSync(REPORTS_DIR, { recursive: true });
    }

    const safeFileName = `${order.orderId.replace(/[^A-Z0-9-]/gi, "")}.pdf`;
    const filePath = path.join(REPORTS_DIR, safeFileName);
    const arrayBuffer = await file.arrayBuffer();
    fs.writeFileSync(filePath, Buffer.from(arrayBuffer));

    order.pdfFileName = safeFileName;
    order.pdfUploadedAt = new Date().toISOString();
    order.status = "ready";
    order.estimatedDelivery = "PDF Ready for Instant Download";
    order.updatedAt = new Date().toISOString();

    saveOrder(order);

    return NextResponse.json({ order, uploaded: true });
  } catch (err) {
    console.error("POST /api/admin/orders/[orderId]/upload-pdf error:", err);
    return NextResponse.json({ error: "Failed to upload PDF." }, { status: 500 });
  }
}
