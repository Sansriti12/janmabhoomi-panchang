import { ensurePgSchema } from "@/lib/server/db";

export interface ServiceCategory {
  id: string;
  nameGu: string;
  nameEn: string;
  displayOrder: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ServiceMasterItem {
  id: string; // service code e.g. sm=1, melapak/lagna, mahurat/lagna?opt=3
  categoryId: string;
  nameGu: string;
  nameEn: string;
  rateInr: number;
  displayOrder: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

const NOW_ISO = new Date().toISOString();

export const DEFAULT_CATEGORIES: ServiceCategory[] = [
  { id: "kundli", nameGu: "કુંડળી", nameEn: "Kundli", displayOrder: 1, isActive: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: "melapak", nameGu: "મેળાપક", nameEn: "Melapak", displayOrder: 2, isActive: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: "muhurat", nameGu: "મુહૂર્ત", nameEn: "Muhurat", displayOrder: 3, isActive: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: "tithi", nameGu: "તિથિ અને રાશી", nameEn: "Tithi & Rashi", displayOrder: 4, isActive: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: "panchang_book", nameGu: "પંચાંગ ૨૦૮૩ પુસ્તિકા", nameEn: "VS 2083 Panchang Book", displayOrder: 5, isActive: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
];

export const DEFAULT_SERVICES_MASTER: ServiceMasterItem[] = [
  { id: "sm=1", categoryId: "kundli", nameGu: "નિરયન ગણિત પદ્ધતિ (ભારત)", nameEn: "Nirayan Ganit Paddhati (India)", rateInr: 649, displayOrder: 1, isActive: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: "sm=2", categoryId: "kundli", nameGu: "નિરયન ગણિત + ભાવફળ (ભારત)", nameEn: "Nirayan Ganit Paddhati + Bhavfal (India)", rateInr: 885, displayOrder: 2, isActive: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: "sm=12", categoryId: "kundli", nameGu: "કુંડળી પરદેશ — નિરયન ગણિત (ફક્ત)", nameEn: "Kundli Pardes — Nirayan Ganit Only", rateInr: 1239, displayOrder: 3, isActive: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: "sm=13", categoryId: "kundli", nameGu: "કુંડળી પરદેશ — નિરયન ગણિત + ભાવફળ (ભારત ડિલિવરી)", nameEn: "Kundli Pardes — Nirayan Ganit + Bhavfal (India Delivery)", rateInr: 1829, displayOrder: 4, isActive: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: "sm=14", categoryId: "kundli", nameGu: "કુંડળી પરદેશ — નિરયન ગણિત + ભાવફળ (વિદેશ ડિલિવરી)", nameEn: "Kundli Pardes — Nirayan Ganit + Bhavfal (International)", rateInr: 2183, displayOrder: 5, isActive: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: "melapak/lagna", categoryId: "melapak", nameGu: "લગ્ન મેળાપક (૩૬ ગુણ અષ્ટકૂટ)", nameEn: "Lagna Melapak (36-Point Horoscope Matching)", rateInr: 885, displayOrder: 6, isActive: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: "mahurat/lagna?opt=3", categoryId: "muhurat", nameGu: "લગ્ન મુહૂર્ત (૩ માસ)", nameEn: "Lagna Muhurat (3 Months)", rateInr: 885, displayOrder: 7, isActive: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: "mahurat/lagna?opt=6", categoryId: "muhurat", nameGu: "લગ્ન મુહૂર્ત (૬ માસ)", nameEn: "Lagna Muhurat (6 Months)", rateInr: 1416, displayOrder: 8, isActive: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: "mahurat/upnayan", categoryId: "muhurat", nameGu: "ઉપનયન (જનોઈ) મુહૂર્ત (૩ માસ)", nameEn: "Upnayan (Thread Ceremony) Muhurat (3 Months)", rateInr: 885, displayOrder: 9, isActive: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: "mahurat/kumbh", categoryId: "muhurat", nameGu: "કુંભ / ગૃહારંભ મુહૂર્ત (૧ તારીખ)", nameEn: "Kumbh / Gruharambh Muhurat (1 Date)", rateInr: 708, displayOrder: 10, isActive: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: "tithi/samvat_tarikh", categoryId: "tithi", nameGu: "સંવત-તિથિ પરથી અંગ્રેજી તારીખ", nameEn: "Vikram Samvat & Tithi to English Date", rateInr: 177, displayOrder: 11, isActive: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: "tithi/tarikh_samvat", categoryId: "tithi", nameGu: "અંગ્રેજી તારીખ પરથી સંવત-તિથિ", nameEn: "English Date to Vikram Samvat & Tithi", rateInr: 177, displayOrder: 12, isActive: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: "tithi/rashi", categoryId: "tithi", nameGu: "જન્મ રાશી અને નક્ષત્ર ગણતરી", nameEn: "Official Janma Rashi & Nakshatra Lookup", rateInr: 177, displayOrder: 13, isActive: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: "panchang/vs2083-print-india", categoryId: "panchang_book", nameGu: "વિ. સં. ૨૦૮૩ પ્રિન્ટ પુસ્તિકા — ભારત ડિલિવરી", nameEn: "VS 2083 Annual Print Book — India Delivery", rateInr: 180, displayOrder: 14, isActive: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: "panchang/vs2083-combo", categoryId: "panchang_book", nameGu: "વિ. સં. ૨૦૮૩ કોમ્બો — પ્રિન્ટ + ડિજિટલ PDF", nameEn: "VS 2083 Combo — Print Book + Digital PDF", rateInr: 250, displayOrder: 15, isActive: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: "panchang/vs2083-digital", categoryId: "panchang_book", nameGu: "વિ. સં. ૨૦૮૩ માત્ર ડિજિટલ PDF", nameEn: "VS 2083 Digital E-Panchang PDF Only", rateInr: 120, displayOrder: 16, isActive: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
  { id: "panchang/vs2083-print-intl", categoryId: "panchang_book", nameGu: "વિ. સં. ૨૦૮૩ પ્રિન્ટ પુસ્તિકા — વિદેશ ડિલિવરી", nameEn: "VS 2083 Annual Print Book — International", rateInr: 950, displayOrder: 17, isActive: true, createdAt: NOW_ISO, updatedAt: NOW_ISO },
];

declare global {
  var __jbpMemoryCategories: ServiceCategory[] | undefined;
  var __jbpMemoryServices: ServiceMasterItem[] | undefined;
  var __jbpCatalogSeeded: boolean | undefined;
}

async function seedCatalogIfEmpty() {
  const pool = await ensurePgSchema();
  if (!pool) return;
  if (globalThis.__jbpCatalogSeeded) return;

  const catCount = await pool.query("SELECT COUNT(*)::int AS cnt FROM panchang_service_categories");
  if ((catCount.rows[0]?.cnt ?? 0) === 0) {
    for (const c of DEFAULT_CATEGORIES) {
      await pool.query(
        `INSERT INTO panchang_service_categories (id, name_gu, name_en, display_order, is_active)
         VALUES ($1,$2,$3,$4,$5) ON CONFLICT (id) DO NOTHING`,
        [c.id, c.nameGu, c.nameEn, c.displayOrder, c.isActive]
      );
    }
  }

  const svcCount = await pool.query("SELECT COUNT(*)::int AS cnt FROM panchang_services_master");
  if ((svcCount.rows[0]?.cnt ?? 0) === 0) {
    for (const s of DEFAULT_SERVICES_MASTER) {
      await pool.query(
        `INSERT INTO panchang_services_master (id, category_id, name_gu, name_en, rate_inr, display_order, is_active)
         VALUES ($1,$2,$3,$4,$5,$6,$7) ON CONFLICT (id) DO NOTHING`,
        [s.id, s.categoryId, s.nameGu, s.nameEn, s.rateInr, s.displayOrder, s.isActive]
      );
    }
  }
  globalThis.__jbpCatalogSeeded = true;
}

export async function listCategories(): Promise<ServiceCategory[]> {
  const pool = await ensurePgSchema();
  if (pool) {
    await seedCatalogIfEmpty();
    const res = await pool.query(
      "SELECT * FROM panchang_service_categories ORDER BY display_order ASC, created_at ASC"
    );
    return res.rows.map((r) => ({
      id: r.id,
      nameGu: r.name_gu,
      nameEn: r.name_en,
      displayOrder: Number(r.display_order),
      isActive: Boolean(r.is_active),
      createdAt: new Date(r.created_at).toISOString(),
      updatedAt: new Date(r.updated_at).toISOString(),
    }));
  }
  if (!globalThis.__jbpMemoryCategories) {
    globalThis.__jbpMemoryCategories = [...DEFAULT_CATEGORIES];
  }
  return [...globalThis.__jbpMemoryCategories].sort((a, b) => a.displayOrder - b.displayOrder);
}

export async function upsertCategory(input: {
  id: string;
  nameGu: string;
  nameEn: string;
  displayOrder: number;
  isActive: boolean;
}): Promise<ServiceCategory> {
  const now = new Date().toISOString();
  const cleanId = input.id.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "_");
  const pool = await ensurePgSchema();
  if (pool) {
    await seedCatalogIfEmpty();
    const res = await pool.query(
      `INSERT INTO panchang_service_categories (id, name_gu, name_en, display_order, is_active, updated_at)
       VALUES ($1,$2,$3,$4,$5,NOW())
       ON CONFLICT (id) DO UPDATE SET
         name_gu = EXCLUDED.name_gu,
         name_en = EXCLUDED.name_en,
         display_order = EXCLUDED.display_order,
         is_active = EXCLUDED.is_active,
         updated_at = NOW()
       RETURNING *`,
      [cleanId, input.nameGu.trim(), input.nameEn.trim(), input.displayOrder, input.isActive]
    );
    const r = res.rows[0];
    return {
      id: r.id,
      nameGu: r.name_gu,
      nameEn: r.name_en,
      displayOrder: Number(r.display_order),
      isActive: Boolean(r.is_active),
      createdAt: new Date(r.created_at).toISOString(),
      updatedAt: new Date(r.updated_at).toISOString(),
    };
  }
  const list = await listCategories();
  const idx = list.findIndex((c) => c.id === cleanId);
  const item: ServiceCategory = {
    id: cleanId,
    nameGu: input.nameGu.trim(),
    nameEn: input.nameEn.trim(),
    displayOrder: input.displayOrder,
    isActive: input.isActive,
    createdAt: idx >= 0 ? list[idx].createdAt : now,
    updatedAt: now,
  };
  if (idx >= 0) list[idx] = item;
  else list.push(item);
  globalThis.__jbpMemoryCategories = list;
  return item;
}

export async function deleteCategory(id: string): Promise<{ ok: boolean; error?: string }> {
  const pool = await ensurePgSchema();
  if (pool) {
    const linked = await pool.query(
      "SELECT COUNT(*)::int AS cnt FROM panchang_services_master WHERE category_id = $1",
      [id]
    );
    if ((linked.rows[0]?.cnt ?? 0) > 0) {
      return { ok: false, error: "Cannot delete category while services are assigned to it." };
    }
    await pool.query("DELETE FROM panchang_service_categories WHERE id = $1", [id]);
    return { ok: true };
  }
  const services = await listServices();
  if (services.some((s) => s.categoryId === id)) {
    return { ok: false, error: "Cannot delete category while services are assigned to it." };
  }
  const list = (await listCategories()).filter((c) => c.id !== id);
  globalThis.__jbpMemoryCategories = list;
  return { ok: true };
}

export async function listServices(): Promise<ServiceMasterItem[]> {
  const pool = await ensurePgSchema();
  if (pool) {
    await seedCatalogIfEmpty();
    const res = await pool.query(
      "SELECT * FROM panchang_services_master ORDER BY display_order ASC, created_at ASC"
    );
    return res.rows.map((r) => ({
      id: r.id,
      categoryId: r.category_id,
      nameGu: r.name_gu,
      nameEn: r.name_en,
      rateInr: Number(r.rate_inr),
      displayOrder: Number(r.display_order),
      isActive: Boolean(r.is_active),
      createdAt: new Date(r.created_at).toISOString(),
      updatedAt: new Date(r.updated_at).toISOString(),
    }));
  }
  if (!globalThis.__jbpMemoryServices) {
    globalThis.__jbpMemoryServices = [...DEFAULT_SERVICES_MASTER];
  }
  return [...globalThis.__jbpMemoryServices].sort((a, b) => a.displayOrder - b.displayOrder);
}

export async function upsertService(input: {
  id: string;
  categoryId: string;
  nameGu: string;
  nameEn: string;
  rateInr: number;
  displayOrder: number;
  isActive: boolean;
}): Promise<ServiceMasterItem> {
  const now = new Date().toISOString();
  const cleanId = input.id.trim();
  const pool = await ensurePgSchema();
  if (pool) {
    await seedCatalogIfEmpty();
    const res = await pool.query(
      `INSERT INTO panchang_services_master (id, category_id, name_gu, name_en, rate_inr, display_order, is_active, updated_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,NOW())
       ON CONFLICT (id) DO UPDATE SET
         category_id = EXCLUDED.category_id,
         name_gu = EXCLUDED.name_gu,
         name_en = EXCLUDED.name_en,
         rate_inr = EXCLUDED.rate_inr,
         display_order = EXCLUDED.display_order,
         is_active = EXCLUDED.is_active,
         updated_at = NOW()
       RETURNING *`,
      [
        cleanId,
        input.categoryId.trim(),
        input.nameGu.trim(),
        input.nameEn.trim(),
        Math.max(0, Math.round(Number(input.rateInr) || 0)),
        Math.max(1, Math.round(Number(input.displayOrder) || 1)),
        Boolean(input.isActive),
      ]
    );
    const r = res.rows[0];
    return {
      id: r.id,
      categoryId: r.category_id,
      nameGu: r.name_gu,
      nameEn: r.name_en,
      rateInr: Number(r.rate_inr),
      displayOrder: Number(r.display_order),
      isActive: Boolean(r.is_active),
      createdAt: new Date(r.created_at).toISOString(),
      updatedAt: new Date(r.updated_at).toISOString(),
    };
  }
  const list = await listServices();
  const idx = list.findIndex((s) => s.id === cleanId);
  const item: ServiceMasterItem = {
    id: cleanId,
    categoryId: input.categoryId.trim(),
    nameGu: input.nameGu.trim(),
    nameEn: input.nameEn.trim(),
    rateInr: Math.max(0, Math.round(Number(input.rateInr) || 0)),
    displayOrder: Math.max(1, Math.round(Number(input.displayOrder) || 1)),
    isActive: Boolean(input.isActive),
    createdAt: idx >= 0 ? list[idx].createdAt : now,
    updatedAt: now,
  };
  if (idx >= 0) list[idx] = item;
  else list.push(item);
  globalThis.__jbpMemoryServices = list;
  return item;
}

export async function deleteService(id: string): Promise<void> {
  const pool = await ensurePgSchema();
  if (pool) {
    await pool.query("DELETE FROM panchang_services_master WHERE id = $1", [id]);
    return;
  }
  const list = (await listServices()).filter((s) => s.id !== id);
  globalThis.__jbpMemoryServices = list;
}
