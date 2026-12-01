import fs from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { findOrderById, REPORTS_DIR } from "@/lib/server/orderStore";

/**
 * Generates a minimal valid single-page PDF buffer containing the order & Jyotish certificate summary
 * when no physical PDF has been uploaded yet (e.g. seeded demo orders).
 */
function generateMinimalPdfBuffer(lines: string[]): Buffer {
  const sanitize = (s: string) =>
    s.replace(/[^\x20-\x7E]/g, "").replace(/[()\\]/g, "\\$&");

  const textOps = lines
    .map((line, i) => `1 0 0 1 50 ${760 - i * 22} Tm (${sanitize(line)}) Tj`)
    .join("\n");

  const streamContent = `BT\n/F1 12 Tf\n${textOps}\nET`;
  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n",
    `4 0 obj\n<< /Length ${Buffer.byteLength(streamContent, "utf8")} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += obj;
  }
  const xrefOffset = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  return Buffer.from(pdf, "utf8");
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ orderId: string }> }
) {
  const { orderId } = await context.params;
  const order = findOrderById(orderId);
  if (!order) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }

  // If an actual PDF was uploaded by the Panchang office, serve it directly
  if (order.pdfFileName) {
    const filePath = path.join(REPORTS_DIR, path.basename(order.pdfFileName));
    if (fs.existsSync(filePath)) {
      const fileBuffer = fs.readFileSync(filePath);
      return new NextResponse(fileBuffer, {
        status: 200,
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${order.orderId}-Janmabhoomi-Panchang.pdf"`,
        },
      });
    }
  }

  // Otherwise generate an authentic formatted PDF receipt/certificate summary
  const pdfLines = [
    "JANMABHOOMI PANCHANG (SAURASHTRA TRUST, EST. 1931)",
    "Khagolsiddh Sukshma Nirayan Bharatiya Panchang - Mumbai",
    "--------------------------------------------------------------------",
    `Order ID: ${order.orderId}    |    GST Invoice: ${order.invoiceNo || "PENDING"}`,
    `Customer: ${order.customerName} (${order.email})`,
    `Status: ${order.status.toUpperCase()}    |    Payment: ${order.paymentStatus.toUpperCase()}`,
    `Amount Paid: Rs. ${order.totalInr}/- (Subtotal: Rs. ${order.subtotalInr} + 18% GST: Rs. ${order.gstInr})`,
    "--------------------------------------------------------------------",
    "ORDERED JYOTISH SERVICES:",
    ...order.items.map(
      (it, i) => `${i + 1}. ${it.titleEn} - ${it.applicantName} (Rs. ${it.priceInr}/-)`
    ),
    ...order.items.map((it) => `   Details: ${it.detailsSummary}`),
    "--------------------------------------------------------------------",
    order.scholarNotes ? `Jyotish Office Notes: ${order.scholarNotes}` : "",
    order.trackingNumber
      ? `Courier Dispatch: ${order.courierName || "India Post"} - Tracking: ${order.trackingNumber}`
      : "",
    "Contact: Janmabhoomi Bhavan, Fort, Mumbai - 400001 | +91 22 2287 0831",
  ].filter(Boolean);

  const buffer = generateMinimalPdfBuffer(pdfLines);
  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${order.orderId}-Janmabhoomi-Panchang.pdf"`,
    },
  });
}
