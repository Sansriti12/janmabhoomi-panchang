import { NextRequest, NextResponse } from "next/server";
import {
  findOrderByRazorpayOrderId,
  saveOrder,
  verifyRazorpayWebhookSignature,
} from "@/lib/server/orderStore";
import { sendOrderConfirmedEmail } from "@/lib/server/emailNotifier";

/**
 * Razorpay Server-to-Server Webhook Handler
 * Handles `payment.captured` and `order.paid` events so orders are confirmed
 * even if a customer closes their browser right after completing UPI/Card payment.
 */
export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature") || "";

    if (!signature || !verifyRazorpayWebhookSignature(rawBody, signature)) {
      return NextResponse.json({ error: "Invalid webhook signature." }, { status: 400 });
    }

    const event = JSON.parse(rawBody);
    const eventType: string = event?.event || "";

    if (eventType === "payment.captured" || eventType === "order.paid") {
      const paymentEntity = event?.payload?.payment?.entity;
      const razorpayOrderId: string | undefined =
        paymentEntity?.order_id || event?.payload?.order?.entity?.id;
      const razorpayPaymentId: string | undefined = paymentEntity?.id;

      if (razorpayOrderId) {
        const order = await findOrderByRazorpayOrderId(razorpayOrderId);
        if (order && order.paymentStatus !== "paid") {
          order.paymentStatus = "paid";
          order.status = "confirmed";
          if (razorpayPaymentId) order.razorpayPaymentId = razorpayPaymentId;
          order.invoiceNo = order.invoiceNo || order.orderId.replace("JBP-", "INV-");
          order.updatedAt = new Date().toISOString();
          await saveOrder(order);
          await sendOrderConfirmedEmail(order).catch(() => {});
        }
      }
    }

    return NextResponse.json({ received: true, event: eventType });
  } catch (err) {
    console.error("POST /api/payments/webhook error:", err);
    return NextResponse.json({ error: "Webhook processing error." }, { status: 500 });
  }
}
