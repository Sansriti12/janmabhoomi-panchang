import fs from "fs";
import path from "path";
import crypto from "crypto";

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

/**
 * Authoritative server-side price table (INR, GST inclusive)
 * Prevents client-side price tampering.
 */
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

function ensureStorage() {
  if (!fs.existsSync(STORAGE_DIR)) {
    fs.mkdirSync(STORAGE_DIR, { recursive: true });
  }
  if (!fs.existsSync(REPORTS_DIR)) {
    fs.mkdirSync(REPORTS_DIR, { recursive: true });
  }
  if (!fs.existsSync(ORDERS_FILE)) {
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(SEED_ORDERS, null, 2), "utf8");
  }
}

export function readAllOrders(): StoredOrder[] {
  ensureStorage();
  try {
    const raw = fs.readFileSync(ORDERS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEED_ORDERS;
  } catch {
    return SEED_ORDERS;
  }
}

export function writeAllOrders(orders: StoredOrder[]) {
  ensureStorage();
  fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf8");
}

export function findOrderById(orderId: string): StoredOrder | undefined {
  const clean = orderId.trim().toUpperCase();
  return readAllOrders().find((o) => o.orderId.toUpperCase() === clean);
}

export function saveOrder(order: StoredOrder): StoredOrder {
  const orders = readAllOrders();
  const idx = orders.findIndex((o) => o.orderId === order.orderId);
  if (idx >= 0) {
    orders[idx] = order;
  } else {
    orders.unshift(order);
  }
  writeAllOrders(orders);
  return order;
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

export function verifyAdminPin(pin: string | null): boolean {
  const configured = process.env.ADMIN_ACCESS_PIN || "2083";
  return Boolean(pin && pin.trim() === configured);
}
