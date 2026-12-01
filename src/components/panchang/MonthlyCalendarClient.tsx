"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CalendarDays, Sparkles, Star, ArrowRight } from "lucide-react";
import { Locale } from "@/lib/i18n/config";
import { MONTHLY_CALENDARS, CalendarFestivalDay } from "@/lib/data/panchangData";

const WEEKDAYS_GU = ["રવિ", "સોમ", "મંગળ", "બુધ", "ગુરુ", "શુક્ર", "શનિ"];
const WEEKDAYS_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function MonthlyCalendarClient({ lang }: { lang: Locale }) {
  const isGu = lang === "gu";
  const [monthIdx, setMonthIdx] = useState(0);
  const [filterTag, setFilterTag] = useState<string>("all");
  const [selectedDay, setSelectedDay] = useState<CalendarFestivalDay | null>(
    MONTHLY_CALENDARS[0].highlights[1]
  );

  const month = MONTHLY_CALENDARS[monthIdx];
  const highlightMap = new Map(month.highlights.map((h) => [h.dayNum, h]));

  const filteredHighlights =
    filterTag === "all"
      ? month.highlights
      : month.highlights.filter((h) => h.tag === filterTag);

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
      {/* Controls Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-[#016BB7]/20 bg-white p-4 sm:p-5 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-[#016BB7]" />
            <h2 className="text-lg sm:text-xl font-extrabold text-[#1F2937]">
              {month.monthLabel[lang]}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            {month.gujaratiMonthRange[lang]}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {MONTHLY_CALENDARS.map((m, idx) => (
            <button
              key={m.monthKey}
              type="button"
              onClick={() => {
                setMonthIdx(idx);
                setSelectedDay(m.highlights[0] || null);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                monthIdx === idx
                  ? "bg-[#016BB7] text-white shadow-xs"
                  : "bg-[#F0F6FA] text-[#1F2937] hover:text-[#016BB7]"
              }`}
            >
              {m.monthLabel[lang]}
            </button>
          ))}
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
            {Array.from({ length: month.startWeekday }).map((_, i) => (
              <div key={`empty-${i}`} className="h-16 sm:h-20 rounded-lg bg-slate-50/50" />
            ))}

            {Array.from({ length: month.daysInMonth }).map((_, idx) => {
              const dayNum = idx + 1;
              const event = highlightMap.get(dayNum);
              const isSelected = selectedDay?.dayNum === dayNum;
              const isSunday = (month.startWeekday + idx) % 7 === 0;

              return (
                <button
                  key={dayNum}
                  type="button"
                  onClick={() =>
                    setSelectedDay(
                      event || {
                        date: `${month.monthKey}-${String(dayNum).padStart(2, "0")}`,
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
                    {event && (
                      <span className="h-2 w-2 rounded-full bg-amber-500 shrink-0" />
                    )}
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

        {/* Right Panel: Selected Day + Festival Filter List */}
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

          {/* Filter Pills */}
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
