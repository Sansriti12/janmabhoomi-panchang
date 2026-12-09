"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  Sun,
  Moon,
  Clock,
  Compass,
  MapPin,
  Share2,
  ArrowRight,
  AlertTriangle,
  Globe2,
  ChevronLeft,
  ChevronRight,
  Calendar,
} from "lucide-react";
import { Locale } from "@/lib/i18n/config";
import { PANCHANG_CITIES, PanchangCityKey } from "@/lib/data/panchangData";
import { computeDynamicPanchang } from "@/lib/panchang/astronomyEngine";

interface DailyPanchangPanelProps {
  lang: Locale;
  compact?: boolean;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function shiftDateIso(dateStr: string, deltaDays: number): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, (d || 1) + deltaDays));
  return dt.toISOString().slice(0, 10);
}

export function DailyPanchangPanel({ lang, compact = false }: DailyPanchangPanelProps) {
  const isGu = lang === "gu";
  const [selectedCity, setSelectedCity] = useState<PanchangCityKey>("mumbai");
  const [selectedDate, setSelectedDate] = useState<string>("2026-12-09");
  const [choghadiyaTab, setChoghadiyaTab] = useState<"day" | "night">("day");

  useEffect(() => {
    setSelectedDate(getTodayIso());
  }, []);

  const data = useMemo(
    () => computeDynamicPanchang(selectedDate, selectedCity),
    [selectedDate, selectedCity]
  );

  const shareText = isGu
    ? `જન્મભૂમિ પંચાંગ (${data.cityName.gu} • ${selectedDate}) — ${data.vikramSamvat.gu} | ${data.tithi.gu} | નક્ષત્ર: ${data.nakshatra.gu} | સૂર્યોદય: ${data.sunrise} | રાહુ કાળ: ${data.rahuKaal}`
    : `Janmabhoomi Panchang (${data.cityName.en} • ${selectedDate}) — ${data.vikramSamvat.en} | ${data.tithi.en} | Nakshatra: ${data.nakshatra.en} | Sunrise: ${data.sunrise} | Rahu Kaal: ${data.rahuKaal}`;

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  return (
    <div className="rounded-2xl border-2 border-[#016BB7]/25 bg-white shadow-sm overflow-hidden">
      {/* Top Header Strip */}
      <div className="bg-gradient-to-r from-[#0B3558] via-[#016BB7] to-[#015a99] text-white px-5 py-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 border border-amber-300/40 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-200">
                <Sun className="h-3 w-3" />
                <span>{data.vikramSamvat[lang]}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-100">
                <MapPin className="h-3.5 w-3.5" />
                <span>
                  {data.cityName[lang]} — {data.region[lang]}
                </span>
              </span>
            </div>
            <h2 className="mt-1.5 text-xl sm:text-2xl font-black tracking-tight font-gujarati">
              {isGu ? "દૈનિક પંચાંગ અને શુભ ચોઘડિયા" : "Daily Panchang & Choghadiya"}
            </h2>
          </div>

          {/* Interactive Date Switcher + Share */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center rounded-lg bg-white/15 border border-white/25 p-0.5">
              <button
                type="button"
                onClick={() => setSelectedDate((d) => shiftDateIso(d, -1))}
                className="p-1.5 hover:bg-white/20 rounded-md cursor-pointer"
                title={isGu ? "ગઈકાલ" : "Previous Day"}
                aria-label="Previous Day"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <label className="inline-flex items-center gap-1 px-1.5 text-xs font-bold cursor-pointer">
                <Calendar className="h-3.5 w-3.5 opacity-80" />
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => e.target.value && setSelectedDate(e.target.value)}
                  aria-label={isGu ? "તારીખ પસંદ કરો" : "Select date"}
                  className="bg-transparent text-white text-xs font-bold focus:outline-none [color-scheme:dark] cursor-pointer"
                />
              </label>
              <button
                type="button"
                onClick={() => setSelectedDate((d) => shiftDateIso(d, 1))}
                className="p-1.5 hover:bg-white/20 rounded-md cursor-pointer"
                title={isGu ? "આવતીકાલ" : "Next Day"}
                aria-label="Next Day"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setSelectedDate(getTodayIso())}
              className="rounded-lg bg-white/15 hover:bg-white/25 border border-white/25 px-2.5 py-1.5 text-xs font-bold cursor-pointer"
            >
              {isGu ? "આજ" : "Today"}
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1.5 text-xs font-bold transition-colors shadow-xs"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{isGu ? "શેર કરો" : "Share"}</span>
            </a>

            {compact && (
              <Link
                href={`/${lang}/daily-panchang`}
                className="inline-flex items-center gap-1 rounded-lg bg-white text-[#016BB7] hover:bg-blue-50 px-3 py-1.5 text-xs font-extrabold transition-colors"
              >
                <span>{isGu ? "સંપૂર્ણ પંચાંગ જુઓ" : "View Full Panchang"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>

        {/* City Selector Pills (India + Pravasi Diaspora) */}
        <div className="mt-3.5 pt-3 border-t border-white/15 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-100 shrink-0 mr-1">
            <Globe2 className="h-3.5 w-3.5" />
            <span>{isGu ? "શહેર:" : "City:"}</span>
          </span>
          {PANCHANG_CITIES.map((city) => {
            const active = selectedCity === city.key;
            return (
              <button
                key={city.key}
                type="button"
                onClick={() => setSelectedCity(city.key)}
                className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? "bg-white text-[#016BB7] shadow-xs"
                    : "bg-white/10 text-white/90 hover:bg-white/20"
                }`}
              >
                {isGu ? city.gu : city.en}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Astronomical Data Grid */}
      <div className="p-5 sm:p-6 space-y-5">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="rounded-xl border border-[#016BB7]/15 bg-[#F0F6FA]/70 p-3 text-center">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              {isGu ? "તિથિ" : "Tithi"}
            </span>
            <p className="mt-1 text-sm font-extrabold text-[#016BB7]">{data.tithi[lang]}</p>
            <p className="text-[10px] text-slate-500 mt-0.5">
              {isGu ? `${data.tithiEnd} સુધી` : `Until ${data.tithiEnd}`}
            </p>
          </div>

          <div className="rounded-xl border border-[#016BB7]/15 bg-white p-3 text-center">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              {isGu ? "નક્ષત્ર" : "Nakshatra"}
            </span>
            <p className="mt-1 text-sm font-extrabold text-[#1F2937]">{data.nakshatra[lang]}</p>
            <p className="text-[10px] text-slate-500 mt-0.5">
              {isGu ? `${data.nakshatraEnd} સુધી` : `Until ${data.nakshatraEnd}`}
            </p>
          </div>

          <div className="rounded-xl border border-amber-200/80 bg-amber-50/50 p-3 text-center">
            <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-amber-700 uppercase">
              <Sun className="h-3.5 w-3.5" />
              <span>{isGu ? "સૂર્યોદય" : "Sunrise"}</span>
            </div>
            <p className="mt-1 text-sm font-extrabold text-[#1F2937]">{data.sunrise}</p>
            <p className="text-[10px] text-slate-500 mt-0.5">{data.vaar[lang]}</p>
          </div>

          <div className="rounded-xl border border-orange-200/80 bg-orange-50/50 p-3 text-center">
            <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-orange-700 uppercase">
              <Moon className="h-3.5 w-3.5" />
              <span>{isGu ? "સૂર્યાસ્ત" : "Sunset"}</span>
            </div>
            <p className="mt-1 text-sm font-extrabold text-[#1F2937]">{data.sunset}</p>
            <p className="text-[10px] text-slate-500 mt-0.5">
              {isGu ? `ચંદ્ર રાશી: ${data.chandraRashi.gu}` : `Moon: ${data.chandraRashi.en}`}
            </p>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 text-center">
            <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
              {isGu ? "અભિજિત મુહૂર્ત" : "Abhijit Muhurat"}
            </span>
            <p className="mt-1 text-xs sm:text-sm font-extrabold text-emerald-900">
              {data.abhijitMuhurat}
            </p>
            <p className="text-[10px] text-emerald-700 mt-0.5">
              {isGu ? "શુભ સમય" : "Auspicious"}
            </p>
          </div>

          <div className="rounded-xl border border-[#B83232]/25 bg-red-50/60 p-3 text-center">
            <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-[#B83232] uppercase">
              <AlertTriangle className="h-3 w-3" />
              <span>{isGu ? "રાહુ કાળ" : "Rahu Kaal"}</span>
            </div>
            <p className="mt-1 text-xs sm:text-sm font-extrabold text-[#B83232]">
              {data.rahuKaal}
            </p>
            <p className="text-[10px] text-red-700/80 mt-0.5">
              {isGu ? "નવા કાર્ય ટાળો" : "Avoid New Work"}
            </p>
          </div>
        </div>

        {/* Extended Details Row (shown on full page) */}
        {!compact && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="rounded-lg border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 flex justify-between">
              <span className="font-semibold text-slate-600">{isGu ? "યોગ:" : "Yoga:"}</span>
              <span className="font-bold text-[#1F2937]">{data.yoga[lang]}</span>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 flex justify-between">
              <span className="font-semibold text-slate-600">{isGu ? "કરણ:" : "Karana:"}</span>
              <span className="font-bold text-[#1F2937]">{data.karana[lang]}</span>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 flex justify-between">
              <span className="font-semibold text-slate-600">{isGu ? "યમગંડ:" : "Yamaganda:"}</span>
              <span className="font-bold text-[#1F2937]">{data.yamaganda}</span>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 flex justify-between">
              <span className="font-semibold text-slate-600">{isGu ? "ગુલિક કાળ:" : "Gulika Kaal:"}</span>
              <span className="font-bold text-[#016BB7]">{data.gulikaKaal}</span>
            </div>
          </div>
        )}

        {/* Live Choghadiya Section */}
        <div id="choghadiya" className="scroll-mt-28 pt-2 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#016BB7]" />
              <h3 className="text-sm sm:text-base font-extrabold text-[#1F2937]">
                {isGu
                  ? `${data.vaar.gu} ના ચોઘડિયા મુહૂર્ત (${data.cityName.gu} • ${selectedDate})`
                  : `${data.vaar.en} Choghadiya (${data.cityName.en} • ${selectedDate})`}
              </h3>
            </div>

            <div className="inline-flex items-center gap-1 bg-slate-100 p-1 rounded-lg self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setChoghadiyaTab("day")}
                className={`px-3 py-1 rounded-md text-xs font-bold transition-all cursor-pointer ${
                  choghadiyaTab === "day"
                    ? "bg-[#016BB7] text-white shadow-2xs"
                    : "text-slate-700 hover:text-[#016BB7]"
                }`}
              >
                {isGu ? "☀️ દિવસના ચોઘડિયા" : "☀️ Day Choghadiya"}
              </button>
              <button
                type="button"
                onClick={() => setChoghadiyaTab("night")}
                className={`px-3 py-1 rounded-md text-xs font-bold transition-all cursor-pointer ${
                  choghadiyaTab === "night"
                    ? "bg-[#0B3558] text-white shadow-2xs"
                    : "text-slate-700 hover:text-[#016BB7]"
                }`}
              >
                {isGu ? "🌙 રાત્રિના ચોઘડિયા" : "🌙 Night Choghadiya"}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
            {data.choghadiya[choghadiyaTab].map((slot, idx) => {
              const badgeStyle =
                slot.quality === "good"
                  ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                  : slot.quality === "bad"
                  ? "bg-red-50 border-red-200 text-red-900"
                  : "bg-amber-50 border-amber-300 text-amber-900";
              const dotColor =
                slot.quality === "good"
                  ? "bg-emerald-500"
                  : slot.quality === "bad"
                  ? "bg-red-500"
                  : "bg-amber-500";
              return (
                <div
                  key={idx}
                  className={`rounded-xl border p-2.5 text-center transition-transform hover:-translate-y-0.5 ${badgeStyle}`}
                >
                  <div className="flex items-center justify-center gap-1.5">
                    <span className={`h-2 w-2 rounded-full ${dotColor}`} />
                    <span className="text-xs sm:text-sm font-extrabold">{slot.name[lang]}</span>
                  </div>
                  <div className="mt-1 text-[10px] font-bold opacity-85 leading-tight">
                    {slot.timing}
                  </div>
                  <div className="mt-1 text-[10px] opacity-75 line-clamp-1">
                    {slot.meaning[lang]}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Auspicious Daily Note */}
        <div className="rounded-xl bg-[#FAF8F3] border border-amber-200/80 px-4 py-3 flex items-start gap-2.5 text-xs text-slate-700">
          <Compass className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
          <p className="leading-relaxed font-medium">{data.auspiciousNote[lang]}</p>
        </div>
      </div>
    </div>
  );
}
