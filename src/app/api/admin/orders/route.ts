import { NextRequest, NextResponse } from "next/server";
import { readAllOrders, verifyAdminPin } from "@/lib/server/orderStore";

export async function GET(req: NextRequest) {
  const pin = req.headers.get("x-admin-pin");
  if (!verifyAdminPin(pin)) {
    return NextResponse.json({ error: "Unauthorized: Invalid Admin PIN." }, { status: 401 });
  }

  const orders = await readAllOrders();
  const paidOrders = orders.filter((o) => o.paymentStatus === "paid");
  const stats = {
    totalOrders: orders.length,
    paidOrders: paidOrders.length,
    totalRevenueInr: paidOrders.reduce((sum, o) => sum + o.totalInr, 0),
    inProgress: orders.filter((o) =>
      ["confirmed", "calculating", "review"].includes(o.status)
    ).length,
    readyCount: orders.filter((o) => o.status === "ready").length,
  };

  return NextResponse.json({ orders, stats });
}
