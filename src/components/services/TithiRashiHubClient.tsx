"use client";

import React, { useState } from "react";
import { Compass, ShoppingBag, CheckCircle2, ShieldCheck } from "lucide-react";
import { Locale } from "@/lib/i18n/config";
import { HINDU_MONTHS, TITHIS } from "@/lib/data/services";
import { useCartOrders } from "@/lib/context/CartOrdersContext";
import { useLiveCatalog } from "@/lib/hooks/useLiveCatalog";

type TithiTab = "samvat_to_date" | "date_to_samvat" | "rashi";

export function TithiRashiHubClient({ lang }: { lang: Locale }) {
  const isGu = lang === "gu";
  const { addToCart } = useCartOrders();
  const { getRate } = useLiveCatalog();

  const [tab, setTab] = useState<TithiTab>("samvat_to_date");
  const [applicantName, setApplicantName] = useState("");
  const tithiRate = getRate(
    tab === "samvat_to_date"
      ? "tithi/samvat_tarikh"
      : tab === "date_to_samvat"
      ? "tithi/tarikh_samvat"
      : "tithi/rashi",
    177
  );

  // Tab 1: Samvat/Tithi -> Date
  const [vsYear, setVsYear] = useState("2055");
  const [hMonth, setHMonth] = useState("Kartik");
  const [paksh, setPaksh] = useState<"Shukla" | "Krishna">("Shukla");
  const [tithiVal, setTithiVal] = useState("1");

  // Tab 2: Date -> Samvat/Tithi
  const [engDate, setEngDate] = useState("");

  // Tab 3: Birth Rashi
  const [rashiDob, setRashiDob] = useState("");
  const [rashiTime, setRashiTime] = useState("09:00");
  const [rashiPlace, setRashiPlace] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const cleanApplicant = applicantName.trim();
    if (!cleanApplicant) return;

    if (tab === "samvat_to_date") {
      addToCart({
        serviceSlug: "tithi-samvat-tarikh",
        serviceCode: "tithi/samvat_tarikh",
        titleGu: "સંવત, માસ, તિથિ પરથી અંગ્રેજી તારીખ",
        titleEn: "Vikram Samvat & Tithi to English Date",
        subtitleGu: `વિ. સં. ${vsYear} • ${hMonth} • ${paksh} • તિથિ ${tithiVal}`,
        subtitleEn: `VS ${vsYear} • ${hMonth} • ${paksh} • Tithi ${tithiVal}`,
        priceInr: tithiRate,
        deliveryMode: "digital",
        applicantName: cleanApplicant,
        detailsSummary: `VS ${vsYear}, ${hMonth}, ${paksh} Paksh, Tithi ${tithiVal}`,
        formData: { applicantName: cleanApplicant, vsYear, hMonth, paksh, tithiVal },
      });
    } else if (tab === "date_to_samvat") {
      if (!engDate) return;
      addToCart({
        serviceSlug: "tithi-tarikh-samvat",
        serviceCode: "tithi/tarikh_samvat",
        titleGu: "અંગ્રેજી તારીખ પરથી સંવત, માસ, તિથિ",
        titleEn: "English Date to Vikram Samvat & Tithi",
        subtitleGu: `તારીખ: ${engDate}`,
        subtitleEn: `Date: ${engDate}`,
        priceInr: tithiRate,
        deliveryMode: "digital",
        applicantName: cleanApplicant,
        detailsSummary: `Date lookup: ${engDate}`,
        formData: { applicantName: cleanApplicant, engDate },
      });
    } else {
      if (!rashiDob || !rashiPlace.trim()) return;
      addToCart({
        serviceSlug: "tithi-rashi",
        serviceCode: "tithi/rashi",
        titleGu: "જન્મ રાશી અને નક્ષત્ર ગણતરી",
        titleEn: "Official Janma Rashi & Nakshatra Lookup",
        subtitleGu: `${rashiDob} • ${rashiTime} • ${rashiPlace}`,
        subtitleEn: `${rashiDob} • ${rashiTime} • ${rashiPlace}`,
        priceInr: tithiRate,
        deliveryMode: "digital",
        applicantName: cleanApplicant,
        detailsSummary: `DOB: ${rashiDob} • ${rashiTime} • ${rashiPlace}`,
        formData: { applicantName: cleanApplicant, rashiDob, rashiTime, rashiPlace },
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          {
            key: "samvat_to_date" as const,
            title: isGu ? "સંવત-તિથિ પરથી તારીખ" : "Samvat / Tithi → Date",
            sub: "Rs. 177/-",
          },
          {
            key: "date_to_samvat" as const,
            title: isGu ? "તારીખ પરથી સંવત-તિથિ" : "Date → Samvat / Tithi",
            sub: "Rs. 177/-",
          },
          {
            key: "rashi" as const,
            title: isGu ? "જન્મ રાશી ગણતરી" : "Birth Rashi Lookup",
            sub: "Rs. 177/-",
          },
        ].map((item) => {
          const active = tab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`rounded-2xl border-2 p-4 text-left transition-all cursor-pointer ${
                active
                  ? "border-emerald-600 bg-emerald-50/60 shadow-xs"
                  : "border-slate-200 bg-white hover:border-emerald-400"
              }`}
            >
              <p className={`text-sm font-extrabold ${active ? "text-emerald-800" : "text-[#1F2937]"}`}>
                {item.title}
              </p>
              <p className="text-xs font-bold text-emerald-700 mt-0.5">{item.sub}</p>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-5"
        >
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {isGu ? "અરજદાર / વ્યક્તિનું નામ *" : "Applicant / Person's Name *"}
            </label>
            <input
              type="text"
              required
              value={applicantName}
              onChange={(e) => setApplicantName(e.target.value)}
              placeholder={isGu ? "પૂરું નામ દાખલ કરો" : "Enter full name"}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
            />
          </div>

          {tab === "samvat_to_date" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isGu ? "વિક્રમ સંવત વર્ષ *" : "Vikram Samvat Year *"}
                </label>
                <input
                  type="number"
                  required
                  min={1900}
                  max={2150}
                  value={vsYear}
                  onChange={(e) => setVsYear(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isGu ? "ગુજરાતી માસ *" : "Hindu / Gujarati Month *"}
                </label>
                <select
                  value={hMonth}
                  onChange={(e) => setHMonth(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  {HINDU_MONTHS.map((m) => (
                    <option key={m.value} value={m.value}>
                      {m.gu} ({m.en})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isGu ? "પક્ષ (સુદ / વદ) *" : "Paksh (Sud / Vad) *"}
                </label>
                <select
                  value={paksh}
                  onChange={(e) => setPaksh(e.target.value as "Shukla" | "Krishna")}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  <option value="Shukla">{isGu ? "સુદ (શુક્લ પક્ષ)" : "Shukla Paksh (Sud)"}</option>
                  <option value="Krishna">{isGu ? "વદ (કૃષ્ણ પક્ષ)" : "Krishna Paksh (Vad)"}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isGu ? "તિથિ (૧ થી ૧૫) *" : "Tithi (1 to 15) *"}
                </label>
                <select
                  value={tithiVal}
                  onChange={(e) => setTithiVal(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  {TITHIS.map((ti) => (
                    <option key={ti.value} value={ti.value}>
                      {isGu ? ti.gu : ti.en}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {tab === "date_to_samvat" && (
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">
                {isGu ? "અંગ્રેજી તારીખ પસંદ કરો *" : "Select Gregorian / English Date *"}
              </label>
              <input
                type="date"
                required
                value={engDate}
                onChange={(e) => setEngDate(e.target.value)}
                className="w-full max-w-sm rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
              />
            </div>
          )}

          {tab === "rashi" && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isGu ? "જન્મ તારીખ *" : "Birth Date *"}
                </label>
                <input
                  type="date"
                  required
                  value={rashiDob}
                  onChange={(e) => setRashiDob(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isGu ? "જન્મ સમય *" : "Birth Time *"}
                </label>
                <input
                  type="time"
                  required
                  value={rashiTime}
                  onChange={(e) => setRashiTime(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isGu ? "જન્મ સ્થળ (શહેર) *" : "Birth City *"}
                </label>
                <input
                  type="text"
                  required
                  value={rashiPlace}
                  onChange={(e) => setRashiPlace(e.target.value)}
                  placeholder="Surat / Mumbai / London"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 text-sm font-extrabold cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>
              {isGu
                ? `કાર્ટમાં ઉમેરો — Rs. ${tithiRate.toLocaleString("en-IN")}/-`
                : `Add to Cart — Rs. ${tithiRate.toLocaleString("en-IN")}/-`}
            </span>
          </button>
        </form>

        <aside className="lg:col-span-4 lg:sticky lg:top-28">
          <div className="rounded-2xl border-2 border-emerald-500/30 bg-white p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-emerald-700 font-extrabold text-xs">
              <Compass className="h-4 w-4" />
              <span>{isGu ? "તિથિ અને રાશી પ્રમાણપત્ર" : "Official Tithi / Rashi Certificate"}</span>
            </div>

            <div className="rounded-xl bg-emerald-50/70 p-3.5 flex items-baseline justify-between">
              <span className="text-xs font-bold text-slate-700">
                {isGu ? "સેવા શુલ્ક (GST સહિત)" : "Service Fee (Incl. GST)"}
              </span>
              <span className="text-2xl font-black text-emerald-800">
                Rs. {tithiRate.toLocaleString("en-IN")}/-
              </span>
            </div>

            <ul className="space-y-2 text-xs text-slate-700">
              {[
                isGu ? "ઐતિહાસિક વર્ષો (૧૯૦૦–૨૧૫૦) માટે સચોટ પંચાંગ ચકાસણી" : "Accurate lookup across historical years (1900–2150)",
                isGu ? "જન્મ રાશી સાથે નક્ષત્ર, ચરણ અને શુભ નામાક્ષર" : "Includes Nakshatra, Pada & auspicious naming letters",
                isGu ? "ઈમેઈલ અને PDF વૉલ્ટ પર ઝડપી ડિજિટલ PDF" : "Fast Digital PDF via Email & PDF Vault",
              ].map((line, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-600">
              <ShieldCheck className="h-4 w-4 text-[#016BB7] shrink-0" />
              <span>{isGu ? "૨૪–૪૮ કલાકમાં પ્રમાણિત રિપોર્ટ." : "Verified report delivered within 24–48 hours."}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
