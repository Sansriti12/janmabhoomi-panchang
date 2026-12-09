"use client";

import React, { useState } from "react";
import { CalendarClock, ShoppingBag, CheckCircle2, ShieldCheck } from "lucide-react";
import { Locale } from "@/lib/i18n/config";
import {
  COMPASS_DIRECTIONS,
  RASHIS,
  UPCOMING_MUHURAT_MONTHS,
} from "@/lib/data/services";
import { useCartOrders } from "@/lib/context/CartOrdersContext";
import { useLiveCatalog } from "@/lib/hooks/useLiveCatalog";

type MuhuratTab = "lagna" | "upnayan" | "kumbh";

export function MuhuratHubClient({ lang }: { lang: Locale }) {
  const isGu = lang === "gu";
  const { addToCart } = useCartOrders();
  const { getRate } = useLiveCatalog();

  const [tab, setTab] = useState<MuhuratTab>("lagna");

  // Lagna state
  const [lagnaGroom, setLagnaGroom] = useState({ name: "", dob: "", time: "09:00", place: "" });
  const [lagnaBride, setLagnaBride] = useState({ name: "", dob: "", time: "10:00", place: "" });
  const [lagnaPlace, setLagnaPlace] = useState("");
  const [lagnaDuration, setLagnaDuration] = useState<"3m_kartak" | "3m_fagan" | "6m_both">("3m_kartak");

  // Upnayan state
  const [upnayan, setUpnayan] = useState({
    fatherName: "",
    fatherRashi: "Mesh",
    motherName: "",
    motherRashi: "Vrishabh",
    kidName: "",
    kidRashi: "Mithun",
    place: "",
    month: UPCOMING_MUHURAT_MONTHS[0],
  });

  // Kumbh / Gruharambh state
  const [kumbh, setKumbh] = useState({
    ownerName: "",
    ownerRashi: "Mesh",
    direction: "East",
    purpose: "Kumbh / Gruharambh",
    place: "",
    month: UPCOMING_MUHURAT_MONTHS[0],
  });

  const lagna3Rate = getRate("mahurat/lagna?opt=3", 885);
  const lagna6Rate = getRate("mahurat/lagna?opt=6", 1416);
  const upnayanRate = getRate("mahurat/upnayan", 885);
  const kumbhRate = getRate("mahurat/kumbh", 708);

  const currentPrice =
    tab === "lagna"
      ? lagnaDuration === "6m_both"
        ? lagna6Rate
        : lagna3Rate
      : tab === "upnayan"
      ? upnayanRate
      : kumbhRate;

  const handleLagnaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lagnaGroom.name.trim() || !lagnaBride.name.trim()) return;
    const durLabel =
      lagnaDuration === "6m_both"
        ? isGu
          ? "૬ માસ (કારતક થી જેઠ)"
          : "6 Months (Kartak to Jeth)"
        : lagnaDuration === "3m_kartak"
        ? isGu
          ? "૩ માસ (કારતક થી મહા)"
          : "3 Months (Kartak to Maha)"
        : isGu
        ? "૩ માસ (ફાગણ થી જેઠ)"
        : "3 Months (Fagan to Jeth)";

    addToCart({
      serviceSlug: "muhurat-lagna",
      serviceCode: lagnaDuration === "6m_both" ? "mahurat/lagna?opt=6" : "mahurat/lagna?opt=3",
      titleGu: `લગ્ન મુહૂર્ત — ${durLabel}`,
      titleEn: `Lagna Muhurat — ${durLabel}`,
      subtitleGu: `સ્થળ: ${lagnaPlace || "ભારત"}`,
      subtitleEn: `Venue: ${lagnaPlace || "India"}`,
      priceInr: currentPrice,
      deliveryMode: "digital",
      applicantName: `${lagnaGroom.name.trim()} & ${lagnaBride.name.trim()}`,
      detailsSummary: `${durLabel} • ${lagnaPlace}`,
      formData: { ...lagnaGroom, brideName: lagnaBride.name, lagnaPlace, lagnaDuration },
    });
  };

  const handleUpnayanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!upnayan.kidName.trim() || !upnayan.fatherName.trim()) return;
    addToCart({
      serviceSlug: "muhurat-upnayan",
      serviceCode: "mahurat/upnayan",
      titleGu: "ઉપનયન (જનોઈ) મુહૂર્ત (૩ માસ)",
      titleEn: "Upnayan (Thread Ceremony) Muhurat (3 Months)",
      subtitleGu: `માસ પસંદગી: ${upnayan.month} • સ્થળ: ${upnayan.place}`,
      subtitleEn: `Preferred Month: ${upnayan.month} • Place: ${upnayan.place}`,
      priceInr: upnayanRate,
      deliveryMode: "digital",
      applicantName: upnayan.kidName.trim(),
      detailsSummary: `Child Rashi: ${upnayan.kidRashi} • ${upnayan.month}`,
      formData: upnayan,
    });
  };

  const handleKumbhSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!kumbh.ownerName.trim()) return;
    addToCart({
      serviceSlug: "muhurat-kumbh",
      serviceCode: "mahurat/kumbh",
      titleGu: "કુંભ મુહૂર્ત, ગૃહારંભ તથા અન્ય મુહૂર્તો (૧ તા.)",
      titleEn: "Kumbh, Gruharambh & Vastu Muhurat (1 Date)",
      subtitleGu: `દિશા: ${kumbh.direction} • માસ: ${kumbh.month}${kumbh.place ? ` • સ્થળ: ${kumbh.place}` : ""}`,
      subtitleEn: `Facing: ${kumbh.direction} • Month: ${kumbh.month}${kumbh.place ? ` • Place: ${kumbh.place}` : ""}`,
      priceInr: kumbhRate,
      deliveryMode: "digital",
      applicantName: kumbh.ownerName.trim(),
      detailsSummary: `${kumbh.purpose} • Rashi: ${kumbh.ownerRashi} • Facing ${kumbh.direction}${kumbh.place ? ` • ${kumbh.place}` : ""}`,
      formData: kumbh,
    });
  };

  return (
    <div className="space-y-6">
      {/* 3-Tab Hub Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          {
            key: "lagna" as const,
            title: isGu ? "લગ્ન મુહૂર્ત" : "Lagna (Marriage) Muhurat",
            sub: isGu ? "૩ માસ (Rs. 885/-) • ૬ માસ (Rs. 1,416/-)" : "3 Months (Rs. 885/-) • 6 Months (Rs. 1,416/-)",
          },
          {
            key: "upnayan" as const,
            title: isGu ? "ઉપનયન મુહૂર્ત" : "Upnayan (Janoi) Muhurat",
            sub: isGu ? "૩ માસના શુભ મુહૂર્તો • Rs. 885/-" : "3 Months Auspicious Dates • Rs. 885/-",
          },
          {
            key: "kumbh" as const,
            title: isGu ? "કુંભ / ગૃહારંભ મુહૂર્ત" : "Kumbh / Gruharambh Muhurat",
            sub: isGu ? "ફક્ત ૧ શુભ તારીખ માટે • Rs. 708/-" : "Single Auspicious Date • Rs. 708/-",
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
                  ? "border-[#016BB7] bg-[#F0F6FA] shadow-xs"
                  : "border-slate-200 bg-white hover:border-[#016BB7]/50"
              }`}
            >
              <p className={`text-sm font-extrabold ${active ? "text-[#016BB7]" : "text-[#1F2937]"}`}>
                {item.title}
              </p>
              <p className="text-[11px] text-slate-600 mt-0.5">{item.sub}</p>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8">
          {tab === "lagna" && (
            <form
              onSubmit={handleLagnaSubmit}
              className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-5"
            >
              <h2 className="text-base sm:text-lg font-extrabold text-[#1F2937] border-b border-slate-100 pb-2">
                {isGu ? "લગ્ન મુહૂર્તની વિગતો" : "Lagna Muhurat Details"}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-3 rounded-xl bg-slate-50/70 p-4 border border-slate-200">
                  <p className="text-xs font-extrabold text-[#016BB7]">
                    {isGu ? "વરરાજાની માહિતી" : "Groom's Details"}
                  </p>
                  <input
                    type="text"
                    required
                    value={lagnaGroom.name}
                    onChange={(e) => setLagnaGroom({ ...lagnaGroom, name: e.target.value })}
                    placeholder={isGu ? "વરરાજાનું પૂરું નામ *" : "Groom's Full Name *"}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="date"
                      required
                      value={lagnaGroom.dob}
                      onChange={(e) => setLagnaGroom({ ...lagnaGroom, dob: e.target.value })}
                      className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-xs"
                    />
                    <input
                      type="time"
                      required
                      value={lagnaGroom.time}
                      onChange={(e) => setLagnaGroom({ ...lagnaGroom, time: e.target.value })}
                      className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-xs"
                    />
                  </div>
                  <input
                    type="text"
                    required
                    value={lagnaGroom.place}
                    onChange={(e) => setLagnaGroom({ ...lagnaGroom, place: e.target.value })}
                    placeholder={isGu ? "જન્મ સ્થળ (શહેર) *" : "Groom's Birth City *"}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                </div>

                <div className="space-y-3 rounded-xl bg-slate-50/70 p-4 border border-slate-200">
                  <p className="text-xs font-extrabold text-[#B83232]">
                    {isGu ? "કન્યાની માહિતી" : "Bride's Details"}
                  </p>
                  <input
                    type="text"
                    required
                    value={lagnaBride.name}
                    onChange={(e) => setLagnaBride({ ...lagnaBride, name: e.target.value })}
                    placeholder={isGu ? "કન્યાનું પૂરું નામ *" : "Bride's Full Name *"}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="date"
                      required
                      value={lagnaBride.dob}
                      onChange={(e) => setLagnaBride({ ...lagnaBride, dob: e.target.value })}
                      className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-xs"
                    />
                    <input
                      type="time"
                      required
                      value={lagnaBride.time}
                      onChange={(e) => setLagnaBride({ ...lagnaBride, time: e.target.value })}
                      className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-xs"
                    />
                  </div>
                  <input
                    type="text"
                    required
                    value={lagnaBride.place}
                    onChange={(e) => setLagnaBride({ ...lagnaBride, place: e.target.value })}
                    placeholder={isGu ? "જન્મ સ્થળ (શહેર) *" : "Bride's Birth City *"}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isGu ? "લગ્ન સ્થળ (શહેર) *" : "Proposed Marriage City *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={lagnaPlace}
                    onChange={(e) => setLagnaPlace(e.target.value)}
                    placeholder={isGu ? "દા.ત. અમદાવાદ / મુંબઈ" : "e.g. Ahmedabad / Mumbai"}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isGu ? "મુહૂર્ત સમયગાળો (કિંમત સહિત) *" : "Muhurat Period (Live Pricing) *"}
                  </label>
                  <select
                    value={lagnaDuration}
                    onChange={(e) =>
                      setLagnaDuration(e.target.value as "3m_kartak" | "3m_fagan" | "6m_both")
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    <option value="3m_kartak">
                      {isGu ? "કારતક થી મહા (૩ માસ) — Rs. 885/-" : "Kartak to Maha (3 Months) — Rs. 885/-"}
                    </option>
                    <option value="3m_fagan">
                      {isGu ? "ફાગણ થી જેઠ (૩ માસ) — Rs. 885/-" : "Fagan to Jeth (3 Months) — Rs. 885/-"}
                    </option>
                    <option value="6m_both">
                      {isGu ? "બંને — કારતક થી જેઠ (૬ માસ) — Rs. 1,416/-" : "Both — Kartak to Jeth (6 Months) — Rs. 1,416/-"}
                    </option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#016BB7] hover:bg-[#015a99] text-white py-3.5 text-sm font-extrabold cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>
                  {isGu
                    ? `લગ્ન મુહૂર્ત કાર્ટમાં ઉમેરો — Rs. ${currentPrice.toLocaleString("en-IN")}/-`
                    : `Add Lagna Muhurat to Cart — Rs. ${currentPrice.toLocaleString("en-IN")}/-`}
                </span>
              </button>
            </form>
          )}

          {tab === "upnayan" && (
            <form
              onSubmit={handleUpnayanSubmit}
              className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4"
            >
              <h2 className="text-base sm:text-lg font-extrabold text-[#1F2937] border-b border-slate-100 pb-2">
                {isGu ? "ઉપનયન (જનોઈ) મુહૂર્તની વિગતો" : "Upnayan (Thread Ceremony) Muhurat Details"}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isGu ? "પિતાનું પૂરું નામ *" : "Father's Full Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={upnayan.fatherName}
                    onChange={(e) => setUpnayan({ ...upnayan, fatherName: e.target.value })}
                    placeholder={isGu ? "પિતાનું પૂરું નામ" : "Enter father's full name"}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isGu ? "પિતાની રાશી *" : "Father's Rashi *"}
                  </label>
                  <select
                    value={upnayan.fatherRashi}
                    onChange={(e) => setUpnayan({ ...upnayan, fatherRashi: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    {RASHIS.map((r) => (
                      <option key={r.value} value={r.value}>
                        {r.gu} / {r.en}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isGu ? "માતાનું પૂરું નામ *" : "Mother's Full Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={upnayan.motherName}
                    onChange={(e) => setUpnayan({ ...upnayan, motherName: e.target.value })}
                    placeholder={isGu ? "માતાનું પૂરું નામ" : "Enter mother's full name"}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isGu ? "માતાની રાશી *" : "Mother's Rashi *"}
                  </label>
                  <select
                    value={upnayan.motherRashi}
                    onChange={(e) => setUpnayan({ ...upnayan, motherRashi: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    {RASHIS.map((r) => (
                      <option key={r.value} value={r.value}>
                        {r.gu} / {r.en}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isGu ? "બાળકનું પૂરું નામ *" : "Child's Full Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={upnayan.kidName}
                    onChange={(e) => setUpnayan({ ...upnayan, kidName: e.target.value })}
                    placeholder={isGu ? "બાળકનું પૂરું નામ" : "Enter child's full name"}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isGu ? "બાળકની રાશી *" : "Child's Rashi *"}
                  </label>
                  <select
                    value={upnayan.kidRashi}
                    onChange={(e) => setUpnayan({ ...upnayan, kidRashi: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    {RASHIS.map((r) => (
                      <option key={r.value} value={r.value}>
                        {r.gu} / {r.en}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isGu ? "મુહૂર્ત સ્થળ (શહેર) *" : "Ceremony City / Place *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={upnayan.place}
                    onChange={(e) => setUpnayan({ ...upnayan, place: e.target.value })}
                    placeholder={isGu ? "દા.ત. વડોદરા / મુંબઈ" : "e.g. Vadodara / Mumbai"}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isGu ? "પસંદગીનો મહિનો *" : "Preferred Month *"}
                  </label>
                  <select
                    value={upnayan.month}
                    onChange={(e) => setUpnayan({ ...upnayan, month: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    {UPCOMING_MUHURAT_MONTHS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#016BB7] hover:bg-[#015a99] text-white py-3.5 text-sm font-extrabold cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>
                  {isGu ? "ઉપનયન મુહૂર્ત કાર્ટમાં ઉમેરો — Rs. 885/-" : "Add Upnayan Muhurat — Rs. 885/-"}
                </span>
              </button>
            </form>
          )}

          {tab === "kumbh" && (
            <form
              onSubmit={handleKumbhSubmit}
              className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4"
            >
              <h2 className="text-base sm:text-lg font-extrabold text-[#1F2937] border-b border-slate-100 pb-2">
                {isGu
                  ? "કુંભ મુહૂર્ત, ગૃહારંભ તથા અન્ય મુહૂર્તો (ફક્ત ૧ તારીખ માટે)"
                  : "Kumbh, Gruharambh & Other Muhurats (1 Auspicious Date)"}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isGu ? "માલિકનું પૂરું નામ *" : "Owner's Full Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={kumbh.ownerName}
                    onChange={(e) => setKumbh({ ...kumbh, ownerName: e.target.value })}
                    placeholder={isGu ? "માલિકનું પૂરું નામ" : "Enter owner's full name"}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isGu ? "માલિકની રાશી *" : "Owner's Rashi *"}
                  </label>
                  <select
                    value={kumbh.ownerRashi}
                    onChange={(e) => setKumbh({ ...kumbh, ownerRashi: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    {RASHIS.map((r) => (
                      <option key={r.value} value={r.value}>
                        {r.gu} / {r.en}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isGu ? "મુખ્ય પ્રવેશદ્વારની દિશા *" : "Main Entrance Facing Direction *"}
                  </label>
                  <select
                    value={kumbh.direction}
                    onChange={(e) => setKumbh({ ...kumbh, direction: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    {COMPASS_DIRECTIONS.map((d) => (
                      <option key={d.value} value={d.value}>
                        {isGu ? d.gu : d.en}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isGu ? "પસંદગીનો મહિનો *" : "Preferred Month *"}
                  </label>
                  <select
                    value={kumbh.month}
                    onChange={(e) => setKumbh({ ...kumbh, month: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    {UPCOMING_MUHURAT_MONTHS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isGu ? "સ્થળ / શહેર *" : "City / Location *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={kumbh.place}
                    onChange={(e) => setKumbh({ ...kumbh, place: e.target.value })}
                    placeholder={isGu ? "દા.ત. રાજકોટ, મુંબઈ, અમદાવાદ" : "e.g. Rajkot, Mumbai, Ahmedabad"}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#016BB7] hover:bg-[#015a99] text-white py-3.5 text-sm font-extrabold cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>
                  {isGu ? "કુંભ / ગૃહારંભ મુહૂર્ત ઉમેરો — Rs. 708/-" : "Add Kumbh / Gruharambh Muhurat — Rs. 708/-"}
                </span>
              </button>
            </form>
          )}
        </div>

        {/* Right Summary Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28">
          <div className="rounded-2xl border-2 border-amber-500/30 bg-white p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-amber-700 font-extrabold text-xs">
              <CalendarClock className="h-4 w-4" />
              <span>{isGu ? "શુભ મુહૂર્ત સારાંશ" : "Shubh Muhurat Summary"}</span>
            </div>

            <div className="rounded-xl bg-amber-50/70 p-3.5 flex items-baseline justify-between">
              <span className="text-xs font-bold text-slate-700">
                {isGu ? "સેવા શુલ્ક (GST સહિત)" : "Service Fee (Incl. GST)"}
              </span>
              <span className="text-2xl font-black text-amber-800">
                Rs. {currentPrice.toLocaleString("en-IN")}/-
              </span>
            </div>

            <ul className="space-y-2 text-xs text-slate-700">
              {[
                isGu ? "ચંદ્રબળ, તારાબળ અને ગુરુ-શુક્ર અસ્ત ચકાસણી" : "Chandra-bal, Tara-bal & Guru-Shukra verification",
                isGu ? "ચોક્કસ સમયગાળા અને શુભ લગ્ન સહિત તારીખો" : "Exact auspicious dates with lagna time windows",
                isGu ? "સૌરાષ્ટ્ર ટ્રસ્ટ જ્યોતિષ વિભાગ દ્વારા પ્રમાણિત" : "Prepared by Saurashtra Trust Jyotish scholars",
              ].map((line, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-600">
              <ShieldCheck className="h-4 w-4 text-[#016BB7] shrink-0" />
              <span>{isGu ? "૩–૪ કામકાજના દિવસમાં PDF ડિલિવરી." : "Digital PDF delivered within 3–4 business days."}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
