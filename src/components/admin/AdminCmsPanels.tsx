"use client";

import React, { useState, useEffect, useCallback } from "react";
import { CalendarDays, Plus, Trash2, Save, Star, Mail, RefreshCw } from "lucide-react";
import type { CustomCalendarEvent } from "@/lib/server/cmsStore";
import type { RashifalSign } from "@/lib/data/rashifalData";
import type { EmailLogEntry } from "@/lib/server/emailNotifier";

export function CalendarCmsPanel({
  onToast,
}: {
  onToast: (t: { type: "ok" | "err"; text: string }) => void;
}) {
  const [events, setEvents] = useState<CustomCalendarEvent[]>([]);
  const [eventDate, setEventDate] = useState("2026-12-12");
  const [titleGu, setTitleGu] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [tithiGu, setTithiGu] = useState("");
  const [tithiEn, setTithiEn] = useState("");
  const [tag, setTag] = useState<CustomCalendarEvent["tag"]>("festival");
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/cms/calendar");
    if (res.ok) {
      const data = await res.json();
      setEvents(data.events || []);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/cms/calendar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eventDate, titleGu, titleEn, tithiGu, tithiEn, tag }),
      });
      if (res.ok) {
        onToast({ type: "ok", text: `Saved festival override for ${eventDate} to PostgreSQL!` });
        setTitleGu("");
        setTitleEn("");
        setTithiGu("");
        setTithiEn("");
        await load();
      } else {
        const err = await res.json();
        onToast({ type: "err", text: err.error || "Failed to save event." });
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/admin/cms/calendar?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      onToast({ type: "ok", text: "Calendar override removed." });
      await load();
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
      <form
        onSubmit={handleAdd}
        className="xl:col-span-5 rounded-lg border border-slate-200 bg-white p-5 space-y-3.5"
      >
        <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
          <CalendarDays className="h-4 w-4 text-[#016BB7]" />
          <h3 className="text-sm font-extrabold text-[#0C192C]">
            Add / Override Festival or Vrat
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Date *</label>
            <input
              type="date"
              required
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Category *</label>
            <select
              value={tag}
              onChange={(e) => setTag(e.target.value as CustomCalendarEvent["tag"])}
              className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
            >
              <option value="festival">Festival / Utsav</option>
              <option value="ekadashi">Ekadashi</option>
              <option value="poonam">Poonam</option>
              <option value="amavasya">Amavasya</option>
              <option value="holiday">Public Holiday</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Festival Title (Gujarati) *
          </label>
          <input
            type="text"
            required
            value={titleGu}
            onChange={(e) => setTitleGu(e.target.value)}
            placeholder="દા.ત. સૂર્ય ગ્રહણ / વિશેષ વ્રત"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Festival Title (English) *
          </label>
          <input
            type="text"
            required
            value={titleEn}
            onChange={(e) => setTitleEn(e.target.value)}
            placeholder="e.g. Special Vrat / Eclipse Note"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Tithi (Gujarati)</label>
            <input
              type="text"
              value={tithiGu}
              onChange={(e) => setTithiGu(e.target.value)}
              placeholder="માગશર સુદ ત્રીજ"
              className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Tithi (English)</label>
            <input
              type="text"
              value={tithiEn}
              onChange={(e) => setTithiEn(e.target.value)}
              placeholder="Magshar Sud Treej"
              className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#016BB7] hover:bg-[#015a99] text-white py-2.5 text-xs font-extrabold cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>{saving ? "Publishing..." : "Publish to Live VS 2083 Calendar"}</span>
        </button>
      </form>

      <div className="xl:col-span-7 rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-[#0C192C]">
            Published Custom Calendar Events ({events.length})
          </h3>
          <span className="text-[11px] font-semibold text-slate-500">
            Shown automatically on the 12-Month VS 2083 Calendar
          </span>
        </div>
        {events.length === 0 ? (
          <p className="p-8 text-center text-xs text-slate-500">
            No custom editorial overrides added yet. All 12 baseline VS 2083 months are live.
          </p>
        ) : (
          <div className="divide-y divide-slate-100">
            {events.map((ev) => (
              <div key={ev.id} className="px-4 py-3 flex items-center justify-between gap-3 text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-[#016BB7]">{ev.eventDate}</span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-700">
                      {ev.tag}
                    </span>
                  </div>
                  <p className="font-bold text-slate-800 mt-0.5">
                    {ev.titleGu} • {ev.titleEn}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(ev.id)}
                  className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                  aria-label="Delete event"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function RashifalCmsPanel({
  onToast,
}: {
  onToast: (t: { type: "ok" | "err"; text: string }) => void;
}) {
  const [signs, setSigns] = useState<RashifalSign[]>([]);
  const [selectedSlug, setSelectedSlug] = useState("mesh");
  const [form, setForm] = useState({
    dailyGu: "",
    dailyEn: "",
    weeklyGu: "",
    weeklyEn: "",
    yearlyGu: "",
    yearlyEn: "",
    luckyColorGu: "",
    luckyColorEn: "",
    luckyNumber: "",
  });
  const [saving, setSaving] = useState(false);

  const populate = useCallback((list: RashifalSign[], slug: string) => {
    const s = list.find((x) => x.slug === slug) || list[0];
    if (!s) return;
    setSelectedSlug(s.slug);
    setForm({
      dailyGu: s.daily.gu,
      dailyEn: s.daily.en,
      weeklyGu: s.weekly.gu,
      weeklyEn: s.weekly.en,
      yearlyGu: s.yearly2083.gu,
      yearlyEn: s.yearly2083.en,
      luckyColorGu: s.luckyColor.gu,
      luckyColorEn: s.luckyColor.en,
      luckyNumber: s.luckyNumber,
    });
  }, []);

  useEffect(() => {
    fetch("/api/admin/cms/rashifal")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.signs) {
          setSigns(data.signs);
          populate(data.signs, "mesh");
        }
      });
  }, [populate]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/cms/rashifal", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ signSlug: selectedSlug, ...form }),
      });
      if (res.ok) {
        onToast({
          type: "ok",
          text: `Updated ${selectedSlug.toUpperCase()} Rashifal successfully!`,
        });
        const refreshed = await fetch("/api/admin/cms/rashifal").then((r) => r.json());
        if (refreshed?.signs) setSigns(refreshed.signs);
      } else {
        onToast({ type: "err", text: "Failed to save Rashifal update." });
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {signs.map((s) => (
          <button
            key={s.slug}
            type="button"
            onClick={() => populate(signs, s.slug)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer border transition-colors ${
              selectedSlug === s.slug
                ? "bg-[#016BB7] text-white border-[#016BB7]"
                : "bg-white text-slate-700 border-slate-200 hover:border-[#016BB7]"
            }`}
          >
            {s.symbol} {s.name.gu} ({s.slug.charAt(0).toUpperCase() + s.slug.slice(1)})
          </button>
        ))}
      </div>

      <form
        onSubmit={handleSave}
        className="rounded-lg border border-slate-200 bg-white p-5 space-y-4"
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <div className="flex items-center gap-2">
            <Star className="h-4 w-4 text-[#016BB7]" />
            <h3 className="text-sm font-extrabold text-[#0C192C]">
              Bilingual Rashifal Editor — {selectedSlug.toUpperCase()}
            </h3>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#016BB7] hover:bg-[#015a99] text-white px-4 py-2 text-xs font-extrabold cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            <span>{saving ? "Saving..." : "Publish Live"}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Daily (Gujarati)</label>
            <textarea
              rows={3}
              value={form.dailyGu}
              onChange={(e) => setForm({ ...form, dailyGu: e.target.value })}
              className="w-full rounded-lg border border-slate-300 p-2.5"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Daily (English)</label>
            <textarea
              rows={3}
              value={form.dailyEn}
              onChange={(e) => setForm({ ...form, dailyEn: e.target.value })}
              className="w-full rounded-lg border border-slate-300 p-2.5"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Weekly (Gujarati)</label>
            <textarea
              rows={2}
              value={form.weeklyGu}
              onChange={(e) => setForm({ ...form, weeklyGu: e.target.value })}
              className="w-full rounded-lg border border-slate-300 p-2.5"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Weekly (English)</label>
            <textarea
              rows={2}
              value={form.weeklyEn}
              onChange={(e) => setForm({ ...form, weeklyEn: e.target.value })}
              className="w-full rounded-lg border border-slate-300 p-2.5"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Yearly VS 2083 (Gujarati)</label>
            <textarea
              rows={2}
              value={form.yearlyGu}
              onChange={(e) => setForm({ ...form, yearlyGu: e.target.value })}
              className="w-full rounded-lg border border-slate-300 p-2.5"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Yearly VS 2083 (English)</label>
            <textarea
              rows={2}
              value={form.yearlyEn}
              onChange={(e) => setForm({ ...form, yearlyEn: e.target.value })}
              className="w-full rounded-lg border border-slate-300 p-2.5"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Lucky Color (Gujarati)</label>
            <input
              type="text"
              value={form.luckyColorGu}
              onChange={(e) => setForm({ ...form, luckyColorGu: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Lucky Color (English)</label>
            <input
              type="text"
              value={form.luckyColorEn}
              onChange={(e) => setForm({ ...form, luckyColorEn: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Lucky Number</label>
            <input
              type="text"
              value={form.luckyNumber}
              onChange={(e) => setForm({ ...form, luckyNumber: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono"
            />
          </div>
        </div>
      </form>
    </div>
  );
}

export function EmailLogsPanel() {
  const [logs, setLogs] = useState<EmailLogEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/emails");
      if (res.ok) {
        const data = await res.json();
        setLogs(data.logs || []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Mail className="h-4 w-4 text-[#016BB7]" />
          <h3 className="text-sm font-extrabold text-[#0C192C]">
            Sent Emails ({logs.length})
          </h3>
        </div>
        <button
          type="button"
          onClick={load}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <RefreshCw className={`h-3 w-3 ${loading ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </button>
      </div>

      {logs.length === 0 ? (
        <p className="p-8 text-center text-xs text-slate-500">
          No automated emails logged yet. Complete a checkout, mark an order Ready, or request a Customer OTP to see live email logs here.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F5F7FA] text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-4 py-2.5 font-bold">Time</th>
                <th className="px-4 py-2.5 font-bold">Event</th>
                <th className="px-4 py-2.5 font-bold">Recipient</th>
                <th className="px-4 py-2.5 font-bold">Subject</th>
                <th className="px-4 py-2.5 font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {logs.map((l) => (
                <tr key={l.id} className="hover:bg-slate-50">
                  <td className="px-4 py-2.5 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                    {l.sentAt.replace("T", " ").slice(0, 19)}
                  </td>
                  <td className="px-4 py-2.5 whitespace-nowrap">
                    <span className="inline-block whitespace-nowrap rounded bg-blue-50 text-[#016BB7] px-2 py-0.5 text-[10px] font-bold">
                      {l.eventType === "ORDER_CONFIRMED"
                        ? "Order Confirmed"
                        : l.eventType === "REPORT_READY"
                        ? "Report Ready"
                        : l.eventType === "CUSTOMER_OTP"
                        ? "Login Code (OTP)"
                        : l.eventType}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 font-semibold text-slate-800">{l.recipientEmail}</td>
                  <td className="px-4 py-2.5 text-slate-700">{l.subject}</td>
                  <td className="px-4 py-2.5 whitespace-nowrap">
                    <span
                      className={`inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        l.providerStatus === "sent_resend"
                          ? "bg-emerald-100 text-emerald-800"
                          : l.providerStatus === "sandbox_logged"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-rose-100 text-rose-800"
                      }`}
                    >
                      {l.providerStatus === "sent_resend"
                        ? "Sent"
                        : l.providerStatus === "sandbox_logged"
                        ? "Saved (Test Mode)"
                        : "Failed"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
