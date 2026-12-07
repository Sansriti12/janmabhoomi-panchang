"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import {
  PackageSearch,
  CheckCircle2,
  Clock,
  FileText,
  Download,
  Search,
  Truck,
  Loader2,
  Receipt,
  ShieldCheck,
} from "lucide-react";
import { Locale } from "@/lib/i18n/config";
import type { StoredOrder, OrderStatus } from "@/lib/server/orderStore";

const STATUS_STEPS: Array<{ key: OrderStatus; gu: string; en: string }> = [
  { key: "confirmed", gu: "ઓર્ડર કન્ફર્મ", en: "Order Confirmed" },
  { key: "calculating", gu: "નિરયન ગણતરી ચાલુ", en: "Jyotish Calculation" },
  { key: "review", gu: "વિદ્વાન ચકાસણી", en: "Scholar Verification" },
  { key: "ready", gu: "PDF તૈયાર / ડિસ્પેચ", en: "PDF Ready / Dispatched" },
];

export function TrackOrderClient({ lang }: { lang: Locale }) {
  const isGu = lang === "gu";
  const searchParams = useSearchParams();

  const [query, setQuery] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<StoredOrder | null>(null);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const fetchOrder = useCallback(async (orderId: string) => {
    const clean = orderId.trim();
    if (!clean) return;
    setLoading(true);
    setNotFound(false);
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(clean)}`);
      if (!res.ok) {
        setSelectedOrder(null);
        setNotFound(true);
        return;
      }
      const data = await res.json();
      setSelectedOrder(data.order);
    } catch {
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  }, []);

  // Only auto-fetch if an explicit ?id= query param was passed (prevents unsolicited PII exposure)
  useEffect(() => {
    const idParam = searchParams.get("id");
    if (idParam) {
      setQuery(idParam);
      fetchOrder(idParam);
    }
  }, [searchParams, fetchOrder]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchOrder(query);
  };

  const activeStepIdx = selectedOrder
    ? STATUS_STEPS.findIndex((s) => s.key === selectedOrder.status)
    : -1;

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSearch}
        className="rounded-2xl border border-[#016BB7]/25 bg-white p-5 shadow-xs space-y-3"
      >
        <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600">
          {isGu ? "તમારો ઓર્ડર નંબર દાખલ કરો" : "Enter Your Order ID"}
        </label>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              required
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="JBP-2083-1042"
              className="w-full rounded-xl border border-slate-300 pl-9 pr-3 py-2.5 text-sm font-mono uppercase focus:border-[#016BB7] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#016BB7] hover:bg-[#015a99] text-white px-6 py-2.5 text-sm font-bold cursor-pointer"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>{isGu ? "સ્ટેટસ તપાસો" : "Track Status"}</span>
          </button>
        </div>

        <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
          <span>
            {isGu
              ? "ગ્રાહકની ગોપનીયતા માટે સંપર્ક વિગતો સુરક્ષિત રાખવામાં આવે છે. સંપૂર્ણ ઇતિહાસ માટે 'મારા ઓર્ડર' વૉલ્ટનો ઉપયોગ કરો."
              : "Customer contact details are masked for privacy. Use 'My Orders' vault with Email OTP for full order history."}
          </span>
        </p>
      </form>

      {notFound && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 font-semibold">
          {isGu
            ? "આ ઓર્ડર નંબર મળ્યો નથી. કૃપા કરીને તમારો સાચો ઓર્ડર નંબર (દા.ત. JBP-2083-1042) તપાસો."
            : "Order ID not found. Please check your Order ID (e.g. JBP-2083-1042) and try again."}
        </div>
      )}

      {selectedOrder && (
        <div className="rounded-2xl border-2 border-[#016BB7]/25 bg-white p-5 sm:p-6 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <PackageSearch className="h-5 w-5 text-[#016BB7]" />
                <h2 className="text-lg font-black font-mono text-[#016BB7]">
                  {selectedOrder.orderId}
                </h2>
                {selectedOrder.invoiceNo && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-mono font-bold text-slate-700">
                    <Receipt className="h-3 w-3" />
                    <span>{selectedOrder.invoiceNo}</span>
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600 mt-1">
                {selectedOrder.customerName} • {selectedOrder.email} • {selectedOrder.phone}
              </p>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-lg font-black text-[#1F2937]">
                Rs. {selectedOrder.totalInr.toLocaleString("en-IN")}/-
              </p>
              <p className="text-[11px] text-slate-500">
                {isGu
                  ? `મૂળ રકમ: Rs. ${selectedOrder.subtotalInr} + ૧૮% GST: Rs. ${selectedOrder.gstInr}`
                  : `Subtotal: Rs. ${selectedOrder.subtotalInr} + 18% GST: Rs. ${selectedOrder.gstInr}`}
              </p>
              <p className="text-xs text-emerald-700 font-bold mt-0.5">
                {selectedOrder.status === "ready"
                  ? isGu
                    ? "PDF તૈયાર છે અને પોસ્ટલ ડિસ્પેચ થઈ ગયું છે"
                    : selectedOrder.estimatedDelivery
                  : isGu
                  ? "૩–૫ કામકાજના દિવસમાં PDF અને પોસ્ટલ ડિલિવરી"
                  : selectedOrder.estimatedDelivery}
              </p>
            </div>
          </div>

          {/* 4-Step Progress Timeline */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {STATUS_STEPS.map((st, idx) => {
              const completed = idx <= activeStepIdx;
              return (
                <div
                  key={st.key}
                  className={`rounded-xl border p-3.5 text-center space-y-1.5 ${
                    completed
                      ? "border-emerald-300 bg-emerald-50/70 text-emerald-900"
                      : "border-slate-200 bg-slate-50 text-slate-400"
                  }`}
                >
                  <div className="flex justify-center">
                    {completed ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    ) : (
                      <Clock className="h-5 w-5 text-slate-400" />
                    )}
                  </div>
                  <p className="text-xs font-extrabold">{isGu ? st.gu : st.en}</p>
                </div>
              );
            })}
          </div>

          {(selectedOrder.trackingNumber || selectedOrder.scholarNotes) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {selectedOrder.trackingNumber && (
                <div className="rounded-xl border border-blue-200 bg-[#F0F6FA] p-3.5 flex items-start gap-2.5">
                  <Truck className="h-4 w-4 text-[#016BB7] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-extrabold text-[#0B3558]">
                      {isGu ? "પોસ્ટલ / કુરિયર ટ્રેકિંગ" : "Postal / Courier Dispatch"}
                    </p>
                    <p className="text-slate-700 mt-0.5">
                      {selectedOrder.courierName || "India Post"} —{" "}
                      <span className="font-mono font-bold text-[#016BB7]">
                        {selectedOrder.trackingNumber}
                      </span>
                    </p>
                  </div>
                </div>
              )}
              {selectedOrder.scholarNotes && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5">
                  <p className="font-extrabold text-amber-900">
                    {isGu ? "જ્યોતિષ વિભાગ નોંધ" : "Panchang Office Update"}
                  </p>
                  <p className="text-amber-900/80 mt-0.5">{selectedOrder.scholarNotes}</p>
                </div>
              )}
            </div>
          )}

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                {isGu ? "ઓર્ડર કરેલી સેવાઓ" : "Ordered Services"}
              </h3>
              <a
                href={`/api/orders/${selectedOrder.orderId}/download`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 text-xs font-bold shadow-xs"
              >
                <Download className="h-3.5 w-3.5" />
                <span>
                  {selectedOrder.status === "ready"
                    ? isGu
                      ? "પ્રમાણિત રિપોર્ટ PDF ડાઉનલોડ"
                      : "Download Verified Report PDF"
                    : isGu
                    ? "GST રસીદ PDF ડાઉનલોડ"
                    : "Download GST Receipt PDF"}
                </span>
              </a>
            </div>

            {selectedOrder.items.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 bg-[#FAF8F3] p-4 flex items-start gap-3"
              >
                <FileText className="h-5 w-5 text-[#016BB7] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-extrabold text-[#1F2937]">
                    {isGu ? item.titleGu : item.titleEn}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {item.applicantName} — {item.detailsSummary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
