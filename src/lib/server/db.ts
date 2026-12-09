import { Pool } from "pg";

declare global {
  // eslint-disable-next-line no-var
  var __jbpPgPool: Pool | undefined;
  // eslint-disable-next-line no-var
  var __jbpSchemaInitialized: boolean | undefined;
}

export function isPostgresConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0);
}

export function getPgPool(): Pool | null {
  if (!isPostgresConfigured()) return null;
  if (!globalThis.__jbpPgPool) {
    const connStr = process.env.DATABASE_URL!.trim();
    const isLocal =
      connStr.includes("localhost") || connStr.includes("127.0.0.1");

    globalThis.__jbpPgPool = new Pool({
      connectionString: connStr,
      max: 5,
      idleTimeoutMillis: 20_000,
      connectionTimeoutMillis: 8_000,
      ssl: isLocal ? false : { rejectUnauthorized: false },
    });
  }
  return globalThis.__jbpPgPool;
}

const INIT_SQL = `
CREATE TABLE IF NOT EXISTS panchang_orders (
  order_id            VARCHAR(32) PRIMARY KEY,
  invoice_no          VARCHAR(32) UNIQUE,
  customer_name       VARCHAR(160) NOT NULL,
  email               VARCHAR(160) NOT NULL,
  phone               VARCHAR(40) NOT NULL,
  payment_method      VARCHAR(80) NOT NULL DEFAULT 'Razorpay',
  payment_status      VARCHAR(24) NOT NULL DEFAULT 'pending',
  razorpay_order_id   VARCHAR(80),
  razorpay_payment_id VARCHAR(80),
  subtotal_inr        INTEGER NOT NULL,
  gst_inr             INTEGER NOT NULL,
  total_inr           INTEGER NOT NULL,
  status              VARCHAR(32) NOT NULL DEFAULT 'pending_payment',
  estimated_delivery  VARCHAR(160),
  courier_name        VARCHAR(80),
  tracking_number     VARCHAR(80),
  scholar_notes       TEXT,
  pdf_file_name       VARCHAR(255),
  pdf_uploaded_at     TIMESTAMPTZ,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS panchang_order_items (
  id                  VARCHAR(64) PRIMARY KEY,
  order_id            VARCHAR(32) NOT NULL REFERENCES panchang_orders(order_id) ON DELETE CASCADE,
  service_slug        VARCHAR(64) NOT NULL,
  service_code        VARCHAR(64) NOT NULL,
  title_gu            VARCHAR(255) NOT NULL,
  title_en            VARCHAR(255) NOT NULL,
  subtitle_gu         VARCHAR(255),
  subtitle_en         VARCHAR(255),
  price_inr           INTEGER NOT NULL,
  delivery_mode       VARCHAR(24) NOT NULL DEFAULT 'digital',
  applicant_name      VARCHAR(160) NOT NULL,
  details_summary     TEXT,
  form_payload        JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE TABLE IF NOT EXISTS panchang_order_pdfs (
  order_id            VARCHAR(32) PRIMARY KEY REFERENCES panchang_orders(order_id) ON DELETE CASCADE,
  file_name           VARCHAR(255) NOT NULL,
  mime_type           VARCHAR(80) NOT NULL DEFAULT 'application/pdf',
  pdf_data            BYTEA NOT NULL,
  uploaded_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS panchang_customer_otps (
  email VARCHAR(160) PRIMARY KEY,
  otp_code VARCHAR(12) NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE IF NOT EXISTS panchang_service_categories (
  id VARCHAR(64) PRIMARY KEY,
  name_gu VARCHAR(120) NOT NULL,
  name_en VARCHAR(120) NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 1,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS panchang_services_master (
  id VARCHAR(80) PRIMARY KEY,
  category_id VARCHAR(64) NOT NULL REFERENCES panchang_service_categories(id) ON UPDATE CASCADE,
  name_gu VARCHAR(255) NOT NULL,
  name_en VARCHAR(255) NOT NULL,
  rate_inr INTEGER NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 1,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
`;

export async function ensurePgSchema(): Promise<Pool | null> {
  const pool = getPgPool();
  if (!pool) return null;
  try {
    if (!globalThis.__jbpSchemaInitialized) {
      await pool.query(INIT_SQL);
      globalThis.__jbpSchemaInitialized = true;
    } else {
      await pool.query("SELECT 1");
    }
    return pool;
  } catch (err) {
    console.warn(
      "[Janmabhoomi Panchang] PostgreSQL temporarily unreachable, using local fallback:",
      err instanceof Error ? err.message : String(err)
    );
    return null;
  }
}
