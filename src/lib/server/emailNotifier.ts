import { ensurePgSchema, isPostgresConfigured } from "@/lib/server/db";
import type { StoredOrder } from "@/lib/server/orderStore";

export interface EmailLogEntry {
  id: string;
  orderId?: string;
  recipientEmail: string;
  eventType: "ORDER_CONFIRMED" | "REPORT_READY" | "CUSTOMER_OTP";
  subject: string;
  providerStatus: "sent_resend" | "sandbox_logged" | "failed";
  previewNote: string;
  sentAt: string;
}

const EMAIL_INIT_SQL = `
CREATE TABLE IF NOT EXISTS panchang_email_logs (
  id              VARCHAR(64) PRIMARY KEY,
  order_id        VARCHAR(32),
  recipient_email VARCHAR(160) NOT NULL,
  event_type      VARCHAR(40) NOT NULL,
  subject         VARCHAR(255) NOT NULL,
  provider_status VARCHAR(32) NOT NULL,
  preview_note    TEXT NOT NULL DEFAULT '',
  sent_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_panchang_email_logs_sent_at ON panchang_email_logs(sent_at DESC);
`;

declare global {
  // eslint-disable-next-line no-var
  var __jbpEmailTableReady: boolean | undefined;
  // eslint-disable-next-line no-var
  var __jbpMemEmailLogs: EmailLogEntry[] | undefined;
}

async function ensureEmailLogTable() {
  if (!isPostgresConfigured()) return null;
  const pool = await ensurePgSchema();
  if (!pool) return null;
  if (!globalThis.__jbpEmailTableReady) {
    await pool.query(EMAIL_INIT_SQL);
    globalThis.__jbpEmailTableReady = true;
  }
  return pool;
}

async function recordEmailLog(entry: EmailLogEntry) {
  const pool = await ensureEmailLogTable();
  if (pool) {
    await pool.query(
      `INSERT INTO panchang_email_logs (id, order_id, recipient_email, event_type, subject, provider_status, preview_note, sent_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
      [
        entry.id,
        entry.orderId || null,
        entry.recipientEmail,
        entry.eventType,
        entry.subject,
        entry.providerStatus,
        entry.previewNote,
        entry.sentAt,
      ]
    );
    return;
  }
  const list = globalThis.__jbpMemEmailLogs || [];
  globalThis.__jbpMemEmailLogs = [entry, ...list].slice(0, 100);
}

export async function listEmailLogs(limit = 50): Promise<EmailLogEntry[]> {
  const pool = await ensureEmailLogTable();
  if (pool) {
    const res = await pool.query(
      "SELECT * FROM panchang_email_logs ORDER BY sent_at DESC LIMIT $1",
      [limit]
    );
    return res.rows.map((r) => ({
      id: r.id,
      orderId: r.order_id || undefined,
      recipientEmail: r.recipient_email,
      eventType: r.event_type,
      subject: r.subject,
      providerStatus: r.provider_status,
      previewNote: r.preview_note || "",
      sentAt: new Date(r.sent_at).toISOString(),
    }));
  }
  return (globalThis.__jbpMemEmailLogs || []).slice(0, limit);
}

async function dispatchEmail(params: {
  to: string;
  subject: string;
  html: string;
  eventType: EmailLogEntry["eventType"];
  orderId?: string;
  previewNote: string;
}): Promise<EmailLogEntry> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail =
    process.env.EMAIL_FROM || "Janmabhoomi Panchang <panchang@janmabhoominewspapers.com>";

  let providerStatus: EmailLogEntry["providerStatus"] = "sandbox_logged";

  if (apiKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [params.to],
          subject: params.subject,
          html: params.html,
        }),
      });
      providerStatus = res.ok ? "sent_resend" : "failed";
    } catch {
      providerStatus = "failed";
    }
  }

  const entry: EmailLogEntry = {
    id: `eml-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    orderId: params.orderId,
    recipientEmail: params.to,
    eventType: params.eventType,
    subject: params.subject,
    providerStatus,
    previewNote: params.previewNote,
    sentAt: new Date().toISOString(),
  };

  await recordEmailLog(entry);
  return entry;
}

export async function sendOrderConfirmedEmail(order: StoredOrder): Promise<EmailLogEntry> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3002";
  const trackUrl = `${siteUrl}/gu/track-order?id=${order.orderId}`;
  const pdfUrl = `${siteUrl}/api/orders/${order.orderId}/download`;

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;">
      <div style="background:#016BB7;color:#ffffff;padding:18px 24px;">
        <h2 style="margin:0;font-size:18px;">જન્મભૂમિ પંચાંગ • Janmabhoomi Panchang</h2>
        <p style="margin:4px 0 0;font-size:12px;opacity:0.9;">Saurashtra Trust, Mumbai (Est. 1931)</p>
      </div>
      <div style="padding:24px;color:#1f2937;font-size:14px;line-height:1.6;">
        <p>Namaste <strong>${order.customerName}</strong>,</p>
        <p>Your order <strong>${order.orderId}</strong> (GST Invoice: <strong>${order.invoiceNo || "PENDING"}</strong>) has been confirmed.</p>
        <p><strong>Total Paid:</strong> Rs. ${order.totalInr}/- (incl. 18% GST)</p>
        <p>Our Mumbai Panchang Jyotish scholars have received your details.</p>
        <p style="margin-top:20px;">
          <a href="${trackUrl}" style="background:#016BB7;color:#fff;padding:10px 18px;border-radius:6px;text-decoration:none;font-weight:bold;">Track Your Order</a>
          &nbsp;
          <a href="${pdfUrl}" style="background:#059669;color:#fff;padding:10px 18px;border-radius:6px;text-decoration:none;font-weight:bold;">Download GST Receipt</a>
        </p>
      </div>
    </div>
  `;

  return dispatchEmail({
    to: order.email,
    subject: `Order Confirmed: ${order.orderId} — Janmabhoomi Panchang`,
    html,
    eventType: "ORDER_CONFIRMED",
    orderId: order.orderId,
    previewNote: `Confirmed Rs. ${order.totalInr}/- (${order.invoiceNo || order.orderId})`,
  });
}

export async function sendReportReadyEmail(order: StoredOrder): Promise<EmailLogEntry> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3002";
  const pdfUrl = `${siteUrl}/api/orders/${order.orderId}/download`;
  const vaultUrl = `${siteUrl}/gu/my-orders`;

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;">
      <div style="background:#059669;color:#ffffff;padding:18px 24px;">
        <h2 style="margin:0;font-size:18px;">Your Janmabhoomi Panchang Report Is Ready!</h2>
      </div>
      <div style="padding:24px;color:#1f2937;font-size:14px;line-height:1.6;">
        <p>Namaste <strong>${order.customerName}</strong>,</p>
        <p>Your verified report for Order <strong>${order.orderId}</strong> is now ready for instant PDF download.</p>
        ${order.trackingNumber ? `<p><strong>Postal Dispatch:</strong> ${order.courierName || "India Post"} — Tracking: <code>${order.trackingNumber}</code></p>` : ""}
        ${order.scholarNotes ? `<p><strong>Panchang Office Note:</strong> ${order.scholarNotes}</p>` : ""}
        <p style="margin-top:20px;">
          <a href="${pdfUrl}" style="background:#016BB7;color:#fff;padding:10px 18px;border-radius:6px;text-decoration:none;font-weight:bold;">Download Verified PDF</a>
          &nbsp;
          <a href="${vaultUrl}" style="color:#016BB7;font-weight:bold;">Open My Orders Vault</a>
        </p>
      </div>
    </div>
  `;

  return dispatchEmail({
    to: order.email,
    subject: `Report Ready for Download: ${order.orderId} — Janmabhoomi Panchang`,
    html,
    eventType: "REPORT_READY",
    orderId: order.orderId,
    previewNote: `PDF Ready${order.trackingNumber ? ` • Tracking: ${order.trackingNumber}` : ""}`,
  });
}

export async function sendCustomerOtpEmail(email: string, otp: string): Promise<EmailLogEntry> {
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:520px;margin:0 auto;border:1px solid #e2e8f0;border-radius:10px;padding:24px;">
      <h2 style="color:#016BB7;margin-top:0;">Janmabhoomi Panchang — Sign-In Code</h2>
      <p>Use this 6-digit verification code to access your <strong>My Orders & PDF Vault</strong>:</p>
      <div style="font-size:28px;font-weight:900;letter-spacing:6px;color:#0C192C;background:#F0F6FA;padding:14px;text-align:center;border-radius:8px;">
        ${otp}
      </div>
      <p style="font-size:12px;color:#64748b;margin-top:16px;">This code expires in 10 minutes.</p>
    </div>
  `;

  return dispatchEmail({
    to: email,
    subject: `${otp} is your Janmabhoomi Panchang sign-in code`,
    html,
    eventType: "CUSTOMER_OTP",
    previewNote: `6-digit OTP issued for My Orders Vault`,
  });
}
