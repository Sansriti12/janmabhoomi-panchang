import { NextRequest, NextResponse } from "next/server";
import { findOrderById, saveOrder, saveOrderPdf } from "@/lib/server/orderStore";
import { getAdminSessionFromRequest } from "@/lib/server/adminAuth";
import { sendReportReadyEmail } from "@/lib/server/emailNotifier";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ orderId: string }> }
) {
  const staff = getAdminSessionFromRequest(req);
  if (!staff) {
    return NextResponse.json({ error: "Unauthorized: Staff login required." }, { status: 401 });
  }

  const { orderId } = await context.params;
  const order = await findOrderById(orderId);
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

    if (file.size > 25 * 1024 * 1024) {
      return NextResponse.json({ error: "PDF must be 25 MB or smaller." }, { status: 400 });
    }

    const safeFileName = `${order.orderId.replace(/[^A-Z0-9-]/gi, "")}.pdf`;
    const arrayBuffer = await file.arrayBuffer();
    await saveOrderPdf(order.orderId, safeFileName, Buffer.from(arrayBuffer));

    order.pdfFileName = safeFileName;
    order.pdfUploadedAt = new Date().toISOString();
    order.status = "ready";
    order.estimatedDelivery = "PDF Ready for Instant Download";
    order.updatedAt = new Date().toISOString();

    await saveOrder(order);
    await sendReportReadyEmail(order).catch(() => {});

    return NextResponse.json({ order, uploaded: true });
  } catch (err) {
    console.error("POST /api/admin/orders/[orderId]/upload-pdf error:", err);
    return NextResponse.json({ error: "Failed to upload PDF." }, { status: 500 });
  }
}
