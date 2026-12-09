-- Production PostgreSQL Schema for Janmabhoomi Panchang Orders & PDF Vault
-- Compatible with local Docker PostgreSQL, Neon, Supabase, Render, and Hostinger PostgreSQL

CREATE TABLE IF NOT EXISTS panchang_orders (
  order_id            VARCHAR(32) PRIMARY KEY,
  invoice_no          VARCHAR(32) UNIQUE,
  customer_name       VARCHAR(160) NOT NULL,
  email               VARCHAR(160) NOT NULL,
  phone               VARCHAR(40) NOT NULL,
  payment_method      VARCHAR(80) NOT NULL DEFAULT 'Razorpay',
  payment_status      VARCHAR(24) NOT NULL DEFAULT 'pending', -- pending | paid | failed
  razorpay_order_id   VARCHAR(80),
  razorpay_payment_id VARCHAR(80),
  subtotal_inr        INTEGER NOT NULL,
  gst_inr             INTEGER NOT NULL,
  total_inr           INTEGER NOT NULL,
  status              VARCHAR(32) NOT NULL DEFAULT 'pending_payment', -- pending_payment | confirmed | calculating | review | ready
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

-- Vercel-serverless-safe PDF storage inside PostgreSQL
CREATE TABLE IF NOT EXISTS panchang_order_pdfs (
  order_id            VARCHAR(32) PRIMARY KEY REFERENCES panchang_orders(order_id) ON DELETE CASCADE,
  file_name           VARCHAR(255) NOT NULL,
  mime_type           VARCHAR(80) NOT NULL DEFAULT 'application/pdf',
  pdf_data            BYTEA NOT NULL,
  uploaded_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_panchang_orders_status ON panchang_orders(status);
CREATE INDEX IF NOT EXISTS idx_panchang_orders_email ON panchang_orders(email);
CREATE INDEX IF NOT EXISTS idx_panchang_orders_razorpay_order ON panchang_orders(razorpay_order_id);
CREATE INDEX IF NOT EXISTS idx_panchang_orders_created_at ON panchang_orders(created_at DESC);

-- Phase 7: Editorial CMS Tables (Calendar & Festivals + Bilingual Rashifal)
CREATE TABLE IF NOT EXISTS panchang_calendar_events (
  id                  VARCHAR(64) PRIMARY KEY,
  event_date          VARCHAR(16) NOT NULL,
  title_gu            VARCHAR(255) NOT NULL,
  title_en            VARCHAR(255) NOT NULL,
  tithi_gu            VARCHAR(160) NOT NULL DEFAULT '',
  tithi_en            VARCHAR(160) NOT NULL DEFAULT '',
  tag                 VARCHAR(32) NOT NULL DEFAULT 'festival',
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS panchang_rashifal_overrides (
  sign_slug           VARCHAR(32) PRIMARY KEY,
  daily_gu            TEXT NOT NULL,
  daily_en            TEXT NOT NULL,
  weekly_gu           TEXT NOT NULL,
  weekly_en           TEXT NOT NULL,
  yearly_gu           TEXT NOT NULL,
  yearly_en           TEXT NOT NULL,
  lucky_color_gu      VARCHAR(80) NOT NULL,
  lucky_color_en      VARCHAR(80) NOT NULL,
  lucky_number        VARCHAR(16) NOT NULL,
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Phase 8: Automated Email Notification Audit Log
CREATE TABLE IF NOT EXISTS panchang_email_logs (
  id                  VARCHAR(64) PRIMARY KEY,
  order_id            VARCHAR(32),
  recipient_email     VARCHAR(160) NOT NULL,
  event_type          VARCHAR(40) NOT NULL,
  subject             VARCHAR(255) NOT NULL,
  provider_status     VARCHAR(32) NOT NULL,
  preview_note        TEXT NOT NULL DEFAULT '',
  sent_at             TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_panchang_email_logs_sent_at ON panchang_email_logs(sent_at DESC);

-- Phase 8 Hardening: Serverless-Safe Customer OTP Table
CREATE TABLE IF NOT EXISTS panchang_customer_otps (
  email               VARCHAR(160) PRIMARY KEY,
  otp_code            VARCHAR(12) NOT NULL,
  expires_at          TIMESTAMPTZ NOT NULL
);

-- Services Master & Categories (Admin-Managed Rates & Bilingual Titles)
CREATE TABLE IF NOT EXISTS panchang_service_categories (
  id                  VARCHAR(64) PRIMARY KEY,
  name_gu             VARCHAR(120) NOT NULL,
  name_en             VARCHAR(120) NOT NULL,
  display_order       INTEGER NOT NULL DEFAULT 1,
  is_active           BOOLEAN NOT NULL DEFAULT TRUE,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS panchang_services_master (
  id                  VARCHAR(80) PRIMARY KEY,
  category_id         VARCHAR(64) NOT NULL REFERENCES panchang_service_categories(id) ON UPDATE CASCADE,
  name_gu             VARCHAR(255) NOT NULL,
  name_en             VARCHAR(255) NOT NULL,
  rate_inr            INTEGER NOT NULL,
  display_order       INTEGER NOT NULL DEFAULT 1,
  is_active           BOOLEAN NOT NULL DEFAULT TRUE,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_panchang_services_cat ON panchang_services_master(category_id, display_order);
