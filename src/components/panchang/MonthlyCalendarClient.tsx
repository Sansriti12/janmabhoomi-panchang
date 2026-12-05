"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { CalendarDays, Sparkles, Star, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Locale } from "@/lib/i18n/config";
import { CalendarFestivalDay } from "@/lib/data/panchangData";
import { FULL_VS2083_CALENDARS } from "@/lib/data/vs2083Calendar";
import type { CustomCalendarEvent } from "@/lib/server/cmsStore";

const WEEKDAYS_GU = ["રવિ", "સોમ", "મંગળ", "બુધ", "ગુરુ", "શુક્ર", "શનિ"];
const WEEKDAYS_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function MonthlyCalendarClient({ lang }: { lang: Locale }) {
  const isGu = lang === "gu";
  // Default to December 2026 (index 1 in Nov 2026..Oct 2027)
  const [monthIdx, setMonthIdx] = useState(1);
  const [filterTag, setFilterTag] = useState<string>("all");
  const [customEvents, setCustomEvents] = useState<CustomCalendarEvent[]>([]);
  const [selectedDay, setSelectedDay] = useState<CalendarFestivalDay | null>(
    FULL_VS2083_CALENDARS[1].highlights[1]
  );

  useEffect(() => {
    fetch("/api/cms/calendar")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data?.events)) {
          setCustomEvents(data.events);
        }
      })
      .catch(() => {});
  }, []);

  const baseMonth = FULL_VS2083_CALENDARS[monthIdx];

  // Merge baseline VS 2083 highlights with live CMS editorial overrides for this month
  const mergedHighlights = useMemo(() => {
    const byDate = new Map<string, CalendarFestivalDay>();
    for (const h of baseMonth.highlights) {
      byDate.set(h.date, h);
    }
    for (const ev of customEvents) {
      if (ev.eventDate.startsWith(baseMonth.monthKey)) {
        const dayNum = Number(ev.eventDate.split("-")[2]) || 1;
        byDate.set(ev.eventDate, {
          date: ev.eventDate,
          dayNum,
          gujaratiTithi: {
            gu: ev.tithiGu || "વિશેષ પંચાંગ નોંધ",
            en: ev.tithiEn || "Special Panchang Note",
          },
          festival: { gu: ev.titleGu, en: ev.titleEn },
          tag: ev.tag,
        });
      }
    }
    return Array.from(byDate.values()).sort((a, b) => a.dayNum - b.dayNum);
  }, [baseMonth, customEvents]);

  const highlightMap = new Map(mergedHighlights.map((h) => [h.dayNum, h]));
  const filteredHighlights =
    filterTag === "all"
      ? mergedHighlights
      : mergedHighlights.filter((h) => h.tag === filterTag);

  const switchMonth = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(FULL_VS2083_CALENDARS.length - 1, nextIdx));
    setMonthIdx(clamped);
    setSelectedDay(FULL_VS2083_CALENDARS[clamped].highlights[0] || null);
  };

  const tagStyle = (tag?: string) => {
    switch (tag) {
      case "ekadashi":
        return "bg-amber-100 text-amber-900 border-amber-300";
      case "poonam":
        return "bg-blue-100 text-[#016BB7] border-blue-300";
      case "amavasya":
        return "bg-slate-200 text-slate-800 border-slate-300";
      case "holiday":
        return "bg-red-100 text-[#B83232] border-red-300";
      default:
        return "bg-emerald-100 text-emerald-900 border-emerald-300";
    }
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar: All 12 Months of Vikram Samvat 2083 */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-[#016BB7]/20 bg-white p-4 sm:p-5 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-[#016BB7]" />
            <h2 className="text-lg sm:text-xl font-extrabold text-[#1F2937]">
              {baseMonth.monthLabel[lang]}
            </h2>
            <span className="rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5 text-[10px] font-extrabold text-amber-800">
              {monthIdx + 1} / 12
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            {baseMonth.gujaratiMonthRange[lang]}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={monthIdx === 0}
            onClick={() => switchMonth(monthIdx - 1)}
            className="p-2 rounded-lg border border-slate-300 bg-white hover:bg-[#F0F6FA] disabled:opacity-40 cursor-pointer"
            aria-label="Previous Month"
          >
            <ChevronLeft className="h-4 w-4 text-[#016BB7]" />
          </button>

          <select
            value={monthIdx}
            onChange={(e) => switchMonth(Number(e.target.value))}
            aria-label="Select Vikram Samvat 2083 Month"
            className="rounded-lg border border-[#016BB7]/30 bg-[#F0F6FA] px-3 py-2 text-xs font-extrabold text-[#016BB7] focus:outline-none cursor-pointer"
          >
            {FULL_VS2083_CALENDARS.map((m, idx) => (
              <option key={m.monthKey} value={idx}>
                {m.monthLabel[lang]}
              </option>
            ))}
          </select>

          <button
            type="button"
            disabled={monthIdx === FULL_VS2083_CALENDARS.length - 1}
            onClick={() => switchMonth(monthIdx + 1)}
            className="p-2 rounded-lg border border-slate-300 bg-white hover:bg-[#F0F6FA] disabled:opacity-40 cursor-pointer"
            aria-label="Next Month"
          >
            <ChevronRight className="h-4 w-4 text-[#016BB7]" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Calendar Grid */}
        <div className="lg:col-span-8 rounded-2xl border border-[#016BB7]/20 bg-white p-4 sm:p-5 shadow-xs">
          <div className="grid grid-cols-7 gap-1.5 text-center mb-2">
            {(isGu ? WEEKDAYS_GU : WEEKDAYS_EN).map((day, idx) => (
              <div
                key={day}
                className={`py-1.5 text-xs font-extrabold rounded ${
                  idx === 0 ? "text-[#B83232] bg-red-50/70" : "text-[#016BB7] bg-[#F0F6FA]"
                }`}
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: baseMonth.startWeekday }).map((_, i) => (
              <div key={`empty-${i}`} className="h-16 sm:h-20 rounded-lg bg-slate-50/50" />
            ))}

            {Array.from({ length: baseMonth.daysInMonth }).map((_, idx) => {
              const dayNum = idx + 1;
              const event = highlightMap.get(dayNum);
              const isSelected = selectedDay?.dayNum === dayNum;
              const isSunday = (baseMonth.startWeekday + idx) % 7 === 0;

              return (
                <button
                  key={dayNum}
                  type="button"
                  onClick={() =>
                    setSelectedDay(
                      event || {
                        date: `${baseMonth.monthKey}-${String(dayNum).padStart(2, "0")}`,
                        dayNum,
                        gujaratiTithi: {
                          gu: "દૈનિક તિથિ — જન્મભૂમિ પંચાંગ",
                          en: "Regular Tithi — Janmabhoomi Panchang",
                        },
                      }
                    )
                  }
                  className={`h-16 sm:h-20 rounded-xl border p-1.5 text-left flex flex-col justify-between transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#016BB7] bg-[#F0F6FA] ring-2 ring-[#016BB7]/30"
                      : event
                      ? "border-amber-200 bg-amber-50/30 hover:border-[#016BB7]"
                      : "border-slate-200 hover:border-[#016BB7]/50 bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs sm:text-sm font-extrabold ${
                        isSunday ? "text-[#B83232]" : "text-[#1F2937]"
                      }`}
                    >
                      {dayNum}
                    </span>
                    {event && <span className="h-2 w-2 rounded-full bg-amber-500 shrink-0" />}
                  </div>
                  {event?.festival && (
                    <span className="text-[9px] sm:text-[10px] font-bold text-[#016BB7] line-clamp-2 leading-tight">
                      {event.festival[lang]}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Panel */}
        <div className="lg:col-span-4 space-y-4">
          {selectedDay && (
            <div className="rounded-2xl border-2 border-[#016BB7]/25 bg-gradient-to-br from-[#F0F6FA] to-white p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#016BB7]">
                  {selectedDay.date}
                </span>
                <Sparkles className="h-4 w-4 text-amber-600" />
              </div>
              <h3 className="text-base font-extrabold text-[#1F2937]">
                {selectedDay.festival
                  ? selectedDay.festival[lang]
                  : isGu
                  ? "સામાન્ય પંચાંગ દિવસ"
                  : "Regular Panchang Day"}
              </h3>
              <p className="text-xs font-semibold text-slate-600">
                {isGu ? "તિથિ: " : "Tithi: "}
                <span className="text-[#016BB7]">{selectedDay.gujaratiTithi[lang]}</span>
              </p>
              <Link
                href={`/${lang}/muhurat`}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#016BB7] hover:underline pt-1"
              >
                <span>{isGu ? "આ મહિનાના શુભ મુહૂર્ત પૂછો" : "Request Auspicious Muhurat"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}

          <div className="rounded-2xl border border-[#016BB7]/20 bg-white p-4 space-y-3">
            <div className="flex items-center gap-1.5">
              <Star className="h-4 w-4 text-amber-600" />
              <h3 className="text-sm font-extrabold text-[#1F2937]">
                {isGu ? "મુખ્ય વ્રત અને તહેવારો" : "Key Vrats & Festivals"}
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { key: "all", gu: "બધા", en: "All" },
                { key: "ekadashi", gu: "એકાદશી", en: "Ekadashi" },
                { key: "poonam", gu: "પૂનમ", en: "Poonam" },
                { key: "amavasya", gu: "અમાસ", en: "Amavasya" },
                { key: "festival", gu: "તહેવાર", en: "Festivals" },
                { key: "holiday", gu: "જાહેર રજા", en: "Holidays" },
              ].map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilterTag(f.key)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                    filterTag === f.key
                      ? "bg-[#016BB7] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {isGu ? f.gu : f.en}
                </button>
              ))}
            </div>

            <ul className="divide-y divide-slate-100">
              {filteredHighlights.map((item) => (
                <li
                  key={item.date}
                  onClick={() => setSelectedDay(item)}
                  className="py-2.5 flex items-start justify-between gap-2 cursor-pointer hover:bg-[#F0F6FA]/60 px-2 rounded-lg transition-colors"
                >
                  <div>
                    <p className="text-xs font-extrabold text-[#1F2937]">
                      {item.festival?.[lang]}
                    </p>
                    <p className="text-[11px] text-slate-500">{item.gujaratiTithi[lang]}</p>
                  </div>
                  <span
                    className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full border ${tagStyle(
                      item.tag
                    )}`}
                  >
                    {item.dayNum}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
