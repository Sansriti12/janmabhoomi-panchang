import { NextRequest, NextResponse } from "next/server";
import {
  AUTHORITATIVE_PRICES,
  computeGstBreakdown,
  readAllOrders,
  saveOrder,
  signRazorpayPayload,
  StoredOrder,
  StoredOrderItem,
} from "@/lib/server/orderStore";

export async function GET() {
  // Public endpoint returning minimal recent order IDs for demo convenience
  const all = await readAllOrders();
  const orders = all.slice(0, 5).map((o) => ({
    orderId: o.orderId,
    status: o.status,
    totalInr: o.totalInr,
    createdAt: o.createdAt,
  }));
  return NextResponse.json({ orders });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { customerName, email, phone, paymentMethod = "Razorpay", items } = body || {};

    if (!customerName?.trim() || !email?.trim() || !phone?.trim() || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "Customer name, email, phone, and at least one service item are required." },
        { status: 400 }
      );
    }

    // Re-price items authoritatively on server (respecting quantity for print editions)
    const verifiedItems: StoredOrderItem[] = items.map((item: StoredOrderItem, index: number) => {
      const unitPrice = AUTHORITATIVE_PRICES[item.serviceCode] ?? item.priceInr;
      const qty = Math.max(1, Math.min(10, Number(item.formData?.quantity) || 1));
      const serverPrice = item.serviceCode?.startsWith("panchang/vs2083-")
        ? unitPrice * qty
        : unitPrice;
      return {
        id: item.id || `item-${Date.now()}-${index}`,
        serviceSlug: item.serviceSlug || "panchang-service",
        serviceCode: item.serviceCode || "custom",
        titleGu: item.titleGu || item.titleEn || "પંચાંગ સેવા",
        titleEn: item.titleEn || item.titleGu || "Panchang Service",
        subtitleGu: item.subtitleGu || "",
        subtitleEn: item.subtitleEn || "",
        priceInr: serverPrice,
        deliveryMode: item.deliveryMode || "digital",
        applicantName: item.applicantName || customerName.trim(),
        detailsSummary: item.detailsSummary || "",
        formData: item.formData || {},
      };
    });

    const totalInclusive = verifiedItems.reduce((sum, i) => sum + i.priceInr, 0);
    const { subtotalInr, gstInr, totalInr } = computeGstBreakdown(totalInclusive);

    const rand = Math.floor(1100 + Math.random() * 8800);
    const orderId = `JBP-2083-${rand}`;
    const nowIso = new Date().toISOString();

    const razorpayKeyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "";
    const razorpaySecret = process.env.RAZORPAY_KEY_SECRET || "";
    const isLiveRazorpay = Boolean(razorpayKeyId && razorpaySecret);

    let razorpayOrderId = `order_sandbox_${Date.now().toString(36).toUpperCase()}`;

    // If live Razorpay credentials are configured, create a real Razorpay Order via REST API
    if (isLiveRazorpay) {
      const auth = Buffer.from(`${razorpayKeyId}:${razorpaySecret}`).toString("base64");
      const rzpRes = await fetch("https://api.razorpay.com/v1/orders", {
        method: "POST",
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: totalInr * 100, // paise
          currency: "INR",
          receipt: orderId,
          notes: {
            customerName: customerName.trim(),
            email: email.trim(),
          },
        }),
      });
      if (rzpRes.ok) {
        const rzpData = await rzpRes.json();
        razorpayOrderId = rzpData.id;
      }
    }

    const newOrder: StoredOrder = {
      orderId,
      createdAt: nowIso,
      updatedAt: nowIso,
      customerName: customerName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      paymentMethod,
      paymentStatus: "pending",
      razorpayOrderId,
      subtotalInr,
      gstInr,
      totalInr,
      status: "pending_payment",
      estimatedDelivery: "3–5 Business Days (Digital PDF & Postal Dispatch)",
      items: verifiedItems,
    };

    await saveOrder(newOrder);

    // Provide a signed sandbox payload when running without live Razorpay keys
    const sandboxPaymentId = `pay_sandbox_${Date.now().toString(36).toUpperCase()}`;
    const sandboxSignature = isLiveRazorpay
      ? undefined
      : signRazorpayPayload(razorpayOrderId, sandboxPaymentId);

    return NextResponse.json(
      {
        order: newOrder,
        razorpay: {
          mode: isLiveRazorpay ? "live" : "sandbox",
          keyId: razorpayKeyId || "rzp_test_janmabhoomi_2083",
          orderId: razorpayOrderId,
          amountPaise: totalInr * 100,
          currency: "INR",
          sandboxPaymentId,
          sandboxSignature,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/orders error:", err);
    return NextResponse.json({ error: "Failed to create order." }, { status: 500 });
  }
}
