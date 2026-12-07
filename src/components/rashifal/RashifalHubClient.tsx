"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ScrollText,
  Star,
  Share2,
  ArrowRight,
  Compass,
  HeartHandshake,
} from "lucide-react";
import { Locale } from "@/lib/i18n/config";
import { RASHIFAL_SIGNS, RashifalSign } from "@/lib/data/rashifalData";

type PeriodTab = "daily" | "weekly" | "yearly2083";

export function RashifalHubClient({ lang }: { lang: Locale }) {
  const isGu = lang === "gu";
  const searchParams = useSearchParams();
  const [signs, setSigns] = useState<RashifalSign[]>(RASHIFAL_SIGNS);
  const initialRashiParam = searchParams.get("rashi")?.toLowerCase() || "";
  const validInitial = RASHIFAL_SIGNS.some((s) => s.slug === initialRashiParam)
    ? initialRashiParam
    : "mesh";
  const [selectedSlug, setSelectedSlug] = useState<string>(validInitial);
  const [period, setPeriod] = useState<PeriodTab>("daily");

  useEffect(() => {
    const param = searchParams.get("rashi")?.toLowerCase();
    if (param && RASHIFAL_SIGNS.some((s) => s.slug === param)) {
      setSelectedSlug(param);
    }
  }, [searchParams]);

  const handleSelectSign = (slug: string) => {
    setSelectedSlug(slug);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("rashi", slug);
      window.history.replaceState({}, "", url.toString());
    }
  };

  useEffect(() => {
    fetch("/api/cms/rashifal")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data?.signs) && data.signs.length === 12) {
          setSigns(data.signs);
        }
      })
      .catch(() => {});
  }, []);

  const sign: RashifalSign =
    signs.find((s) => s.slug === selectedSlug) || signs[0];

  const activeText = sign[period][lang];
  const periodLabel =
    period === "daily"
      ? isGu
        ? "આજનું રાશિફળ"
        : "Today's Horoscope"
      : period === "weekly"
      ? isGu
        ? "સાપ્તાહિક રાશિફળ"
        : "Weekly Horoscope"
      : isGu
      ? "વાર્ષિક રાશિફળ (વિ. સં. ૨૦૮૩)"
      : "Yearly Horoscope (VS 2083)";

  const shareText = `${isGu ? "જન્મભૂમિ પંચાંગ" : "Janmabhoomi Panchang"} — ${
    sign.name[lang]
  } (${periodLabel}): ${activeText}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  const renderStars = (count: number) => (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${
            i < count ? "fill-amber-400 text-amber-400" : "text-slate-200"
          }`}
        />
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* 12-Rashi Interactive Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5 sm:gap-3">
        {signs.map((item) => {
          const active = item.slug === selectedSlug;
          return (
            <button
              key={item.slug}
              type="button"
              onClick={() => handleSelectSign(item.slug)}
              className={`rounded-2xl border-2 p-3 text-center transition-all cursor-pointer ${
                active
                  ? "border-[#016BB7] bg-[#016BB7] text-white shadow-sm -translate-y-0.5"
                  : "border-slate-200 bg-white text-[#1F2937] hover:border-[#016BB7]/50 hover:bg-[#F0F6FA]/60"
              }`}
            >
              <div className="text-2xl leading-none">{item.symbol}</div>
              <p className="mt-1.5 text-xs sm:text-sm font-extrabold truncate">
                {item.name[lang]}
              </p>
              <p
                className={`text-[10px] mt-0.5 font-semibold ${
                  active ? "text-blue-100" : "text-slate-500"
                }`}
              >
                {item.letters}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected Sign Detailed Forecast Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 rounded-2xl border-2 border-[#016BB7]/25 bg-white shadow-sm overflow-hidden">
          <div className="bg-gradient-to-r from-[#0B3558] to-[#016BB7] text-white px-5 py-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center text-3xl">
                {sign.symbol}
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-black font-gujarati">
                  {sign.name[lang]}
                </h2>
                <p className="text-xs text-blue-100">
                  {isGu ? `અક્ષર: ${sign.letters}` : `Letters: ${sign.letters}`} •{" "}
                  {isGu ? `સ્વામી: ${sign.lord.gu}` : `Lord: ${sign.lord.en}`} •{" "}
                  {isGu ? `તત્વ: ${sign.element.gu}` : `Element: ${sign.element.en}`}
                </p>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1.5 text-xs font-bold self-start sm:self-auto"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>{isGu ? "WhatsApp શેર" : "Share"}</span>
            </a>
          </div>

          <div className="p-5 sm:p-6 space-y-5">
            {/* Period Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
              {(
                [
                  { key: "daily", gu: "દૈનિક રાશિફળ", en: "Daily" },
                  { key: "weekly", gu: "સાપ્તાહિક રાશિફળ", en: "Weekly" },
                  { key: "yearly2083", gu: "વાર્ષિક (વિ. સં. ૨૦૮૩)", en: "Yearly (VS 2083)" },
                ] as const
              ).map((tab) => {
                const active = period === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setPeriod(tab.key)}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                      active
                        ? "bg-[#016BB7] text-white shadow-xs"
                        : "bg-[#F0F6FA] text-[#1F2937] hover:text-[#016BB7]"
                    }`}
                  >
                    {isGu ? tab.gu : tab.en}
                  </button>
                );
              })}
            </div>

            {/* Forecast Body */}
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-amber-700">
                <Star className="h-3.5 w-3.5" />
                <span>{periodLabel}</span>
              </span>
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                {activeText}
              </p>
            </div>

            {/* Star Ratings Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {[
                { label: isGu ? "કારકિર્દી" : "Career", val: sign.ratings.career },
                { label: isGu ? "નાણાકીય" : "Finance", val: sign.ratings.finance },
                { label: isGu ? "આરોગ્ય" : "Health", val: sign.ratings.health },
                { label: isGu ? "પરિવાર" : "Family", val: sign.ratings.family },
              ].map((r) => (
                <div
                  key={r.label}
                  className="rounded-xl border border-slate-200 bg-[#FAF8F3] p-3 space-y-1.5"
                >
                  <p className="text-xs font-bold text-slate-600">{r.label}</p>
                  {renderStars(r.val)}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar: Lucky Details + Personalized Kundli CTA */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 space-y-3">
            <h3 className="text-sm font-extrabold text-amber-900 flex items-center gap-1.5">
              <Compass className="h-4 w-4" />
              <span>{isGu ? "આજની શુભ વિગતો" : "Auspicious Indicators"}</span>
            </h3>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-white border border-amber-200/80 p-3">
                <span className="text-slate-500 font-semibold">{isGu ? "શુભ રંગ" : "Lucky Color"}</span>
                <p className="font-extrabold text-[#1F2937] mt-0.5">{sign.luckyColor[lang]}</p>
              </div>
              <div className="rounded-xl bg-white border border-amber-200/80 p-3">
                <span className="text-slate-500 font-semibold">{isGu ? "શુભ અંક" : "Lucky Number"}</span>
                <p className="font-extrabold text-[#016BB7] text-base mt-0.5">{sign.luckyNumber}</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border-2 border-[#016BB7]/25 bg-white p-5 space-y-3 shadow-xs">
            <h3 className="text-base font-extrabold text-[#1F2937]">
              {isGu
                ? "તમારી જન્મ કુંડળી મુજબ સચોટ ભાવફળ જાણો"
                : "Get Your Personalized Nirayan Bhavfal"}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {isGu
                ? "સામાન્ય રાશિફળ ઉપરાંત તમારા જન્મ સમય અને સ્થળ મુજબ સૌરાષ્ટ્ર ટ્રસ્ટના જ્યોતિષ વિભાગ દ્વારા તૈયાર કરાયેલી નિરયન કુંડળી મંગાવો."
                : "Go beyond general Moon-sign forecasts with a scholar-prepared Janmabhoomi Nirayan Kundli & 12-house Bhavfal report."}
            </p>
            <div className="space-y-2 pt-1">
              <Link
                href={`/${lang}/kundli`}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#016BB7] hover:bg-[#015a99] text-white py-2.5 text-xs font-bold"
              >
                <ScrollText className="h-3.5 w-3.5" />
                <span>{isGu ? "કુંડળી બનાવો (Rs. 649 થી)" : "Order Kundli (From Rs. 649)"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={`/${lang}/melapak`}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#B83232]/30 bg-red-50/50 hover:bg-red-50 text-[#B83232] py-2.5 text-xs font-bold"
              >
                <HeartHandshake className="h-3.5 w-3.5" />
                <span>{isGu ? "લગ્ન મેળાપક (Rs. 885/-)" : "Order Lagna Melapak (Rs. 885)"}</span>
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
