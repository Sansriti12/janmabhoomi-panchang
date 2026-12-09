"use client";

import React, { useState, useEffect } from "react";
import {
  ScrollText,
  CheckCircle2,
  Globe2,
  Eye,
  X,
  ShoppingBag,
  Clock,
  ShieldCheck,
  MapPin,
} from "lucide-react";
import { Locale } from "@/lib/i18n/config";
import { BIRTH_CITY_PRESETS, KUNDLI_TIERS } from "@/lib/data/services";
import { useCartOrders } from "@/lib/context/CartOrdersContext";
import { useLiveCatalog } from "@/lib/hooks/useLiveCatalog";

export function KundliConfiguratorClient({ lang }: { lang: Locale }) {
  const isGu = lang === "gu";
  const { addToCart } = useCartOrders();
  const { getRate } = useLiveCatalog();

  // Interactive Configurator state
  const [birthRegion, setBirthRegion] = useState<"india" | "abroad">("india");
  const [reportType, setReportType] = useState<"ganit" | "ganit_bhavfal">("ganit_bhavfal");
  const [deliveryRegion, setDeliveryRegion] = useState<"india" | "international">("india");
  const [deliveryFormat, setDeliveryFormat] = useState<"digital" | "print">("print");
  const [sampleOpen, setSampleOpen] = useState(false);

  useEffect(() => {
    if (!sampleOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSampleOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [sampleOpen]);

  // Form fields
  const [kname, setKname] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [motherName, setMotherName] = useState("");
  const [gender, setGender] = useState<"male" | "female">("male");
  const [dob, setDob] = useState("");
  const [birthTime, setBirthTime] = useState("08:30");
  const [timePattern, setTimePattern] = useState<"ST" | "DST">("ST");
  const [birthPlace, setBirthPlace] = useState("");
  const [bpState, setBpState] = useState("");
  const [bpCountry, setBpCountry] = useState("India");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [showCitySuggestions, setShowCitySuggestions] = useState(false);

  // Resolve exact Janmabhoomi Panchang tier (sm=1, 2, 12, 13, 14) with live DB rate
  const baseTier =
    KUNDLI_TIERS.find((t) => {
      if (birthRegion === "india") {
        return t.birthRegion === "india" && t.reportType === reportType;
      }
      if (reportType === "ganit") {
        return t.code === "sm=12";
      }
      return t.code === (deliveryRegion === "international" ? "sm=14" : "sm=13");
    }) || KUNDLI_TIERS[1];

  const livePriceInr = getRate(baseTier.code, baseTier.priceInr);
  const activeTier = {
    ...baseTier,
    priceInr: livePriceInr,
    approxUsd: Math.max(1, Math.round(livePriceInr / 84)),
  };

  const cityMatches = birthPlace.trim()
    ? BIRTH_CITY_PRESETS.filter((c) =>
        c.city.toLowerCase().includes(birthPlace.toLowerCase())
      ).slice(0, 6)
    : BIRTH_CITY_PRESETS.slice(0, 6);

  const selectCityPreset = (preset: (typeof BIRTH_CITY_PRESETS)[number]) => {
    setBirthPlace(preset.city);
    setBpState(preset.state);
    setBpCountry(preset.country);
    setBirthRegion(preset.isAbroad ? "abroad" : "india");
    setTimePattern(preset.defaultDst ? "DST" : "ST");
    setShowCitySuggestions(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!kname.trim() || !dob || !birthPlace.trim()) return;

    addToCart({
      serviceSlug: "kundli",
      serviceCode: activeTier.code,
      titleGu: `કુંડળી — ${activeTier.title.gu}`,
      titleEn: `Kundli — ${activeTier.title.en}`,
      subtitleGu:
        deliveryFormat === "digital"
          ? "ડિજિટલ PDF ડિલિવરી (ઈમેઈલ/WhatsApp)"
          : "ડિજિટલ PDF + પ્રિન્ટ બુકલેટ ડિલિવરી",
      subtitleEn:
        deliveryFormat === "digital"
          ? "Digital PDF Delivery (Email/WhatsApp)"
          : "Digital PDF + Printed Booklet Delivery",
      priceInr: activeTier.priceInr,
      deliveryMode:
        deliveryFormat === "digital"
          ? "digital"
          : deliveryRegion === "international"
          ? "print_intl"
          : "print_india",
      applicantName: kname.trim(),
      detailsSummary: `DOB: ${dob} • ${birthTime} (${timePattern}) • ${birthPlace}, ${bpCountry}`,
      formData: {
        kname,
        fatherName,
        motherName,
        gender,
        dob,
        birthTime,
        timePattern,
        birthPlace,
        bpState,
        bpCountry,
        address1,
        address2,
        city,
        pincode,
      },
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* LEFT: Configurator + Guided Form */}
      <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-6">
        {/* STEP 1: INTERACTIVE TIER CONFIGURATOR */}
        <div className="rounded-2xl border-2 border-[#016BB7]/25 bg-white p-5 sm:p-6 shadow-xs space-y-5">
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#016BB7] text-xs font-black text-white">
                1
              </span>
              <h2 className="text-base sm:text-lg font-extrabold text-[#1F2937]">
                {isGu ? "તમારી કુંડળીનો પ્રકાર પસંદ કરો" : "Configure Your Kundli Package"}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setSampleOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#016BB7]/30 bg-[#F0F6FA] hover:bg-[#016BB7] text-[#016BB7] hover:text-white px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>{isGu ? "સેમ્પલ રિપોર્ટ જુઓ" : "Sample Preview"}</span>
            </button>
          </div>

          {/* Birth Country Toggle */}
          <div className="space-y-2">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600">
              {isGu ? "બાળકનો જન્મ ક્યાં થયો છે?" : "Where was the child / person born?"}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  val: "india" as const,
                  title: isGu ? "ભારતમાં જન્મ (India)" : "Born in India",
                  sub: isGu ? "IST સમય મુજબ નિરયન ગણિત" : "Standard IST Nirayan Calculation",
                },
                {
                  val: "abroad" as const,
                  title: isGu ? "વિદેશમાં જન્મ (Abroad / NRI)" : "Born Outside India (NRI / Global)",
                  sub: isGu ? "આંતરરાષ્ટ્રીય અક્ષાંશ-રેખાંશ અને D.S.T. સહિત" : "Global Coordinates & D.S.T. Adjustment",
                },
              ].map((opt) => {
                const active = birthRegion === opt.val;
                return (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => {
                      setBirthRegion(opt.val);
                      if (opt.val === "india") {
                        setDeliveryRegion("india");
                        setBpCountry("India");
                        setTimePattern("ST");
                      } else {
                        setTimePattern("DST");
                      }
                    }}
                    className={`rounded-xl border-2 p-3.5 text-left transition-all cursor-pointer ${
                      active
                        ? "border-[#016BB7] bg-[#F0F6FA]"
                        : "border-slate-200 hover:border-slate-300 bg-white"
                    }`}
                  >
                    <p className="text-sm font-extrabold text-[#1F2937]">{opt.title}</p>
                    <p className="text-[11px] text-slate-600 mt-0.5">{opt.sub}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Report Depth Toggle */}
          <div className="space-y-2">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600">
              {isGu ? "રિપોર્ટની વિગત" : "Report Type"}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  val: "ganit" as const,
                  title: isGu ? "નિરયન ગણિત (ફક્ત)" : "Nirayan Ganit Only",
                  sub: isGu ? "લગ્ન, નવમાંશ, ગ્રહસ્પષ્ટ અને દશા કોષ્ટકો" : "Charts, Planetary Degrees & Dasha Tables",
                  price: `Rs. ${(birthRegion === "india"
                    ? getRate("sm=1", 649)
                    : getRate("sm=12", 1239)
                  ).toLocaleString("en-IN")}/-`,
                },
                {
                  val: "ganit_bhavfal" as const,
                  title: isGu ? "નિરયન ગણિત + સંપૂર્ણ ભાવફળ" : "Nirayan Ganit + Full Bhavfal",
                  sub: isGu ? "ગણિત ઉપરાંત ૧૨ ભાવોનું વિસ્તૃત જીવન ફળકથન" : "Ganit + 12-House Life Predictions & Remedies",
                  price: `Rs. ${(birthRegion === "india"
                    ? getRate("sm=2", 885)
                    : deliveryRegion === "international"
                    ? getRate("sm=14", 2183)
                    : getRate("sm=13", 1829)
                  ).toLocaleString("en-IN")}/-`,
                },
              ].map((opt) => {
                const active = reportType === opt.val;
                return (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => setReportType(opt.val)}
                    className={`rounded-xl border-2 p-3.5 text-left transition-all cursor-pointer ${
                      active
                        ? "border-[#016BB7] bg-[#F0F6FA]"
                        : "border-slate-200 hover:border-slate-300 bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-extrabold text-[#1F2937]">{opt.title}</p>
                      <span className="text-xs font-black text-[#016BB7] shrink-0">
                        {opt.price}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-0.5">{opt.sub}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* International Dispatch Option (explains sm=13 vs sm=14 cleanly!) */}
          {birthRegion === "abroad" && reportType === "ganit_bhavfal" && (
            <div className="space-y-2 rounded-xl bg-amber-50/70 border border-amber-200 p-3.5">
              <label className="block text-xs font-extrabold text-amber-900">
                {isGu
                  ? "પ્રિન્ટ બુકલેટ ડિસ્પેચ ક્યાં મોકલવાની છે? (sm=13 vs sm=14)"
                  : "Printed Booklet Dispatch Region (Clarifies sm=13 vs sm=14)"}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setDeliveryRegion("india")}
                  className={`rounded-lg border p-2.5 text-left text-xs font-bold cursor-pointer ${
                    deliveryRegion === "india"
                      ? "border-[#016BB7] bg-white text-[#016BB7]"
                      : "border-amber-200 bg-white/60 text-slate-700"
                  }`}
                >
                  <div>{isGu ? "PDF + ભારત સરનામે ડિલિવરી" : "Digital PDF + India Address"}</div>
                  <div className="text-[11px] font-black mt-0.5">Rs. 1,829/- (sm=13)</div>
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryRegion("international")}
                  className={`rounded-lg border p-2.5 text-left text-xs font-bold cursor-pointer ${
                    deliveryRegion === "international"
                      ? "border-[#016BB7] bg-white text-[#016BB7]"
                      : "border-amber-200 bg-white/60 text-slate-700"
                  }`}
                >
                  <div>{isGu ? "PDF + વિદેશ કુરિયર ડિસ્પેચ" : "Digital PDF + International Dispatch"}</div>
                  <div className="text-[11px] font-black mt-0.5">Rs. 2,183/- (sm=14)</div>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* STEP 2: BIRTH DETAILS */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#016BB7] text-xs font-black text-white">
              2
            </span>
            <h2 className="text-base sm:text-lg font-extrabold text-[#1F2937]">
              {isGu ? "જન્મની વિગતો દાખલ કરો" : "Enter Birth Details"}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {isGu ? "જેની કુંડળી બનાવવાની છે તેનું પૂરું નામ *" : "Full Name of Person / Child *"}
              </label>
              <input
                type="text"
                required
                value={kname}
                onChange={(e) => setKname(e.target.value)}
                placeholder={isGu ? "દા.ત. આરવ રમેશભાઈ પટેલ" : "e.g. Aarav Rameshbhai Patel"}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {isGu ? "પિતાનું નામ *" : "Father's Name *"}
              </label>
              <input
                type="text"
                required
                value={fatherName}
                onChange={(e) => setFatherName(e.target.value)}
                placeholder={isGu ? "પિતાનું પૂરું નામ" : "Father's full name"}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {isGu ? "માતાનું નામ *" : "Mother's Name *"}
              </label>
              <input
                type="text"
                required
                value={motherName}
                onChange={(e) => setMotherName(e.target.value)}
                placeholder={isGu ? "માતાનું પૂરું નામ" : "Mother's full name"}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {isGu ? "જાતિ (Gender) *" : "Gender *"}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(["male", "female"] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    className={`rounded-lg border py-2 text-xs font-bold cursor-pointer ${
                      gender === g
                        ? "border-[#016BB7] bg-[#F0F6FA] text-[#016BB7]"
                        : "border-slate-300 text-slate-700"
                    }`}
                  >
                    {g === "male"
                      ? isGu
                        ? "પુરુષ / બાળક (Male)"
                        : "Male"
                      : isGu
                      ? "સ્ત્રી / બાળકી (Female)"
                      : "Female"}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {isGu ? "સમય પદ્ધતિ (S.T. / D.S.T.) *" : "Time Pattern (Auto-detected by City) *"}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(["ST", "DST"] as const).map((tp) => (
                  <button
                    key={tp}
                    type="button"
                    onClick={() => setTimePattern(tp)}
                    className={`rounded-lg border py-2 text-xs font-bold cursor-pointer ${
                      timePattern === tp
                        ? "border-[#016BB7] bg-[#F0F6FA] text-[#016BB7]"
                        : "border-slate-300 text-slate-700"
                    }`}
                  >
                    {tp === "ST" ? "S.T. (Standard)" : "D.S.T. (Daylight)"}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {isGu ? "જન્મ તારીખ *" : "Date of Birth *"}
              </label>
              <input
                type="date"
                required
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {isGu ? "જન્મ સમય *" : "Time of Birth *"}
              </label>
              <input
                type="time"
                required
                value={birthTime}
                onChange={(e) => setBirthTime(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
              />
            </div>

            {/* Smart City Autocomplete */}
            <div className="relative sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {isGu
                  ? "જન્મ સ્થળ / શહેર * (ટાઇપ કરો અથવા સૂચિમાંથી પસંદ કરો)"
                  : "Birth Place / City * (Type or pick from Indian & Global cities)"}
              </label>
              <div className="relative">
                <MapPin className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  required
                  value={birthPlace}
                  onFocus={() => setShowCitySuggestions(true)}
                  onBlur={() => setTimeout(() => setShowCitySuggestions(false), 180)}
                  onChange={(e) => {
                    setBirthPlace(e.target.value);
                    setShowCitySuggestions(true);
                  }}
                  placeholder={isGu ? "દા.ત. અમદાવાદ, મુંબઈ, લંડન, ન્યૂ યોર્ક..." : "e.g. Ahmedabad, Mumbai, London, New York..."}
                  className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
                />
              </div>
              {showCitySuggestions && cityMatches.length > 0 && (
                <div className="absolute z-20 mt-1 w-full rounded-xl border border-slate-200 bg-white shadow-lg overflow-hidden">
                  {cityMatches.map((preset) => (
                    <button
                      key={`${preset.city}-${preset.country}`}
                      type="button"
                      onMouseDown={() => selectCityPreset(preset)}
                      className="w-full px-3.5 py-2 text-left text-xs hover:bg-[#F0F6FA] flex items-center justify-between cursor-pointer"
                    >
                      <span className="font-bold text-[#1F2937]">
                        {preset.city}, {preset.state}, {preset.country}
                      </span>
                      <span className="text-[10px] font-semibold text-[#016BB7]">
                        {preset.tzLabel}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {isGu ? "રાજ્ય *" : "State / Province *"}
              </label>
              <input
                type="text"
                required
                value={bpState}
                onChange={(e) => setBpState(e.target.value)}
                placeholder="Gujarat / Maharashtra / London"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {isGu ? "દેશ *" : "Country *"}
              </label>
              <input
                type="text"
                required
                value={bpCountry}
                onChange={(e) => setBpCountry(e.target.value)}
                placeholder="India / UK / USA"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* STEP 3: DELIVERY PREFERENCE (Fixes mandatory 3-line address friction!) */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#016BB7] text-xs font-black text-white">
              3
            </span>
            <h2 className="text-base sm:text-lg font-extrabold text-[#1F2937]">
              {isGu ? "ડિલિવરી પસંદગી (PDF / પોસ્ટલ)" : "Delivery Preference (Digital / Postal)"}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setDeliveryFormat("digital")}
              className={`rounded-xl border-2 p-3 text-left text-xs font-bold cursor-pointer ${
                deliveryFormat === "digital"
                  ? "border-[#016BB7] bg-[#F0F6FA] text-[#016BB7]"
                  : "border-slate-200 text-slate-700"
              }`}
            >
              <div>{isGu ? "માત્ર ડિજિટલ PDF (ઈમેઈલ અને PDF વૉલ્ટ)" : "Digital PDF Only (Email & PDF Vault)"}</div>
              <div className="text-[11px] font-normal text-slate-500 mt-0.5">
                {isGu ? "પોસ્ટલ સરનામાની જરૂર નથી — ઝડપી ડિલિવરી" : "No postal address required — fastest delivery"}
              </div>
            </button>
            <button
              type="button"
              onClick={() => setDeliveryFormat("print")}
              className={`rounded-xl border-2 p-3 text-left text-xs font-bold cursor-pointer ${
                deliveryFormat === "print"
                  ? "border-[#016BB7] bg-[#F0F6FA] text-[#016BB7]"
                  : "border-slate-200 text-slate-700"
              }`}
            >
              <div>{isGu ? "ડિજિટલ PDF + પ્રિન્ટ બુકલેટ (પોસ્ટ દ્વારા)" : "Digital PDF + Printed Booklet by Post"}</div>
              <div className="text-[11px] font-normal text-slate-500 mt-0.5">
                {isGu ? "સરનામું લાઇન ૨/૩ વૈકલ્પિક છે" : "Address Line 2 & Landmark are optional"}
              </div>
            </button>
          </div>

          {deliveryFormat === "print" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isGu ? "સરનામું લાઇન ૧ *" : "Street Address Line 1 *"}
                </label>
                <input
                  type="text"
                  required
                  value={address1}
                  onChange={(e) => setAddress1(e.target.value)}
                  placeholder={isGu ? "ઘર/ફ્લેટ નં., સોસાયટી, રોડ" : "House/Flat No., Building, Street"}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isGu ? "સરનામું લાઇન ૨ / લેન્ડમાર્ક (વૈકલ્પિક)" : "Address Line 2 / Landmark (Optional)"}
                </label>
                <input
                  type="text"
                  value={address2}
                  onChange={(e) => setAddress2(e.target.value)}
                  placeholder={isGu ? "વૈકલ્પિક" : "Optional"}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isGu ? "શહેર *" : "City *"}
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isGu ? "પિન કોડ / ZIP *" : "PIN / Postal Code *"}
                </label>
                <input
                  type="text"
                  required
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#016BB7] hover:bg-[#015a99] text-white py-3.5 text-sm font-extrabold shadow-sm transition-colors cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>
              {isGu
                ? `કાર્ટમાં ઉમેરો — Rs. ${activeTier.priceInr.toLocaleString("en-IN")}/-`
                : `Add to Cart — Rs. ${activeTier.priceInr.toLocaleString("en-IN")}/-`}
            </span>
          </button>
        </div>
      </form>

      {/* RIGHT: STICKY ORDER SUMMARY */}
      <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
        <div className="rounded-2xl border-2 border-[#016BB7]/30 bg-white p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F0F6FA] px-2.5 py-0.5 text-[11px] font-extrabold text-[#016BB7]">
              <ScrollText className="h-3 w-3" />
              <span>{isGu ? "નિરયન કુંડળી" : "Nirayan Kundli"}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
              <Clock className="h-3.5 w-3.5" />
              <span>{activeTier.turnaround[lang]}</span>
            </span>
          </div>

          <div>
            <h3 className="text-base font-extrabold text-[#1F2937]">{activeTier.title[lang]}</h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              {activeTier.shortDesc[lang]}
            </p>
          </div>

          <div className="rounded-xl bg-[#F0F6FA] p-3.5 flex items-baseline justify-between">
            <div>
              <p className="text-[11px] font-bold text-slate-600">
                {isGu ? "કુલ સેવા શુલ્ક (GST સહિત)" : "Total Fee (Incl. GST)"}
              </p>
              <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                <Globe2 className="h-3 w-3" />
                <span>≈ USD ${activeTier.approxUsd}</span>
              </p>
            </div>
            <span className="text-2xl font-black text-[#016BB7]">
              Rs. {activeTier.priceInr.toLocaleString("en-IN")}/-
            </span>
          </div>

          <div className="space-y-2 pt-1">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
              {isGu ? "આ રિપોર્ટમાં શું સામેલ છે:" : "What's Included:"}
            </p>
            <ul className="space-y-1.5">
              {activeTier.includes.map((inc, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{inc[lang]}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-600">
            <ShieldCheck className="h-4 w-4 text-[#016BB7] shrink-0" />
            <span>
              {isGu
                ? "જન્મભૂમિ પંચાંગ (સૌરાષ્ટ્ર ટ્રસ્ટ) દ્વારા પ્રમાણિત નિરયન ગણતરી."
                : "Verified by Janmabhoomi Panchang (Saurashtra Trust) Jyotish scholars."}
            </span>
          </div>
        </div>
      </aside>

      {/* ENHANCED MULTI-PAGE WATERMARKED SAMPLE REPORT PREVIEW MODAL */}
      {sampleOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isGu ? "જન્મભૂમિ નિરયન કુંડળી સેમ્પલ પ્રિવ્યુ" : "Janmabhoomi Nirayan Kundli Sample Preview"}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSampleOpen(false);
          }}
          className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="sticky top-0 z-10 bg-[#016BB7] text-white px-5 py-3.5 flex items-center justify-between">
              <h3 className="text-sm font-extrabold">
                {isGu
                  ? "જન્મભૂમિ નિરયન કુંડળી — સત્તાવાર સેમ્પલ પ્રિવ્યુ"
                  : "Janmabhoomi Nirayan Kundli — Official Sample Report Preview"}
              </h3>
              <button
                type="button"
                onClick={() => setSampleOpen(false)}
                className="p-1 hover:bg-white/20 rounded cursor-pointer"
                aria-label="Close sample preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-5 space-y-4 text-xs relative">
              {/* Watermarked Official Page */}
              <div className="relative rounded-xl border-2 border-amber-300 bg-[#FAF8F3] p-5 space-y-4 overflow-hidden">
                <div className="pointer-events-none select-none absolute inset-0 flex items-center justify-center opacity-[0.07] -rotate-12 text-5xl font-black text-[#016BB7]">
                  JANMABHOOMI SAMPLE
                </div>

                <div className="flex flex-wrap justify-between items-center gap-2 font-bold text-[#B83232] border-b border-amber-300 pb-2">
                  <span>॥ શ્રી ગણેશાય નમઃ ॥</span>
                  <span className="text-[#016BB7]">જન્મભૂમિ ખગોળસિદ્ધ પંચાંગ (સૌરાષ્ટ્ર ટ્રસ્ટ)</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  {/* Traditional North-Indian Diamond Lagna Kundli SVG */}
                  <div className="md:col-span-5 flex flex-col items-center">
                    <svg viewBox="0 0 200 200" className="w-44 h-44 bg-white border-2 border-[#B83232] rounded">
                      <line x1="0" y1="0" x2="200" y2="200" stroke="#B83232" strokeWidth="1.5" />
                      <line x1="200" y1="0" x2="0" y2="200" stroke="#B83232" strokeWidth="1.5" />
                      <polygon points="100,0 200,100 100,200 0,100" fill="none" stroke="#B83232" strokeWidth="1.5" />
                      <text x="100" y="42" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#016BB7">૫ (લગ્ન)</text>
                      <text x="100" y="56" textAnchor="middle" fontSize="9" fill="#1F2937">સૂ • બુ</text>
                      <text x="48" y="25" textAnchor="middle" fontSize="10" fill="#475569">૬</text>
                      <text x="152" y="25" textAnchor="middle" fontSize="10" fill="#475569">૪ ચં</text>
                      <text x="24" y="54" textAnchor="middle" fontSize="10" fill="#475569">૭ શુ</text>
                      <text x="176" y="54" textAnchor="middle" fontSize="10" fill="#475569">૩ ગુ</text>
                      <text x="50" y="104" textAnchor="middle" fontSize="10" fill="#475569">૮</text>
                      <text x="150" y="104" textAnchor="middle" fontSize="10" fill="#475569">૨ રા</text>
                      <text x="100" y="156" textAnchor="middle" fontSize="10" fill="#475569">૧૧ શ</text>
                      <text x="24" y="154" textAnchor="middle" fontSize="10" fill="#475569">૯ મં</text>
                      <text x="176" y="154" textAnchor="middle" fontSize="10" fill="#475569">૧ કે</text>
                      <text x="48" y="185" textAnchor="middle" fontSize="10" fill="#475569">૧૦</text>
                      <text x="152" y="185" textAnchor="middle" fontSize="10" fill="#475569">૧૨</text>
                    </svg>
                    <p className="mt-1.5 text-[11px] font-extrabold text-[#B83232]">
                      {isGu ? "લગ્ન કુંડળી (નિરયન)" : "Nirayan Lagna Chart"}
                    </p>
                  </div>

                  {/* Key Astronomical Details */}
                  <div className="md:col-span-7 space-y-2 text-slate-800">
                    <div className="grid grid-cols-2 gap-2 bg-white rounded-lg border border-amber-200 p-3">
                      <div><strong>{isGu ? "જન્મ નક્ષત્ર:" : "Nakshatra:"}</strong> રોહિણી (ચરણ ૨)</div>
                      <div><strong>{isGu ? "જન્મ રાશી:" : "Rashi:"}</strong> વૃષભ (બ, વ, ઉ)</div>
                      <div><strong>{isGu ? "લગ્ન:" : "Lagna:"}</strong> સિંહ લગ્ન</div>
                      <div><strong>{isGu ? "ગણ / નાડી:" : "Gana / Nadi:"}</strong> મનુષ્ય / અંત્ય</div>
                      <div><strong>{isGu ? "અયનાંશ:" : "Ayanamsha:"}</strong> 24° 13&apos; 18&quot;</div>
                      <div><strong>{isGu ? "મહાદશા:" : "Mahadasha:"}</strong> ચંદ્ર (૭ વર્ષ)</div>
                    </div>
                    <div className="rounded-lg bg-white border border-amber-200 p-3">
                      <p className="font-extrabold text-[#016BB7] mb-1">
                        {isGu ? "ભાવફળ સારાંશ (નમૂનો):" : "12-House Bhavfal Excerpt (Sample):"}
                      </p>
                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        {isGu
                          ? "પ્રથમ ભાવમાં સૂર્ય-બુધ બુધાદિત્ય યોગ બુદ્ધિમત્તા, ઉત્તમ શિક્ષણ અને નેતૃત્વ શક્તિ પ્રદાન કરે છે. નવમ ભાવ પર ગુરુની શુભ દૃષ્ટિ ભાગ્યોદય અને ઉચ્ચ પ્રગતિ સૂચવે છે..."
                          : "Budhaditya Yoga in the Ascendant grants sharp intellect, academic excellence, and strong leadership. Jupiter's auspicious aspect supports long-term prosperity..."}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-slate-600">
                {isGu
                  ? "તમારી સંપૂર્ણ કુંડળી (૧૫–૨૮ પાનાં) ગુજરાતીમાં સુંદર PDF અને પ્રિન્ટ બુકલેટ સ્વરૂપે જન્મભૂમિ ભવન (મુંબઈ) થી તૈયાર કરીને મોકલવામાં આવશે."
                  : "Your complete 15–28 page report is formatted in crisp Gujarati PDF and printed booklet form by our Mumbai Fort Panchang office."}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
