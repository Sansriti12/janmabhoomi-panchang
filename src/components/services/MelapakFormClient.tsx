"use client";

import React, { useState, useEffect } from "react";
import { HeartHandshake, ShoppingBag, CheckCircle2, ShieldCheck, Clock, Eye, X } from "lucide-react";
import { Locale } from "@/lib/i18n/config";
import { useCartOrders } from "@/lib/context/CartOrdersContext";
import { useLiveCatalog } from "@/lib/hooks/useLiveCatalog";

export function MelapakFormClient({ lang }: { lang: Locale }) {
  const isGu = lang === "gu";
  const { addToCart } = useCartOrders();
  const { getRate } = useLiveCatalog();
  const melapakRate = getRate("melapak/lagna", 885);
  const [sampleOpen, setSampleOpen] = useState(false);

  useEffect(() => {
    if (!sampleOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSampleOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [sampleOpen]);

  const [groom, setGroom] = useState({
    name: "",
    dob: "",
    time: "09:00",
    timePattern: "ST",
    place: "",
    state: "",
    country: "India",
  });

  const [bride, setBride] = useState({
    name: "",
    dob: "",
    time: "10:00",
    timePattern: "ST",
    place: "",
    state: "",
    country: "India",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!groom.name.trim() || !bride.name.trim() || !groom.dob || !bride.dob) return;

    addToCart({
      serviceSlug: "melapak",
      serviceCode: "melapak/lagna",
      titleGu: "લગ્ન મેળાપક (વર-કન્યા કુંડળી મિલાન)",
      titleEn: "Lagna Melapak (Marriage Horoscope Matching)",
      subtitleGu: "અષ્ટકૂટ ગુણ મિલાન + મંગળ/નાડી દોષ વિશ્લેષણ",
      subtitleEn: "Ashtakoot Guna Milan + Manglik & Nadi Dosha Report",
      priceInr: melapakRate,
      deliveryMode: "digital",
      applicantName: `${groom.name.trim()} & ${bride.name.trim()}`,
      detailsSummary: `Groom: ${groom.dob} (${groom.place}) | Bride: ${bride.dob} (${bride.place})`,
      formData: {
        groomName: groom.name,
        groomDob: groom.dob,
        groomTime: `${groom.time} ${groom.timePattern}`,
        groomPlace: `${groom.place}, ${groom.state}, ${groom.country}`,
        brideName: bride.name,
        brideDob: bride.dob,
        brideTime: `${bride.time} ${bride.timePattern}`,
        bridePlace: `${bride.place}, ${bride.state}, ${bride.country}`,
      },
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Groom Card */}
          <div className="rounded-2xl border-2 border-[#016BB7]/25 bg-white p-5 shadow-xs space-y-3.5">
            <h2 className="text-base font-extrabold text-[#016BB7] border-b border-slate-100 pb-2">
              {isGu ? "વરરાજાની માહિતી (Groom's Details)" : "Groom's Birth Details"}
            </h2>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {isGu ? "વરરાજાનું પૂરું નામ *" : "Groom's Full Name *"}
              </label>
              <input
                type="text"
                required
                value={groom.name}
                onChange={(e) => setGroom({ ...groom, name: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isGu ? "જન્મ તારીખ *" : "Birth Date *"}
                </label>
                <input
                  type="date"
                  required
                  value={groom.dob}
                  onChange={(e) => setGroom({ ...groom, dob: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs focus:border-[#016BB7] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isGu ? "જન્મ સમય *" : "Birth Time *"}
                </label>
                <input
                  type="time"
                  required
                  value={groom.time}
                  onChange={(e) => setGroom({ ...groom, time: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs focus:border-[#016BB7] focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {isGu ? "સમય પદ્ધતિ" : "Time Pattern"}
              </label>
              <select
                value={groom.timePattern}
                onChange={(e) => setGroom({ ...groom, timePattern: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#016BB7] focus:outline-none"
              >
                <option value="ST">S.T. (Standard Time)</option>
                <option value="DST">D.S.T. (Daylight Saving — Abroad)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {isGu ? "જન્મ સ્થળ (શહેર) *" : "Birth City *"}
              </label>
              <input
                type="text"
                required
                value={groom.place}
                onChange={(e) => setGroom({ ...groom, place: e.target.value })}
                placeholder="Mumbai / Surat / London"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isGu ? "રાજ્ય *" : "State *"}
                </label>
                <input
                  type="text"
                  required
                  value={groom.state}
                  onChange={(e) => setGroom({ ...groom, state: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs focus:border-[#016BB7] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isGu ? "દેશ *" : "Country *"}
                </label>
                <input
                  type="text"
                  required
                  value={groom.country}
                  onChange={(e) => setGroom({ ...groom, country: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs focus:border-[#016BB7] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Bride Card */}
          <div className="rounded-2xl border-2 border-[#B83232]/25 bg-white p-5 shadow-xs space-y-3.5">
            <h2 className="text-base font-extrabold text-[#B83232] border-b border-slate-100 pb-2">
              {isGu ? "કન્યાની માહિતી (Bride's Details)" : "Bride's Birth Details"}
            </h2>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {isGu ? "કન્યાનું પૂરું નામ *" : "Bride's Full Name *"}
              </label>
              <input
                type="text"
                required
                value={bride.name}
                onChange={(e) => setBride({ ...bride, name: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isGu ? "જન્મ તારીખ *" : "Birth Date *"}
                </label>
                <input
                  type="date"
                  required
                  value={bride.dob}
                  onChange={(e) => setBride({ ...bride, dob: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs focus:border-[#016BB7] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isGu ? "જન્મ સમય *" : "Birth Time *"}
                </label>
                <input
                  type="time"
                  required
                  value={bride.time}
                  onChange={(e) => setBride({ ...bride, time: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs focus:border-[#016BB7] focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {isGu ? "સમય પદ્ધતિ" : "Time Pattern"}
              </label>
              <select
                value={bride.timePattern}
                onChange={(e) => setBride({ ...bride, timePattern: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#016BB7] focus:outline-none"
              >
                <option value="ST">S.T. (Standard Time)</option>
                <option value="DST">D.S.T. (Daylight Saving — Abroad)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {isGu ? "જન્મ સ્થળ (શહેર) *" : "Birth City *"}
              </label>
              <input
                type="text"
                required
                value={bride.place}
                onChange={(e) => setBride({ ...bride, place: e.target.value })}
                placeholder="Ahmedabad / Rajkot / New York"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isGu ? "રાજ્ય *" : "State *"}
                </label>
                <input
                  type="text"
                  required
                  value={bride.state}
                  onChange={(e) => setBride({ ...bride, state: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs focus:border-[#016BB7] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isGu ? "દેશ *" : "Country *"}
                </label>
                <input
                  type="text"
                  required
                  value={bride.country}
                  onChange={(e) => setBride({ ...bride, country: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs focus:border-[#016BB7] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#016BB7] hover:bg-[#015a99] text-white py-3.5 text-sm font-extrabold shadow-sm transition-colors cursor-pointer"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>
            {isGu
              ? `મેળાપક કાર્ટમાં ઉમેરો — Rs. ${melapakRate.toLocaleString("en-IN")}/-`
              : `Add Lagna Melapak to Cart — Rs. ${melapakRate.toLocaleString("en-IN")}/-`}
          </span>
        </button>
      </form>

      {/* Sticky Summary */}
      <aside className="lg:col-span-4 lg:sticky lg:top-28">
        <div className="rounded-2xl border-2 border-[#B83232]/25 bg-white p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#B83232]">
              <HeartHandshake className="h-4 w-4" />
              <span>{isGu ? "લગ્ન મેળાપક" : "Lagna Melapak"}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-slate-500 font-semibold">
              <Clock className="h-3.5 w-3.5" />
              <span>{isGu ? "૩–૪ દિવસ" : "3–4 Days"}</span>
            </span>
          </div>

          <div className="rounded-xl bg-red-50/70 p-3.5 flex items-baseline justify-between">
            <span className="text-xs font-bold text-slate-700">
              {isGu ? "સેવા શુલ્ક (GST સહિત)" : "Service Fee (Incl. GST)"}
            </span>
            <span className="text-2xl font-black text-[#B83232]">
              Rs. {melapakRate.toLocaleString("en-IN")}/-
            </span>
          </div>

          <ul className="space-y-2 text-xs text-slate-700">
            {[
              isGu ? "૩૬ ગુણ અષ્ટકૂટ મેળાપક વિશ્લેષણ" : "Complete 36-point Ashtakoot Guna Milan",
              isGu ? "મંગળ દોષ, ભકૂટ અને નાડી દોષ ચકાસણી" : "Manglik, Bhakoot & Nadi Dosha verification",
              isGu ? "વર અને કન્યા બંને માટે S.T. / D.S.T. સપોર્ટ" : "S.T. & D.S.T. timezone support for both",
              isGu ? "ડિજિટલ PDF + પોસ્ટલ રિપોર્ટ" : "Digital PDF + Official printed report",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-3 border-t border-slate-100 space-y-2.5">
            <button
              type="button"
              onClick={() => setSampleOpen(true)}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#B83232]/30 bg-red-50/50 hover:bg-red-50 text-[#B83232] py-2 text-xs font-bold cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>{isGu ? "૩૬ ગુણ મેળાપક સેમ્પલ જુઓ" : "View 36-Point Sample Report"}</span>
            </button>
            <div className="flex items-center gap-2 text-[11px] text-slate-600">
              <ShieldCheck className="h-4 w-4 text-[#016BB7] shrink-0" />
              <span>
                {isGu
                  ? "જન્મભૂમિ પંચાંગના અનુભવી જ્યોતિષાચાર્યો દ્વારા પ્રમાણિત."
                  : "Verified by senior Janmabhoomi Panchang Jyotishacharyas."}
              </span>
            </div>
          </div>
        </div>
      </aside>

      {sampleOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isGu ? "લગ્ન મેળાપક સેમ્પલ પ્રિવ્યુ" : "Lagna Melapak Sample Preview"}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSampleOpen(false);
          }}
          className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl overflow-hidden">
            <div className="bg-[#B83232] text-white px-5 py-3.5 flex items-center justify-between">
              <h3 className="text-sm font-extrabold">
                {isGu ? "લગ્ન મેળાપક — ૩૬ ગુણ અષ્ટકૂટ સેમ્પલ" : "Lagna Melapak — 36-Point Ashtakoot Sample"}
              </h3>
              <button
                type="button"
                onClick={() => setSampleOpen(false)}
                aria-label="Close sample preview"
                className="p-1 hover:bg-white/20 rounded cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-xs">
              <div className="rounded-xl border border-amber-200 bg-[#FAF8F3] p-4 space-y-2">
                <div className="flex justify-between font-bold text-[#016BB7]">
                  <span>અષ્ટકૂટ ગુણ મિલાન (Ashtakoot Milan)</span>
                  <span className="text-emerald-700">28.5 / 36 ગુણ (ઉત્તમ)</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-amber-200 text-[11px]">
                  <div>વર્ણ (Varna): <strong>1 / 1</strong></div>
                  <div>વશ્ય (Vashya): <strong>2 / 2</strong></div>
                  <div>તારા (Tara): <strong>3 / 3</strong></div>
                  <div>યોનિ (Yoni): <strong>3 / 4</strong></div>
                  <div>ગ્રહ મૈત્રી (Maitri): <strong>5 / 5</strong></div>
                  <div>ગણ (Gana): <strong>5 / 6</strong></div>
                  <div>ભકૂટ (Bhakoot): <strong>3.5 / 7</strong></div>
                  <div>નાડી (Nadi): <strong>6 / 8</strong></div>
                </div>
                <p className="pt-2 text-[11px] font-bold text-emerald-800">
                  {isGu
                    ? "મંગળ દોષ: કોઈ પ્રબળ મંગળ દોષ નથી • લગ્ન માટે શુભ યોગ્યતા."
                    : "Manglik Verification: No severe Manglik Dosha • Favorable match."}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
