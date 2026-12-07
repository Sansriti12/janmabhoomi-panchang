import { NextRequest, NextResponse } from "next/server";
import {
  findOrderById,
  saveOrder,
  verifyRazorpaySignature,
} from "@/lib/server/orderStore";
import { sendOrderConfirmedEmail } from "@/lib/server/emailNotifier";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      orderId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      paymentMethod,
    } = body || {};

    if (!orderId || !razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { error: "Missing payment verification fields." },
        { status: 400 }
      );
    }

    const order = await findOrderById(orderId);
    if (!order) {
      return NextResponse.json({ error: "Order not found." }, { status: 404 });
    }

    const valid = verifyRazorpaySignature(
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    );

    if (!valid) {
      return NextResponse.json(
        { error: "Invalid Razorpay payment signature." },
        { status: 400 }
      );
    }

    order.paymentStatus = "paid";
    order.status = "confirmed";
    order.razorpayOrderId = razorpay_order_id;
    order.razorpayPaymentId = razorpay_payment_id;
    if (paymentMethod) order.paymentMethod = paymentMethod;
    order.invoiceNo = order.invoiceNo || order.orderId.replace("JBP-", "INV-");
    order.updatedAt = new Date().toISOString();

    await saveOrder(order);
    await sendOrderConfirmedEmail(order).catch(() => {});

    return NextResponse.json({
      verified: true,
      order,
    });
  } catch (err) {
    console.error("POST /api/payments/verify error:", err);
    return NextResponse.json({ error: "Payment verification failed." }, { status: 500 });
  }
}
