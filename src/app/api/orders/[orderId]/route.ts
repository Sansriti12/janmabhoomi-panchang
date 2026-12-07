import { NextRequest, NextResponse } from "next/server";
import { findOrderById } from "@/lib/server/orderStore";

function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  if (!local || !domain) return "***";
  return `${local.slice(0, 2)}***@${domain}`;
}

function maskPhone(phone: string): string {
  const clean = phone.trim();
  if (clean.length <= 4) return "****";
  return `${clean.slice(0, 3)} ****${clean.slice(-3)}`;
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ orderId: string }> }
) {
  const { orderId } = await context.params;
  const order = await findOrderById(orderId);
  if (!order) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }

  // Mask customer PII on public unauthenticated tracking lookups
  const publicOrder = {
    ...order,
    email: maskEmail(order.email),
    phone: maskPhone(order.phone),
    items: order.items.map((it) => ({
      ...it,
      formData: undefined,
    })),
  };

  return NextResponse.json({ order: publicOrder });
}
