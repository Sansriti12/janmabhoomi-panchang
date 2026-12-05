import { ensurePgSchema, isPostgresConfigured } from "@/lib/server/db";
import { RASHIFAL_SIGNS, RashifalSign } from "@/lib/data/rashifalData";

export interface CustomCalendarEvent {
  id: string;
  eventDate: string; // YYYY-MM-DD
  titleGu: string;
  titleEn: string;
  tithiGu: string;
  tithiEn: string;
  tag: "ekadashi" | "poonam" | "amavasya" | "festival" | "holiday";
}

export interface RashifalOverride {
  signSlug: string;
  dailyGu: string;
  dailyEn: string;
  weeklyGu: string;
  weeklyEn: string;
  yearlyGu: string;
  yearlyEn: string;
  luckyColorGu: string;
  luckyColorEn: string;
  luckyNumber: string;
  updatedAt: string;
}

const CMS_INIT_SQL = `
CREATE TABLE IF NOT EXISTS panchang_calendar_events (
  id           VARCHAR(64) PRIMARY KEY,
  event_date   VARCHAR(16) NOT NULL,
  title_gu     VARCHAR(255) NOT NULL,
  title_en     VARCHAR(255) NOT NULL,
  tithi_gu     VARCHAR(160) NOT NULL DEFAULT '',
  tithi_en     VARCHAR(160) NOT NULL DEFAULT '',
  tag          VARCHAR(32) NOT NULL DEFAULT 'festival',
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS panchang_rashifal_overrides (
  sign_slug       VARCHAR(32) PRIMARY KEY,
  daily_gu        TEXT NOT NULL,
  daily_en        TEXT NOT NULL,
  weekly_gu       TEXT NOT NULL,
  weekly_en       TEXT NOT NULL,
  yearly_gu       TEXT NOT NULL,
  yearly_en       TEXT NOT NULL,
  lucky_color_gu  VARCHAR(80) NOT NULL,
  lucky_color_en  VARCHAR(80) NOT NULL,
  lucky_number    VARCHAR(16) NOT NULL,
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
`;

declare global {
  // eslint-disable-next-line no-var
  var __jbpCmsInitialized: boolean | undefined;
  // eslint-disable-next-line no-var
  var __jbpMemCalendarEvents: CustomCalendarEvent[] | undefined;
  // eslint-disable-next-line no-var
  var __jbpMemRashifalOverrides: Map<string, RashifalOverride> | undefined;
}

async function ensureCmsTables() {
  if (!isPostgresConfigured()) return null;
  const pool = await ensurePgSchema();
  if (!pool) return null;
  if (!globalThis.__jbpCmsInitialized) {
    await pool.query(CMS_INIT_SQL);
    globalThis.__jbpCmsInitialized = true;
  }
  return pool;
}

export async function listCustomCalendarEvents(): Promise<CustomCalendarEvent[]> {
  const pool = await ensureCmsTables();
  if (pool) {
    const res = await pool.query(
      "SELECT * FROM panchang_calendar_events ORDER BY event_date ASC"
    );
    return res.rows.map((r) => ({
      id: r.id,
      eventDate: r.event_date,
      titleGu: r.title_gu,
      titleEn: r.title_en,
      tithiGu: r.tithi_gu || "",
      tithiEn: r.tithi_en || "",
      tag: r.tag,
    }));
  }
  return globalThis.__jbpMemCalendarEvents || [];
}

export async function upsertCustomCalendarEvent(
  ev: Omit<CustomCalendarEvent, "id"> & { id?: string }
): Promise<CustomCalendarEvent> {
  const full: CustomCalendarEvent = {
    id: ev.id || `cal-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    eventDate: ev.eventDate,
    titleGu: ev.titleGu,
    titleEn: ev.titleEn,
    tithiGu: ev.tithiGu,
    tithiEn: ev.tithiEn,
    tag: ev.tag,
  };

  const pool = await ensureCmsTables();
  if (pool) {
    await pool.query(
      `INSERT INTO panchang_calendar_events (id, event_date, title_gu, title_en, tithi_gu, tithi_en, tag, updated_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,NOW())
       ON CONFLICT (id) DO UPDATE SET
         event_date = EXCLUDED.event_date,
         title_gu = EXCLUDED.title_gu,
         title_en = EXCLUDED.title_en,
         tithi_gu = EXCLUDED.tithi_gu,
         tithi_en = EXCLUDED.tithi_en,
         tag = EXCLUDED.tag,
         updated_at = NOW()`,
      [full.id, full.eventDate, full.titleGu, full.titleEn, full.tithiGu, full.tithiEn, full.tag]
    );
    return full;
  }

  const list = globalThis.__jbpMemCalendarEvents || [];
  const next = [full, ...list.filter((x) => x.id !== full.id)];
  globalThis.__jbpMemCalendarEvents = next;
  return full;
}

export async function deleteCustomCalendarEvent(id: string): Promise<void> {
  const pool = await ensureCmsTables();
  if (pool) {
    await pool.query("DELETE FROM panchang_calendar_events WHERE id = $1", [id]);
    return;
  }
  globalThis.__jbpMemCalendarEvents = (globalThis.__jbpMemCalendarEvents || []).filter(
    (x) => x.id !== id
  );
}

export async function getMergedRashifalSigns(): Promise<RashifalSign[]> {
  const overrides = new Map<string, RashifalOverride>();
  const pool = await ensureCmsTables();
  if (pool) {
    const res = await pool.query("SELECT * FROM panchang_rashifal_overrides");
    for (const r of res.rows) {
      overrides.set(r.sign_slug, {
        signSlug: r.sign_slug,
        dailyGu: r.daily_gu,
        dailyEn: r.daily_en,
        weeklyGu: r.weekly_gu,
        weeklyEn: r.weekly_en,
        yearlyGu: r.yearly_gu,
        yearlyEn: r.yearly_en,
        luckyColorGu: r.lucky_color_gu,
        luckyColorEn: r.lucky_color_en,
        luckyNumber: r.lucky_number,
        updatedAt: new Date(r.updated_at).toISOString(),
      });
    }
  } else if (globalThis.__jbpMemRashifalOverrides) {
    for (const [k, v] of globalThis.__jbpMemRashifalOverrides.entries()) {
      overrides.set(k, v);
    }
  }

  return RASHIFAL_SIGNS.map((base) => {
    const ov = overrides.get(base.slug);
    if (!ov) return base;
    return {
      ...base,
      daily: { gu: ov.dailyGu, en: ov.dailyEn },
      weekly: { gu: ov.weeklyGu, en: ov.weeklyEn },
      yearly2083: { gu: ov.yearlyGu, en: ov.yearlyEn },
      luckyColor: { gu: ov.luckyColorGu, en: ov.luckyColorEn },
      luckyNumber: ov.luckyNumber,
    };
  });
}

export async function saveRashifalOverride(ov: Omit<RashifalOverride, "updatedAt">): Promise<RashifalOverride> {
  const full: RashifalOverride = { ...ov, updatedAt: new Date().toISOString() };
  const pool = await ensureCmsTables();
  if (pool) {
    await pool.query(
      `INSERT INTO panchang_rashifal_overrides (
        sign_slug, daily_gu, daily_en, weekly_gu, weekly_en, yearly_gu, yearly_en,
        lucky_color_gu, lucky_color_en, lucky_number, updated_at
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,NOW())
      ON CONFLICT (sign_slug) DO UPDATE SET
        daily_gu = EXCLUDED.daily_gu,
        daily_en = EXCLUDED.daily_en,
        weekly_gu = EXCLUDED.weekly_gu,
        weekly_en = EXCLUDED.weekly_en,
        yearly_gu = EXCLUDED.yearly_gu,
        yearly_en = EXCLUDED.yearly_en,
        lucky_color_gu = EXCLUDED.lucky_color_gu,
        lucky_color_en = EXCLUDED.lucky_color_en,
        lucky_number = EXCLUDED.lucky_number,
        updated_at = NOW()`,
      [
        full.signSlug,
        full.dailyGu,
        full.dailyEn,
        full.weeklyGu,
        full.weeklyEn,
        full.yearlyGu,
        full.yearlyEn,
        full.luckyColorGu,
        full.luckyColorEn,
        full.luckyNumber,
      ]
    );
    return full;
  }

  if (!globalThis.__jbpMemRashifalOverrides) {
    globalThis.__jbpMemRashifalOverrides = new Map();
  }
  globalThis.__jbpMemRashifalOverrides.set(full.signSlug, full);
  return full;
}
