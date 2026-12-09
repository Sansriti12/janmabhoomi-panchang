"use client";

import React, { useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ShoppingBag,
  Globe2,
  ShieldCheck,
  Sun,
  Truck,
  FileText,
} from "lucide-react";
import { Locale } from "@/lib/i18n/config";
import { useCartOrders } from "@/lib/context/CartOrdersContext";
import { useLiveCatalog } from "@/lib/hooks/useLiveCatalog";

interface PanchangEdition {
  code: string;
  titleGu: string;
  titleEn: string;
  descGu: string;
  descEn: string;
  priceInr: number;
  deliveryMode: "digital" | "print_india" | "print_intl";
  badgeGu?: string;
  badgeEn?: string;
}

const EDITIONS: PanchangEdition[] = [
  {
    code: "panchang/vs2083-print-india",
    titleGu: "પ્રિન્ટ પુસ્તિકા — ભારત ડિલિવરી",
    titleEn: "Annual Print Book — India Delivery",
    descGu: "સંપૂર્ણ વિક્રમ સંવત ૨૦૮૩ પ્રિન્ટ પંચાંગ પુસ્તિકા, ભારતમાં પોસ્ટલ ડિલિવરી સહિત.",
    descEn: "Complete Vikram Samvat 2083 printed Panchang book with India Post doorstep delivery.",
    priceInr: 180,
    deliveryMode: "print_india",
  },
  {
    code: "panchang/vs2083-combo",
    titleGu: "કોમ્બો — પ્રિન્ટ પુસ્તિકા + ડિજિટલ PDF",
    titleEn: "Combo — Print Book + Digital E-Panchang PDF",
    descGu: "પ્રિન્ટ પુસ્તિકા ઘરે બેઠા + મોબાઇલ/ટેબ્લેટ માટે તાત્કાલિક ડિજિટલ PDF આવૃત્તિ.",
    descEn: "Printed Panchang book delivered to your home plus instant Digital PDF for mobile & tablet.",
    priceInr: 250,
    deliveryMode: "print_india",
    badgeGu: "સૌથી લોકપ્રિય",
    badgeEn: "Best Value",
  },
  {
    code: "panchang/vs2083-digital",
    titleGu: "માત્ર ડિજિટલ E-Panchang PDF",
    titleEn: "Digital E-Panchang PDF Only",
    descGu: "કોઈપણ દેશમાં તાત્કાલિક ડાઉનલોડ — મોબાઇલ, iPad અને લેપટોપ પર વાંચવા માટે ઉત્તમ.",
    descEn: "Instant digital PDF edition accessible worldwide on phone, tablet, or desktop.",
    priceInr: 120,
    deliveryMode: "digital",
  },
  {
    code: "panchang/vs2083-print-intl",
    titleGu: "પ્રિન્ટ પુસ્તિકા — વિદેશ ડિલિવરી (NRI / Global)",
    titleEn: "Annual Print Book — International Dispatch",
    descGu: "UK, USA, Canada, Kenya, Australia અને અન્ય દેશોમાં એર-મેઇલ/કુરિયર ડિલિવરી સહિત.",
    descEn: "Printed VS 2083 Panchang book dispatched internationally to UK, USA, Canada, Africa & Australia.",
    priceInr: 950,
    deliveryMode: "print_intl",
  },
];

export function BuyPanchangClient({ lang }: { lang: Locale }) {
  const isGu = lang === "gu";
  const { addToCart } = useCartOrders();
  const { getRate } = useLiveCatalog();

  const [selectedCode, setSelectedCode] = useState<string>(EDITIONS[1].code);
  const [quantity, setQuantity] = useState<number>(1);
  const [recipientName, setRecipientName] = useState("");
  const [address1, setAddress1] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [country, setCountry] = useState("India");

  const baseEdition = EDITIONS.find((e) => e.code === selectedCode) || EDITIONS[1];
  const edition = {
    ...baseEdition,
    priceInr: getRate(baseEdition.code, baseEdition.priceInr),
  };
  const needsPostal = edition.deliveryMode !== "digital";
  const totalInr = edition.priceInr * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientName.trim()) return;

    addToCart({
      serviceSlug: "buy-panchang-2083",
      serviceCode: edition.code,
      titleGu: `વિક્રમ સંવત ૨૦૮૩ પંચાંગ — ${edition.titleGu} (x${quantity})`,
      titleEn: `Vikram Samvat 2083 Panchang — ${edition.titleEn} (x${quantity})`,
      subtitleGu: edition.descGu,
      subtitleEn: edition.descEn,
      priceInr: totalInr,
      deliveryMode: edition.deliveryMode,
      applicantName: recipientName.trim(),
      detailsSummary: needsPostal
        ? `Qty: ${quantity} • Ship to: ${city || "Address"}, ${country} (${pincode})`
        : `Qty: ${quantity} • Instant Digital PDF`,
      formData: {
        editionCode: edition.code,
        quantity: String(quantity),
        recipientName,
        address1,
        city,
        pincode,
        country,
      },
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Edition Selector & Shipping Form */}
      <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-6">
        {/* Editions */}
        <div className="rounded-2xl border-2 border-[#016BB7]/25 bg-white p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base sm:text-lg font-extrabold text-[#1F2937]">
              {isGu ? "૧. પંચાંગ આવૃત્તિ પસંદ કરો" : "1. Choose Your VS 2083 Edition"}
            </h2>
            <span className="text-xs font-bold text-[#016BB7] bg-[#F0F6FA] px-2.5 py-1 rounded-full">
              2026 – 2027
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {EDITIONS.map((ed) => {
              const active = ed.code === selectedCode;
              return (
                <button
                  key={ed.code}
                  type="button"
                  onClick={() => {
                    setSelectedCode(ed.code);
                    if (ed.deliveryMode === "print_intl") {
                      setCountry("United Kingdom");
                    } else {
                      setCountry("India");
                    }
                  }}
                  className={`relative rounded-xl border-2 p-4 text-left transition-all cursor-pointer ${
                    active
                      ? "border-[#016BB7] bg-[#F0F6FA]"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  {ed.badgeEn && (
                    <span className="absolute -top-2.5 right-3 rounded-full bg-amber-500 text-white px-2.5 py-0.5 text-[10px] font-black shadow-xs">
                      {isGu ? ed.badgeGu : ed.badgeEn}
                    </span>
                  )}
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-extrabold text-[#1F2937]">
                      {isGu ? ed.titleGu : ed.titleEn}
                    </p>
                    <span className="text-sm font-black text-[#016BB7] shrink-0">
                      Rs. {ed.priceInr}/-
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                    {isGu ? ed.descGu : ed.descEn}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Quantity */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
            <span className="text-xs font-bold text-slate-700">
              {isGu ? "નકલની સંખ્યા (પરિવાર / મંદિર માટે):" : "Quantity (Copies for Family / Temple):"}
            </span>
            <div className="inline-flex items-center gap-2">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="h-8 w-8 rounded-lg border border-slate-300 font-black text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                -
              </button>
              <span className="w-8 text-center text-sm font-black text-[#016BB7]">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                className="h-8 w-8 rounded-lg border border-slate-300 font-black text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Recipient & Delivery Details */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
          <h2 className="text-base sm:text-lg font-extrabold text-[#1F2937] border-b border-slate-100 pb-2">
            {isGu ? "૨. ડિલિવરી વિગતો" : "2. Recipient & Delivery Details"}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                {isGu ? "મેળવનારનું પૂરું નામ *" : "Recipient Full Name *"}
              </label>
              <input
                type="text"
                required
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder={isGu ? "દા.ત. રમેશભાઈ પટેલ" : "e.g. Rameshbhai Patel"}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
              />
            </div>

            {needsPostal && (
              <>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isGu ? "પોસ્ટલ સરનામું *" : "Postal Delivery Address *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={address1}
                    onChange={(e) => setAddress1(e.target.value)}
                    placeholder={isGu ? "ઘર/ફ્લેટ નં., સોસાયટી, વિસ્તાર" : "House/Flat No., Street, Area"}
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
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isGu ? "દેશ *" : "Country *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
                  />
                </div>
              </>
            )}
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#016BB7] hover:bg-[#015a99] text-white py-3.5 text-sm font-extrabold shadow-sm transition-colors cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>
              {isGu
                ? `કાર્ટમાં ઉમેરો — Rs. ${totalInr.toLocaleString("en-IN")}/-`
                : `Add VS 2083 Panchang to Cart — Rs. ${totalInr.toLocaleString("en-IN")}/-`}
            </span>
          </button>
        </div>
      </form>

      {/* Right: Visual Book Preview & Highlights */}
      <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
        <div className="rounded-2xl border-2 border-[#016BB7]/25 bg-white p-5 shadow-sm space-y-4">
          {/* Book Cover Mockup */}
          <div className="rounded-xl border-4 border-amber-300/80 bg-gradient-to-b from-[#0B3558] via-[#016BB7] to-[#015a99] p-5 text-center text-white space-y-2 shadow-md">
            <p className="text-[10px] font-bold uppercase tracking-widest text-amber-200">
              {isGu ? "સૌરાષ્ટ્ર ટ્રસ્ટ પ્રકાશન" : "SAURASHTRA TRUST"}
            </p>
            <div className="h-px bg-white/25" />
            <p className="font-gujarati text-2xl font-black leading-tight">જન્મભૂમિ પંચાંગ</p>
            <p className="text-xs font-extrabold text-amber-300">
              {isGu ? "વિક્રમ સંવત ૨૦૮૩ (૨૦૨૬–૨૦૨૭)" : "Vikram Samvat 2083 (2026–2027)"}
            </p>
            <p className="text-[11px] text-blue-100">
              {isGu
                ? "ખગોળસિદ્ધ સૂક્ષ્મ નિરયન ભારતીય પંચાંગ"
                : "Khagolsiddh Sukshma Nirayan Bharatiya Panchang"}
            </p>
          </div>

          <div className="rounded-xl bg-[#F0F6FA] p-3.5 flex items-baseline justify-between">
            <span className="text-xs font-bold text-slate-700">
              {isGu
                ? `કુલ રકમ (${quantity} નકલ)`
                : `Total (${quantity} ${quantity === 1 ? "copy" : "copies"})`}
            </span>
            <span className="text-2xl font-black text-[#016BB7]">
              Rs. {totalInr.toLocaleString("en-IN")}/-
            </span>
          </div>

          <ul className="space-y-2 text-xs text-slate-700">
            {[
              { icon: Sun, text: isGu ? "સંપૂર્ણ વર્ષના દૈનિક તિથિ, નક્ષત્ર, યોગ, કરણ અને ગ્રહમાન" : "Full-year daily Tithi, Nakshatra, Yoga, Karana & planetary timings" },
              { icon: BookOpen, text: isGu ? "લગ્ન, ઉપનયન, વાસ્તુ મુહૂર્તો અને ગ્રહણની સચોટ વિગતો" : "Marriage, Upnayan, Vastu Muhurats & Eclipse timings" },
              { icon: FileText, text: isGu ? "તમામ ૧૨ રાશીઓનું વાર્ષિક સંવત ૨૦૮૩ ફળકથન" : "Complete Vikram Samvat 2083 yearly Rashifal for 12 signs" },
              { icon: Truck, text: isGu ? "ભારત અને વિદેશમાં સુરક્ષિત પોસ્ટલ ડિસ્પેચ" : "Safe postal dispatch across India & global diaspora" },
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{item.text}</span>
              </li>
            ))}
          </ul>

          <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-600">
            <ShieldCheck className="h-4 w-4 text-[#016BB7] shrink-0" />
            <span>
              {isGu
                ? "સીધું જન્મભૂમિ ભવન (મુંબઈ) ખાતેથી પ્રમાણિત પ્રકાશન."
                : "Dispatched directly from Janmabhoomi Bhavan, Fort, Mumbai."}
            </span>
          </div>
        </div>
      </aside>
    </div>
  );
}
