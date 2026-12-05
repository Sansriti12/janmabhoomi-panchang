import { NextResponse } from "next/server";
import { ensurePgSchema, isPostgresConfigured } from "@/lib/server/db";

export async function GET() {
  if (!isPostgresConfigured()) {
    return NextResponse.json({
      ok: true,
      storage: "local_fallback",
      postgresConfigured: false,
      note: "Set DATABASE_URL to enable persistent PostgreSQL storage.",
    });
  }

  try {
    const pool = await ensurePgSchema();
    const res = await pool!.query("SELECT current_database() AS db, NOW() AS now");
    return NextResponse.json({
      ok: true,
      storage: "postgresql",
      postgresConfigured: true,
      database: res.rows[0]?.db,
      serverTime: res.rows[0]?.now,
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        storage: "postgresql_error",
        postgresConfigured: true,
        error: err instanceof Error ? err.message : "Database connection failed",
      },
      { status: 500 }
    );
  }
}
