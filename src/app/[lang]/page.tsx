import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Sparkles,
  HeartHandshake,
  CalendarClock,
  Compass,
  BookOpen,
  ShieldCheck,
  Globe2,
  FileCheck2,
  ArrowRight,
  CalendarDays,
  PackageSearch,
} from "lucide-react";
import { Locale, isValidLocale } from "@/lib/i18n/config";
import { DailyPanchangPanel } from "@/components/panchang/DailyPanchangPanel";
import { FULL_VS2083_CALENDARS } from "@/lib/data/vs2083Calendar";
import { RASHIFAL_SIGNS } from "@/lib/data/rashifalData";

const MONTH_ABBR = [
  "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
  "JUL", "AUG", "SEP", "OCT", "NOV", "DEC",
];

function getMonthAbbr(isoDate: string): string {
  const m = Number(isoDate.split("-")[1]);
  return MONTH_ABBR[(m - 1 + 12) % 12] || "VS";
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isGu = lang === "gu";
  return {
    title: {
      absolute: isGu
        ? "જન્મભૂમિ પંચાંગ | દૈનિક પંચાંગ, ચોઘડિયા, કુંડળી અને મુહૂર્ત (સૌરાષ્ટ્ર ટ્રસ્ટ)"
        : "Janmabhoomi Panchang | Daily Panchang, Choghadiya, Kundli & Muhurat (Saurashtra Trust)",
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isValidLocale(lang) ? lang : "gu";
  const isGu = locale === "gu";

  const serviceHubs = [
    {
      href: `/${locale}/kundli`,
      icon: Sparkles,
      badge: isGu ? "૫ વિકલ્પો • ભારત અને વિદેશ" : "5 Tiers • India & NRI",
      title: isGu ? "જન્મ કુંડળી (નિરયન ગણિત અને ભાવફળ)" : "Janma Kundli (Nirayan Ganit & Bhavfal)",
      desc: isGu
        ? "ભારત અને વિદેશમાં જન્મેલા બાળકો માટે સૂક્ષ્મ નિરયન ગણિત, D.S.T. ગણતરી અને ૧૨ ભાવોનું વિસ્તૃત ભાવફળ."
        : "Precision Nirayan Ganit & 12-house Bhavfal life readings for births in India or abroad (with automatic D.S.T. support).",
      price: isGu ? "શરૂઆત Rs. 649/- થી" : "Starts at Rs. 649/-",
      cta: isGu ? "કુંડળી કન્ફિગર કરો" : "Configure Kundli",
      accent: "border-t-[#016BB7]",
    },
    {
      href: `/${locale}/melapak`,
      icon: HeartHandshake,
      badge: isGu ? "લગ્ન ગુણ મિલાન" : "Marriage Matching",
      title: isGu ? "લગ્ન મેળાપક (વર-કન્યા કુંડળી મિલાન)" : "Lagna Melapak (Horoscope Matching)",
      desc: isGu
        ? "અષ્ટકૂટ ગુણ મિલાન, મંગળ દોષ, નાડી દોષ અને દાંપત્ય સુખ માટે જન્મભૂમિ જ્યોતિષ વિભાગનો પ્રમાણિત રિપોર્ટ."
        : "Scholar-verified Ashtakoot Guna Milan, Manglik Dosha, and compatibility report for Groom & Bride.",
      price: "Rs. 885/-",
      cta: isGu ? "મેળાપક ઓર્ડર કરો" : "Order Melapak",
      accent: "border-t-[#B83232]",
    },
    {
      href: `/${locale}/muhurat`,
      icon: CalendarClock,
      badge: isGu ? "લગ્ન • ઉપનયન • કુંભ" : "Lagna • Upnayan • Gruharambh",
      title: isGu ? "શુભ મુહૂર્ત સેવાઓ" : "Shubh Muhurat Services",
      desc: isGu
        ? "લગ્ન મુહૂર્ત (૩/૬ માસ), ઉપનયન (જનોઈ) મુહૂર્ત, કુંભ મુહૂર્ત, ગૃહારંભ અને વાસ્તુ માટે સચોટ શુભ તારીખો."
        : "Personalized auspicious dates for Marriage (3/6 months), Upnayan (Thread Ceremony), Kumbh & Gruharambh.",
      price: isGu ? "Rs. 708/- થી 885/-" : "Rs. 708/- to 885/-",
      cta: isGu ? "મુહૂર્ત પસંદ કરો" : "Explore Muhurats",
      accent: "border-t-amber-600",
    },
    {
      href: `/${locale}/tithi-rashi`,
      icon: Compass,
      badge: isGu ? "તિથિ ↔ તારીખ • રાશી" : "Tithi ↔ Date • Rashi",
      title: isGu ? "તિથિ અને જન્મ રાશી ગણતરી" : "Tithi Conversion & Rashi Lookup",
      desc: isGu
        ? "સંવત-માસ-તિથિ પરથી અંગ્રેજી તારીખ, તારીખ પરથી તિથિ તથા જન્મ વિગત પરથી પ્રમાણિત જન્મ રાશી મેળવો."
        : "Convert Vikram Samvat Tithi to English Date, Date to Tithi, or get an official Janma Rashi & Nakshatra certificate.",
      price: "Rs. 177/-",
      cta: isGu ? "વિગત દાખલ કરો" : "Check Tithi / Rashi",
      accent: "border-t-emerald-600",
    },
  ];

  // Compute upcoming festivals dynamically from today (IST) across all 12 months of VS 2083
  const nowIst = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
  const todayIso = nowIst.toISOString().slice(0, 10);
  const allHighlights = FULL_VS2083_CALENDARS.flatMap((m) => m.highlights);
  const futureHighlights = allHighlights.filter((ev) => ev.date >= todayIso);
  const upcomingFestivals = (
    futureHighlights.length >= 4 ? futureHighlights : allHighlights
  ).slice(0, 4);

  return (
    <div className="space-y-8 sm:space-y-10 pb-6">
      {/* HERO + DAILY PANCHANG SECTION */}
      <section className="container-wide pt-5 sm:pt-7 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-extrabold text-amber-800">
              <span>✨</span>
              <span>
                {isGu
                  ? "૧૯૩૪થી સૌરાષ્ટ્ર ટ્રસ્ટનું પ્રમાણભૂત ખગોળસિદ્ધ પંચાંગ"
                  : "Saurashtra Trust's Authentic Astronomical Almanac Since 1934"}
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-[#0B2239] tracking-tight leading-tight font-gujarati">
              {isGu
                ? "જન્મભૂમિ ખગોળસિદ્ધ સૂક્ષ્મ નિરયન ભારતીય પંચાંગ"
                : "Janmabhoomi Khagolsiddh Sukshma Nirayan Bharatiya Panchang"}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {isGu
                ? "આજની સચોટ તિથિ અને શુભ ચોઘડિયા જુઓ, અથવા ભારત અને વિદેશ (NRI) માટે જન્મ કુંડળી, લગ્ન મેળાપક અને શુભ મુહૂર્ત ઓનલાઇન મેળવો."
                : "Check today's accurate Tithi and live Choghadiya for Indian & global cities, or order scholar-verified Kundli, Lagna Melapak & Shubh Muhurat reports online."}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              href={`/${locale}/kundli`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#016BB7] hover:bg-[#015a99] text-white px-5 py-2.5 text-sm font-bold shadow-sm transition-colors"
            >
              <Sparkles className="h-4 w-4" />
              <span>{isGu ? "જ્યોતિષ સેવા ઓર્ડર કરો" : "Order Jyotish Services"}</span>
            </Link>
            <Link
              href={`/${locale}/track-order`}
              className="inline-flex items-center gap-2 rounded-xl border border-[#016BB7]/30 bg-white hover:bg-[#F0F6FA] text-[#016BB7] px-4 py-2.5 text-sm font-bold transition-colors"
            >
              <PackageSearch className="h-4 w-4" />
              <span>{isGu ? "ઓર્ડર ટ્રેક કરો" : "Track Order"}</span>
            </Link>
          </div>
        </div>

        {/* Live Daily Panchang & Choghadiya Widget */}
        <DailyPanchangPanel lang={locale} compact />
      </section>

      {/* 4 CORE PAID SERVICE HUBS */}
      <section className="container-wide space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b-2 border-[#016BB7]/15 pb-3">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#016BB7]">
              {isGu ? "અમારી પ્રમાણિત જ્યોતિષ સેવાઓ" : "Our Verified Jyotish Services"}
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[#1F2937] mt-0.5 font-gujarati">
              {isGu ? "કુંડળી, મેળાપક, મુહૂર્ત અને તિથિ સેવાઓ" : "Kundli, Melapak, Muhurat & Tithi Services"}
            </h2>
          </div>
          <p className="text-xs text-slate-600 max-w-md">
            {isGu
              ? "તમામ ૧૨ જન્મભૂમિ પંચાંગ સેવાઓ હવે સરળ ઓનલાઇન કન્ફિગરેટર, સ્પષ્ટ કિંમત અને ડિજિટલ PDF + પોસ્ટલ ડિલિવરી સાથે."
              : "All 12 official Janmabhoomi Panchang services unified into guided configurators with transparent GST pricing & PDF/postal delivery."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {serviceHubs.map((hub) => {
            const Icon = hub.icon;
            return (
              <div
                key={hub.href}
                className={`rounded-2xl border border-slate-200 border-t-4 ${hub.accent} bg-white p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0F6FA] text-[#016BB7]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-700">
                      {hub.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-[#1F2937] leading-snug">
                    {hub.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{hub.desc}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-slate-500">
                      {isGu ? "સેવા શુલ્ક (GST સહિત)" : "Service Fee (Incl. GST)"}
                    </span>
                    <span className="text-sm font-black text-[#016BB7]">{hub.price}</span>
                  </div>
                  <Link
                    href={hub.href}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#016BB7] hover:bg-[#015a99] text-white py-2.5 text-xs font-bold transition-colors"
                  >
                    <span>{hub.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* QUICK 12-RASHI RASHIFAL STRIP */}
      <section className="container-wide space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
              {isGu ? "દૈનિક • સાપ્તાહિક • વાર્ષિક (સંવત ૨૦૮૩)" : "Daily • Weekly • Yearly (VS 2083)"}
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-[#1F2937] mt-0.5 font-gujarati">
              {isGu ? "આજનું રાશિફળ (૧૨ રાશી)" : "Today's Rashifal (All 12 Signs)"}
            </h2>
          </div>
          <Link
            href={`/${locale}/rashifal`}
            className="text-xs font-bold text-[#016BB7] hover:underline inline-flex items-center gap-1 shrink-0"
          >
            <span>{isGu ? "તમામ રાશિફળ વાંચો" : "Read Full Rashifal"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-2">
          {RASHIFAL_SIGNS.map((sign) => (
            <Link
              key={sign.slug}
              href={`/${locale}/rashifal?rashi=${sign.slug}`}
              className="rounded-xl border border-slate-200 bg-white hover:border-[#016BB7] hover:bg-[#F0F6FA]/70 p-2.5 text-center transition-all shadow-2xs"
            >
              <div className="text-xl leading-none">{sign.symbol}</div>
              <p className="mt-1 text-[11px] font-extrabold text-[#1F2937] truncate">
                {sign.name[locale]}
              </p>
              <p className="text-[9px] text-slate-500 truncate">{sign.letters}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* PRINT & DIGITAL VIKRAM SAMVAT 2083 PANCHANG SHOWCASE */}
      <section className="container-wide">
        <div className="rounded-2xl border-2 border-[#016BB7]/30 bg-gradient-to-br from-[#0B3558] via-[#016BB7] to-[#015a99] text-white p-6 sm:p-8 shadow-md overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 border border-amber-300/40 px-3 py-1 text-xs font-extrabold text-amber-200">
                <BookOpen className="h-3.5 w-3.5" />
                <span>{isGu ? "વાર્ષિક પ્રિન્ટ આવૃત્તિ — વિક્રમ સંવત ૨૦૮૩" : "ANNUAL PRINT EDITION — VIKRAM SAMVAT 2083"}</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-black leading-tight font-gujarati">
                {isGu
                  ? "જન્મભૂમિ ખગોળસિદ્ધ સૂક્ષ્મ નિરયન ભારતીય પંચાંગ (સંવત ૨૦૮૩) ઘરે બેઠા મંગાવો"
                  : "Order the Official Janmabhoomi Annual Print Panchang (Vikram Samvat 2083)"}
              </h2>
              <p className="text-xs sm:text-sm text-blue-100 leading-relaxed max-w-2xl">
                {isGu
                  ? "સંપૂર્ણ વર્ષના દૈનિક ગ્રહમાન, તિથિ, તહેવારો, ગ્રહણ, લગ્ન-ઉપનયન મુહૂર્તો અને વાર્ષિક રાશિફળ સાથેની પ્રતિષ્ઠિત વાર્ષિક પુસ્તિકા. ભારત અને વિદેશમાં ડિલિવરી ઉપલબ્ધ."
                  : "Complete annual almanac featuring planetary ephemeris, festivals, eclipses, marriage/upnayan muhurats, and yearly Rashifal. Doorstep delivery available across India & worldwide."}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href={`/${locale}/buy-panchang`}
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0B2239] px-5 py-3 text-sm font-black shadow-sm transition-colors"
                >
                  <span>{isGu ? "વિ. સં. ૨૦૮૩ પંચાંગ ખરીદો" : "Order VS 2083 Panchang"}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/${locale}/publications`}
                  className="inline-flex items-center gap-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white px-4 py-3 text-sm font-bold transition-colors"
                >
                  <span>{isGu ? "અન્ય પ્રકાશનો જુઓ" : "Explore Publications"}</span>
                </Link>
              </div>
            </div>

            {/* Visual Book Cover Card */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="w-56 rounded-xl border-4 border-amber-300/70 bg-gradient-to-b from-[#B83232] to-[#7F1D1D] p-5 text-center shadow-2xl space-y-2.5">
                <p className="text-[10px] font-bold uppercase tracking-widest text-amber-200">
                  {isGu ? "સૌરાષ્ટ્ર ટ્રસ્ટ પ્રકાશન" : "SAURASHTRA TRUST"}
                </p>
                <div className="h-px bg-amber-300/40" />
                <p className="font-gujarati text-2xl font-black text-white leading-tight">
                  જન્મભૂમિ પંચાંગ
                </p>
                <p className="text-xs font-bold text-amber-200">
                  {isGu ? "વિક્રમ સંવત ૨૦૮૩" : "Vikram Samvat 2083"}
                </p>
                <div className="rounded-lg bg-white/10 py-2 px-2 text-[10px] text-amber-100 leading-snug">
                  {isGu
                    ? "ખગોળસિદ્ધ સૂક્ષ્મ નિરયન ભારતીય પંચાંગ"
                    : "Khagolsiddh Sukshma Nirayan Bharatiya Almanac"}
                </div>
                <p className="text-[10px] font-bold text-white/80">2026 – 2027</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UPCOMING FESTIVALS + HERITAGE TRUST BAR */}
      <section className="container-wide grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-[#016BB7]/20 bg-white p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CalendarDays className="h-5 w-5 text-[#016BB7]" />
              <h2 className="text-lg font-extrabold text-[#1F2937]">
                {isGu ? "આગામી વ્રત અને તહેવારો (વિ. સં. ૨૦૮૩)" : "Upcoming Vrats & Festivals (VS 2083)"}
              </h2>
            </div>
            <Link
              href={`/${locale}/calendar`}
              className="text-xs font-bold text-[#016BB7] hover:underline inline-flex items-center gap-1"
            >
              <span>{isGu ? "સંપૂર્ણ કેલેન્ડર" : "Full Calendar"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {upcomingFestivals.map((fest) => (
              <div
                key={fest.date}
                className="rounded-xl border border-slate-200 bg-[#FAF8F3] p-3.5 flex items-center gap-3"
              >
                <div className="h-11 w-11 rounded-lg bg-[#016BB7] text-white flex flex-col items-center justify-center shrink-0">
                  <span className="text-sm font-black leading-none">{fest.dayNum}</span>
                  <span className="text-[9px] font-bold uppercase opacity-90">
                    {getMonthAbbr(fest.date)}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-[#1F2937] truncate">
                    {fest.festival?.[locale]}
                  </p>
                  <p className="text-[11px] text-slate-600 truncate">{fest.gujaratiTithi[locale]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#016BB7]/20 bg-white p-5 sm:p-6 shadow-xs space-y-4">
          <h2 className="text-lg font-extrabold text-[#1F2937]">
            {isGu ? "જન્મભૂમિ પંચાંગ પર અતૂટ વિશ્વાસ કેમ?" : "Why Families Trust Janmabhoomi Panchang"}
          </h2>
          <div className="space-y-3 text-xs">
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-[#016BB7] shrink-0 mt-0.5" />
              <div>
                <p className="font-extrabold text-[#1F2937]">
                  {isGu ? "૯૦+ વર્ષનો સૌરાષ્ટ્ર ટ્રસ્ટનો વારસો" : "90+ Years of Saurashtra Trust Authority"}
                </p>
                <p className="text-slate-600">
                  {isGu
                    ? "૧૯૩૪થી પ્રમાણભૂત ખગોળશાસ્ત્રીય નિરયન ગણિત પર આધારિત."
                    : "Rooted in authentic Khagolsiddh Nirayan astronomical calculations since 1934."}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Globe2 className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-extrabold text-[#1F2937]">
                  {isGu ? "ભારત અને વિદેશ (NRI / પ્રવાસી) માટે સચોટ D.S.T." : "Global NRI & Diaspora Ready (Auto D.S.T.)"}
                </p>
                <p className="text-slate-600">
                  {isGu
                    ? "UK, USA, Canada, Africa અને Australia માટે સચોટ ટાઇમઝોન ગણતરી."
                    : "Accurate timezone & Daylight Saving adjustments for UK, USA, Canada, Kenya & Australia."}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FileCheck2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-extrabold text-[#1F2937]">
                  {isGu ? "ડિજિટલ PDF + પ્રિન્ટ બુકલેટ અને ઓર્ડર ટ્રેકિંગ" : "Digital PDF + Printed Booklet & Live Tracking"}
                </p>
                <p className="text-slate-600">
                  {isGu
                    ? "દરેક સેવામાં સ્પષ્ટ GST કિંમત, સેમ્પલ પ્રિવ્યુ અને લાઇવ ઓર્ડર સ્ટેટસ."
                    : "Transparent GST pricing on every form, sample report previews, and real-time order status."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
