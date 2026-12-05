import fs from "fs";
import path from "path";
import crypto from "crypto";
import { ensurePgSchema, isPostgresConfigured } from "@/lib/server/db";

export type OrderStatus = "pending_payment" | "confirmed" | "calculating" | "review" | "ready";
export type PaymentStatus = "pending" | "paid" | "failed";

export interface StoredOrderItem {
  id: string;
  serviceSlug: string;
  serviceCode: string;
  titleGu: string;
  titleEn: string;
  subtitleGu: string;
  subtitleEn: string;
  priceInr: number;
  deliveryMode: "digital" | "print_india" | "print_intl";
  applicantName: string;
  detailsSummary: string;
  formData?: Record<string, string>;
}

export interface StoredOrder {
  orderId: string;
  invoiceNo?: string;
  createdAt: string;
  updatedAt: string;
  customerName: string;
  email: string;
  phone: string;
  paymentMethod: string;
  paymentStatus: PaymentStatus;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  subtotalInr: number;
  gstInr: number;
  totalInr: number;
  status: OrderStatus;
  estimatedDelivery: string;
  courierName?: string;
  trackingNumber?: string;
  scholarNotes?: string;
  pdfFileName?: string;
  pdfUploadedAt?: string;
  items: StoredOrderItem[];
}

export const AUTHORITATIVE_PRICES: Record<string, number> = {
  "sm=1": 649,
  "sm=2": 885,
  "sm=12": 1239,
  "sm=13": 1829,
  "sm=14": 2183,
  "melapak/lagna": 885,
  "mahurat/lagna?opt=3": 885,
  "mahurat/lagna?opt=6": 1416,
  "mahurat/upnayan": 885,
  "mahurat/kumbh": 708,
  "tithi/samvat_tarikh": 177,
  "tithi/tarikh_samvat": 177,
  "tithi/rashi": 177,
  "panchang/vs2083-print-india": 180,
  "panchang/vs2083-combo": 250,
  "panchang/vs2083-digital": 120,
  "panchang/vs2083-print-intl": 950,
};

const STORAGE_DIR = path.join(process.cwd(), "storage");
const ORDERS_FILE = path.join(STORAGE_DIR, "panchang-orders.json");
export const REPORTS_DIR = path.join(STORAGE_DIR, "reports");

const SEED_ORDERS: StoredOrder[] = [
  {
    orderId: "JBP-2083-1042",
    invoiceNo: "INV-2083-1042",
    createdAt: "2026-11-26T10:15:00+05:30",
    updatedAt: "2026-11-28T16:20:00+05:30",
    customerName: "Rameshbhai Patel",
    email: "ramesh.patel@example.com",
    phone: "+91 98201 44510",
    paymentMethod: "Razorpay UPI",
    paymentStatus: "paid",
    razorpayOrderId: "order_demo_1042",
    razorpayPaymentId: "pay_demo_1042",
    subtotalInr: 750,
    gstInr: 135,
    totalInr: 885,
    status: "ready",
    estimatedDelivery: "PDF Ready & Dispatched via India Post",
    courierName: "India Post Speed Post",
    trackingNumber: "EM482910384IN",
    scholarNotes: "Nirayan Ganit + 12-house Bhavfal verified by Pandit Shastri.",
    pdfFileName: "JBP-2083-1042.pdf",
    pdfUploadedAt: "2026-11-28T16:15:00+05:30",
    items: [
      {
        id: "seed-1",
        serviceSlug: "kundli",
        serviceCode: "sm=2",
        titleGu: "કુંડળી — નિરયન ગણિત + ભાવફળ (ભારત)",
        titleEn: "Kundli — Nirayan Ganit + Bhavfal (India)",
        subtitleGu: "ડિજિટલ PDF + પ્રિન્ટ બુકલેટ",
        subtitleEn: "Digital PDF + Printed Booklet",
        priceInr: 885,
        deliveryMode: "print_india",
        applicantName: "Aarav Patel",
        detailsSummary: "DOB: 14-08-2026 • 07:42 AM (ST) • Ahmedabad, India",
      },
    ],
  },
  {
    orderId: "JBP-2083-1089",
    invoiceNo: "INV-2083-1089",
    createdAt: "2026-11-29T16:40:00+05:30",
    updatedAt: "2026-11-30T11:10:00+05:30",
    customerName: "Meena Shah",
    email: "meena.shah@example.com",
    phone: "+44 7700 900412",
    paymentMethod: "Razorpay International Card",
    paymentStatus: "paid",
    razorpayOrderId: "order_demo_1089",
    razorpayPaymentId: "pay_demo_1089",
    subtotalInr: 1850,
    gstInr: 333,
    totalInr: 2183,
    status: "calculating",
    estimatedDelivery: "3–5 Business Days (PDF + International Post)",
    scholarNotes: "London D.S.T. verified. Ephemeris calculation in progress.",
    items: [
      {
        id: "seed-2",
        serviceSlug: "kundli",
        serviceCode: "sm=14",
        titleGu: "કુંડળી પરદેશ — નિરયન ગણિત + ભાવફળ (વિદેશ કુરિયર સહિત)",
        titleEn: "International Kundli — Ganit + Bhavfal (International Dispatch)",
        subtitleGu: "વિદેશમાં જન્મેલા બાળક માટે (D.S.T. સહિત)",
        subtitleEn: "For Birth Outside India (Includes D.S.T.)",
        priceInr: 2183,
        deliveryMode: "print_intl",
        applicantName: "Diya Shah",
        detailsSummary: "DOB: 02-05-2026 • 09:15 AM (DST) • London, UK",
      },
    ],
  },
];

// In-memory fallback for read-only serverless previews without DATABASE_URL
declare global {
  // eslint-disable-next-line no-var
  var __jbpMemoryOrders: StoredOrder[] | undefined;
  // eslint-disable-next-line no-var
  var __jbpMemoryPdfs: Map<string, { fileName: string; buffer: Buffer }> | undefined;
}

function getMemoryOrders(): StoredOrder[] {
  if (!globalThis.__jbpMemoryOrders) {
    globalThis.__jbpMemoryOrders = [...SEED_ORDERS];
  }
  return globalThis.__jbpMemoryOrders;
}

function getMemoryPdfs() {
  if (!globalThis.__jbpMemoryPdfs) {
    globalThis.__jbpMemoryPdfs = new Map();
  }
  return globalThis.__jbpMemoryPdfs;
}

function tryReadLocalFile(): StoredOrder[] {
  try {
    if (!fs.existsSync(STORAGE_DIR)) fs.mkdirSync(STORAGE_DIR, { recursive: true });
    if (!fs.existsSync(ORDERS_FILE)) {
      fs.writeFileSync(ORDERS_FILE, JSON.stringify(SEED_ORDERS, null, 2), "utf8");
    }
    const raw = fs.readFileSync(ORDERS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : getMemoryOrders();
  } catch {
    return getMemoryOrders();
  }
}

function tryWriteLocalFile(orders: StoredOrder[]) {
  globalThis.__jbpMemoryOrders = orders;
  try {
    if (!fs.existsSync(STORAGE_DIR)) fs.mkdirSync(STORAGE_DIR, { recursive: true });
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf8");
  } catch {
    // Read-only serverless filesystem — kept in memory fallback
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapRowToOrder(row: any, items: StoredOrderItem[]): StoredOrder {
  return {
    orderId: row.order_id,
    invoiceNo: row.invoice_no || undefined,
    createdAt: row.created_at ? new Date(row.created_at).toISOString() : new Date().toISOString(),
    updatedAt: row.updated_at ? new Date(row.updated_at).toISOString() : new Date().toISOString(),
    customerName: row.customer_name,
    email: row.email,
    phone: row.phone,
    paymentMethod: row.payment_method,
    paymentStatus: row.payment_status,
    razorpayOrderId: row.razorpay_order_id || undefined,
    razorpayPaymentId: row.razorpay_payment_id || undefined,
    subtotalInr: Number(row.subtotal_inr),
    gstInr: Number(row.gst_inr),
    totalInr: Number(row.total_inr),
    status: row.status,
    estimatedDelivery: row.estimated_delivery || "",
    courierName: row.courier_name || undefined,
    trackingNumber: row.tracking_number || undefined,
    scholarNotes: row.scholar_notes || undefined,
    pdfFileName: row.pdf_file_name || undefined,
    pdfUploadedAt: row.pdf_uploaded_at ? new Date(row.pdf_uploaded_at).toISOString() : undefined,
    items,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapRowToItem(row: any): StoredOrderItem {
  return {
    id: row.id,
    serviceSlug: row.service_slug,
    serviceCode: row.service_code,
    titleGu: row.title_gu,
    titleEn: row.title_en,
    subtitleGu: row.subtitle_gu || "",
    subtitleEn: row.subtitle_en || "",
    priceInr: Number(row.price_inr),
    deliveryMode: row.delivery_mode,
    applicantName: row.applicant_name,
    detailsSummary: row.details_summary || "",
    formData: row.form_payload || {},
  };
}

export async function readAllOrders(): Promise<StoredOrder[]> {
  if (isPostgresConfigured()) {
    const pool = await ensurePgSchema();
    if (pool) {
      const countRes = await pool.query("SELECT COUNT(*)::int AS cnt FROM panchang_orders");
      if (countRes.rows[0]?.cnt === 0) {
        for (const seed of SEED_ORDERS) {
          await saveOrder(seed);
        }
      }
      const ordersRes = await pool.query(
        "SELECT * FROM panchang_orders ORDER BY created_at DESC"
      );
      const itemsRes = await pool.query("SELECT * FROM panchang_order_items");
      const itemsByOrder = new Map<string, StoredOrderItem[]>();
      for (const row of itemsRes.rows) {
        const list = itemsByOrder.get(row.order_id) || [];
        list.push(mapRowToItem(row));
        itemsByOrder.set(row.order_id, list);
      }
      return ordersRes.rows.map((r) => mapRowToOrder(r, itemsByOrder.get(r.order_id) || []));
    }
  }
  return tryReadLocalFile();
}

export async function findOrderById(orderId: string): Promise<StoredOrder | undefined> {
  const clean = orderId.trim().toUpperCase();
  if (isPostgresConfigured()) {
    const pool = await ensurePgSchema();
    if (pool) {
      const res = await pool.query(
        "SELECT * FROM panchang_orders WHERE UPPER(order_id) = $1 LIMIT 1",
        [clean]
      );
      if (res.rows.length === 0) return undefined;
      const orderRow = res.rows[0];
      const itemsRes = await pool.query(
        "SELECT * FROM panchang_order_items WHERE order_id = $1",
        [orderRow.order_id]
      );
      return mapRowToOrder(orderRow, itemsRes.rows.map(mapRowToItem));
    }
  }
  return tryReadLocalFile().find((o) => o.orderId.toUpperCase() === clean);
}

export async function findOrderByRazorpayOrderId(
  razorpayOrderId: string
): Promise<StoredOrder | undefined> {
  if (isPostgresConfigured()) {
    const pool = await ensurePgSchema();
    if (pool) {
      const res = await pool.query(
        "SELECT * FROM panchang_orders WHERE razorpay_order_id = $1 LIMIT 1",
        [razorpayOrderId]
      );
      if (res.rows.length === 0) return undefined;
      const orderRow = res.rows[0];
      const itemsRes = await pool.query(
        "SELECT * FROM panchang_order_items WHERE order_id = $1",
        [orderRow.order_id]
      );
      return mapRowToOrder(orderRow, itemsRes.rows.map(mapRowToItem));
    }
  }
  return tryReadLocalFile().find((o) => o.razorpayOrderId === razorpayOrderId);
}

export async function saveOrder(order: StoredOrder): Promise<StoredOrder> {
  if (isPostgresConfigured()) {
    const pool = await ensurePgSchema();
    if (pool) {
      const client = await pool.connect();
      try {
        await client.query("BEGIN");
        await client.query(
          `INSERT INTO panchang_orders (
            order_id, invoice_no, customer_name, email, phone, payment_method,
            payment_status, razorpay_order_id, razorpay_payment_id, subtotal_inr,
            gst_inr, total_inr, status, estimated_delivery, courier_name,
            tracking_number, scholar_notes, pdf_file_name, pdf_uploaded_at,
            created_at, updated_at
          ) VALUES (
            $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21
          )
          ON CONFLICT (order_id) DO UPDATE SET
            invoice_no = EXCLUDED.invoice_no,
            payment_method = EXCLUDED.payment_method,
            payment_status = EXCLUDED.payment_status,
            razorpay_order_id = EXCLUDED.razorpay_order_id,
            razorpay_payment_id = EXCLUDED.razorpay_payment_id,
            status = EXCLUDED.status,
            estimated_delivery = EXCLUDED.estimated_delivery,
            courier_name = EXCLUDED.courier_name,
            tracking_number = EXCLUDED.tracking_number,
            scholar_notes = EXCLUDED.scholar_notes,
            pdf_file_name = EXCLUDED.pdf_file_name,
            pdf_uploaded_at = EXCLUDED.pdf_uploaded_at,
            updated_at = EXCLUDED.updated_at`,
          [
            order.orderId,
            order.invoiceNo || null,
            order.customerName,
            order.email,
            order.phone,
            order.paymentMethod,
            order.paymentStatus,
            order.razorpayOrderId || null,
            order.razorpayPaymentId || null,
            order.subtotalInr,
            order.gstInr,
            order.totalInr,
            order.status,
            order.estimatedDelivery,
            order.courierName || null,
            order.trackingNumber || null,
            order.scholarNotes || null,
            order.pdfFileName || null,
            order.pdfUploadedAt || null,
            order.createdAt,
            order.updatedAt,
          ]
        );

        for (const item of order.items) {
          await client.query(
            `INSERT INTO panchang_order_items (
              id, order_id, service_slug, service_code, title_gu, title_en,
              subtitle_gu, subtitle_en, price_inr, delivery_mode, applicant_name,
              details_summary, form_payload
            ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
            ON CONFLICT (id) DO NOTHING`,
            [
              item.id,
              order.orderId,
              item.serviceSlug,
              item.serviceCode,
              item.titleGu,
              item.titleEn,
              item.subtitleGu || "",
              item.subtitleEn || "",
              item.priceInr,
              item.deliveryMode,
              item.applicantName,
              item.detailsSummary,
              JSON.stringify(item.formData || {}),
            ]
          );
        }
        await client.query("COMMIT");
        return order;
      } catch (err) {
        await client.query("ROLLBACK");
        throw err;
      } finally {
        client.release();
      }
    }
  }

  const orders = tryReadLocalFile();
  const idx = orders.findIndex((o) => o.orderId === order.orderId);
  if (idx >= 0) orders[idx] = order;
  else orders.unshift(order);
  tryWriteLocalFile(orders);
  return order;
}

export async function saveOrderPdf(
  orderId: string,
  fileName: string,
  buffer: Buffer
): Promise<void> {
  if (isPostgresConfigured()) {
    const pool = await ensurePgSchema();
    if (pool) {
      await pool.query(
        `INSERT INTO panchang_order_pdfs (order_id, file_name, mime_type, pdf_data, uploaded_at)
         VALUES ($1, $2, 'application/pdf', $3, NOW())
         ON CONFLICT (order_id) DO UPDATE SET
           file_name = EXCLUDED.file_name,
           pdf_data = EXCLUDED.pdf_data,
           uploaded_at = NOW()`,
        [orderId, fileName, buffer]
      );
      return;
    }
  }

  getMemoryPdfs().set(orderId.toUpperCase(), { fileName, buffer });
  try {
    if (!fs.existsSync(REPORTS_DIR)) fs.mkdirSync(REPORTS_DIR, { recursive: true });
    fs.writeFileSync(path.join(REPORTS_DIR, path.basename(fileName)), buffer);
  } catch {
    // Serverless read-only fallback kept in memory
  }
}

export async function getOrderPdf(
  orderId: string,
  pdfFileName?: string
): Promise<{ fileName: string; buffer: Buffer } | null> {
  if (isPostgresConfigured()) {
    const pool = await ensurePgSchema();
    if (pool) {
      const res = await pool.query(
        "SELECT file_name, pdf_data FROM panchang_order_pdfs WHERE UPPER(order_id) = $1 LIMIT 1",
        [orderId.trim().toUpperCase()]
      );
      if (res.rows.length > 0 && res.rows[0].pdf_data) {
        return {
          fileName: res.rows[0].file_name,
          buffer: Buffer.from(res.rows[0].pdf_data),
        };
      }
    }
  }

  const mem = getMemoryPdfs().get(orderId.trim().toUpperCase());
  if (mem) return mem;

  if (pdfFileName) {
    const filePath = path.join(REPORTS_DIR, path.basename(pdfFileName));
    if (fs.existsSync(filePath)) {
      return {
        fileName: pdfFileName,
        buffer: fs.readFileSync(filePath),
      };
    }
  }
  return null;
}

export function computeGstBreakdown(totalInclusiveInr: number) {
  const subtotalInr = Math.round(totalInclusiveInr / 1.18);
  const gstInr = totalInclusiveInr - subtotalInr;
  return { subtotalInr, gstInr, totalInr: totalInclusiveInr };
}

export function getRazorpaySecret(): string {
  return process.env.RAZORPAY_KEY_SECRET || "jbp_sandbox_secret_2083";
}

export function signRazorpayPayload(razorpayOrderId: string, razorpayPaymentId: string): string {
  return crypto
    .createHmac("sha256", getRazorpaySecret())
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest("hex");
}

export function verifyRazorpaySignature(
  razorpayOrderId: string,
  razorpayPaymentId: string,
  signature: string
): boolean {
  const expected = signRazorpayPayload(razorpayOrderId, razorpayPaymentId);
  try {
    return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
  } catch {
    return false;
  }
}

export function verifyRazorpayWebhookSignature(rawBody: string, signature: string): boolean {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET || getRazorpaySecret();
  const expected = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
  try {
    return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
  } catch {
    return false;
  }
}

export function verifyAdminPin(pin: string | null): boolean {
  const configured = process.env.ADMIN_ACCESS_PIN || "2083";
  return Boolean(pin && pin.trim() === configured);
}
