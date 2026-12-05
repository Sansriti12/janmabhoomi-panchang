import { NextRequest, NextResponse } from "next/server";
import { readAllOrders } from "@/lib/server/orderStore";
import { getAdminSessionFromRequest } from "@/lib/server/adminAuth";
import { isPostgresConfigured } from "@/lib/server/db";

export async function GET(req: NextRequest) {
  const staff = getAdminSessionFromRequest(req);
  if (!staff) {
    return NextResponse.json({ error: "Unauthorized: Staff login required." }, { status: 401 });
  }

  const orders = await readAllOrders();
  const paidOrders = orders.filter((o) => o.paymentStatus === "paid");
  const bookOrders = orders.filter((o) =>
    o.items.some((i) => i.serviceCode.startsWith("panchang/vs2083-"))
  );
  const nriOrders = orders.filter((o) =>
    o.items.some((i) => i.deliveryMode === "print_intl" || ["sm=12", "sm=13", "sm=14"].includes(i.serviceCode))
  );

  const stats = {
    totalOrders: orders.length,
    paidOrders: paidOrders.length,
    totalRevenueInr: paidOrders.reduce((sum, o) => sum + o.totalInr, 0),
    totalGstInr: paidOrders.reduce((sum, o) => sum + o.gstInr, 0),
    inProgress: orders.filter((o) =>
      ["confirmed", "calculating", "review"].includes(o.status)
    ).length,
    readyCount: orders.filter((o) => o.status === "ready").length,
    bookOrdersCount: bookOrders.length,
    nriOrdersCount: nriOrders.length,
    storageMode: isPostgresConfigured() ? "postgresql" : "local_fallback",
  };

  return NextResponse.json({ orders, stats, staff });
}
