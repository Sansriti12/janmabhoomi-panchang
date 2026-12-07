import { NextRequest, NextResponse } from "next/server";
import { getCustomerSession } from "@/lib/server/customerAuth";
import { readAllOrders } from "@/lib/server/orderStore";

export async function GET(req: NextRequest) {
  const session = getCustomerSession(req);
  if (!session) {
    return NextResponse.json({ authenticated: false, orders: [] }, { status: 401 });
  }

  const allOrders = await readAllOrders();
  const customerOrders = allOrders.filter(
    (o) => o.email.trim().toLowerCase() === session.email
  );

  return NextResponse.json({
    authenticated: true,
    email: session.email,
    orders: customerOrders,
  });
}
