import { NextRequest, NextResponse } from "next/server";
import { findOrderById, OrderStatus, saveOrder } from "@/lib/server/orderStore";
import { getAdminSessionFromRequest } from "@/lib/server/adminAuth";
import { sendReportReadyEmail } from "@/lib/server/emailNotifier";

const VALID_STATUSES: OrderStatus[] = [
  "pending_payment",
  "confirmed",
  "calculating",
  "review",
  "ready",
];

export async function PATCH(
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
    const body = await req.json();
    const { status, courierName, trackingNumber, scholarNotes, estimatedDelivery } = body || {};

    const prevStatus = order.status;
    if (status && VALID_STATUSES.includes(status)) {
      order.status = status;
    }
    if (typeof courierName === "string") order.courierName = courierName.trim();
    if (typeof trackingNumber === "string") order.trackingNumber = trackingNumber.trim();
    if (typeof scholarNotes === "string") order.scholarNotes = scholarNotes.trim();
    if (typeof estimatedDelivery === "string" && estimatedDelivery.trim()) {
      order.estimatedDelivery = estimatedDelivery.trim();
    }

    order.updatedAt = new Date().toISOString();
    await saveOrder(order);

    if (prevStatus !== "ready" && order.status === "ready") {
      await sendReportReadyEmail(order).catch(() => {});
    }

    return NextResponse.json({ order });
  } catch (err) {
    console.error("PATCH /api/admin/orders/[orderId] error:", err);
    return NextResponse.json({ error: "Failed to update order." }, { status: 500 });
  }
}
