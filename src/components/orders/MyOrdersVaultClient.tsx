"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Mail,
  KeyRound,
  FolderLock,
  Download,
  FileText,
  LogOut,
  CheckCircle2,
  Clock,
  Truck,
  ArrowRight,
} from "lucide-react";
import { Locale } from "@/lib/i18n/config";
import type { StoredOrder } from "@/lib/server/orderStore";

export function MyOrdersVaultClient({ lang }: { lang: Locale }) {
  const isGu = lang === "gu";

  const [checking, setChecking] = useState(true);
  const [customerEmail, setCustomerEmail] = useState<string | null>(null);
  const [orders, setOrders] = useState<StoredOrder[]>([]);

  // OTP Login state
  const [emailInput, setEmailInput] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState("");
  const [sandboxHint, setSandboxHint] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadVault = useCallback(async () => {
    try {
      const res = await fetch("/api/customer/orders");
      if (res.ok) {
        const data = await res.json();
        setCustomerEmail(data.email);
        setOrders(data.orders || []);
      } else {
        setCustomerEmail(null);
      }
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    loadVault();
  }, [loadVault]);

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    setSandboxHint(null);
    try {
      const res = await fetch("/api/customer/auth/request-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailInput.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Failed to send OTP.");
        return;
      }
      setOtpSent(true);
      if (data.sandboxOtpHint) {
        setSandboxHint(data.sandboxOtpHint);
        setOtpInput(data.sandboxOtpHint);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/customer/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailInput.trim(), otp: otpInput.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Invalid code.");
        return;
      }
      await loadVault();
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/customer/auth/logout", { method: "POST" });
    setCustomerEmail(null);
    setOrders([]);
    setOtpSent(false);
    setOtpInput("");
    setSandboxHint(null);
  };

  if (checking) {
    return <div className="py-12 text-center text-sm text-slate-500">Loading your vault...</div>;
  }

  if (!customerEmail) {
    return (
      <div className="max-w-md mx-auto rounded-2xl border-2 border-[#016BB7]/25 bg-white shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-[#0B3558] to-[#016BB7] text-white px-6 py-5 space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-200 uppercase tracking-wider">
            <FolderLock className="h-4 w-4" />
            <span>{isGu ? "ગ્રાહક PDF વૉલ્ટ" : "Customer PDF Vault"}</span>
          </div>
          <h2 className="text-lg font-extrabold font-gujarati">
            {isGu ? "તમારા તમામ ઓર્ડર અને કુંડળી PDF જુઓ" : "Access All Your Orders & PDF Reports"}
          </h2>
          <p className="text-xs text-blue-100">
            {isGu
              ? "તમારા ઈમેઈલ પર ૬ અંકનો OTP મેળવીને પાસવર્ડ વગર લોગિન કરો."
              : "Passwordless sign-in via a 6-digit verification code sent to your email."}
          </p>
        </div>

        <div className="p-6 space-y-4">
          {!otpSent && process.env.NODE_ENV !== "production" && (
            <div className="space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {isGu ? "ડેમો ગ્રાહક ઈમેઈલ (Local Dev):" : "Quick Demo Customer Emails (Local Dev):"}
              </p>
              <div className="flex flex-wrap gap-2">
                {["ramesh.patel@example.com", "meena.shah@example.com"].map((demoEmail) => (
                  <button
                    key={demoEmail}
                    type="button"
                    onClick={() => setEmailInput(demoEmail)}
                    className="rounded-full border border-[#016BB7]/25 bg-[#F0F6FA] hover:bg-blue-100 px-3 py-1 text-[11px] font-bold text-[#016BB7] cursor-pointer"
                  >
                    {demoEmail}
                  </button>
                ))}
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-xs font-bold text-red-700">
              {errorMsg}
            </div>
          )}

          {!otpSent ? (
            <form onSubmit={handleRequestOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isGu ? "ઓર્ડર વખતે આપેલું ઈમેઈલ સરનામું *" : "Email Address Used During Checkout *"}
                </label>
                <div className="relative">
                  <Mail className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full rounded-xl border border-slate-300 pl-9 pr-3 py-2.5 text-sm focus:border-[#016BB7] focus:outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-[#016BB7] hover:bg-[#015a99] text-white py-3 text-sm font-extrabold cursor-pointer"
              >
                {loading
                  ? isGu
                    ? "OTP મોકલી રહ્યું છે..."
                    : "Sending Code..."
                  : isGu
                  ? "ઈમેઈલ પર ૬ અંકનો OTP મેળવો"
                  : "Send 6-Digit Sign-In Code"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="rounded-xl bg-[#F0F6FA] border border-[#016BB7]/20 p-3 text-xs text-[#0B3558]">
                {isGu
                  ? `${emailInput} પર ૬ અંકનો કોડ મોકલવામાં આવ્યો છે.`
                  : `A 6-digit sign-in code was sent to ${emailInput}.`}
                {sandboxHint && (
                  <p className="mt-1.5 font-mono font-extrabold text-emerald-700">
                    {isGu ? `તમારો ૬ અંકનો કોડ: ${sandboxHint}` : `Your 6-digit code: ${sandboxHint}`}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isGu ? "૬ અંકનો OTP દાખલ કરો *" : "Enter 6-Digit Verification Code *"}
                </label>
                <div className="relative">
                  <KeyRound className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={otpInput}
                    onChange={(e) => setOtpInput(e.target.value)}
                    placeholder="123456"
                    className="w-full rounded-xl border border-slate-300 pl-9 pr-3 py-2.5 text-sm font-mono tracking-widest focus:border-[#016BB7] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setOtpSent(false);
                    setSandboxHint(null);
                  }}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  {isGu ? "બદલો" : "Change Email"}
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 text-sm font-extrabold cursor-pointer"
                >
                  {loading
                    ? isGu
                      ? "ચકાસી રહ્યું છે..."
                      : "Verifying..."
                    : isGu
                    ? "મારા ઓર્ડર ખોલો"
                    : "Verify & Open My Vault"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#016BB7]/25 bg-white p-5 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-[#F0F6FA] text-[#016BB7] flex items-center justify-center">
            <FolderLock className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500">
              {isGu ? "સુરક્ષિત ગ્રાહક ખાતું" : "Signed-in Customer Vault"}
            </p>
            <p className="text-sm font-extrabold text-[#1F2937]">{customerEmail}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 px-3.5 py-2 text-xs font-bold cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>{isGu ? "સાઇન આઉટ" : "Sign Out"}</span>
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center space-y-3">
          <p className="text-sm font-bold text-slate-700">
            {isGu
              ? "આ ઈમેઈલ સરનામા પર હજુ સુધી કોઈ ઓર્ડર નોંધાયેલ નથી."
              : "No orders found for this email address yet."}
          </p>
          <Link
            href={`/${lang}/kundli`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#016BB7] text-white px-5 py-2.5 text-xs font-bold"
          >
            <span>{isGu ? "નવી કુંડળી અથવા સેવા ઓર્ડર કરો" : "Order a Kundli or Panchang Service"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.orderId}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-base font-black text-[#016BB7]">
                      {order.orderId}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                        order.status === "ready"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {order.status === "ready" ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : (
                        <Clock className="h-3 w-3" />
                      )}
                      <span>
                        {order.status === "ready"
                          ? isGu
                            ? "તૈયાર"
                            : "Ready"
                          : order.status === "review"
                          ? isGu
                            ? "ચકાસણી"
                            : "In Review"
                          : order.status === "calculating"
                          ? isGu
                            ? "ગણતરી ચાલુ"
                            : "Calculating"
                          : isGu
                          ? "પુષ્ટિ થયેલ"
                          : "Confirmed"}
                      </span>
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {order.invoiceNo
                      ? `${isGu ? "GST બિલ" : "GST Invoice"}: ${order.invoiceNo} • `
                      : ""}
                    Rs. {order.totalInr.toLocaleString("en-IN")}/-
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Link
                    href={`/${lang}/track-order?id=${order.orderId}`}
                    className="rounded-lg border border-[#016BB7]/30 bg-[#F0F6FA] px-3 py-1.5 text-xs font-bold text-[#016BB7]"
                  >
                    {isGu ? "વિગત જુઓ" : "View Timeline"}
                  </Link>
                  <a
                    href={`/api/orders/${order.orderId}/download`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-1.5 text-xs font-bold"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>
                      {order.status === "ready"
                        ? isGu
                          ? "રિપોર્ટ PDF ડાઉનલોડ"
                          : "Download Report PDF"
                        : isGu
                        ? "GST રસીદ PDF"
                        : "Download Receipt PDF"}
                    </span>
                  </a>
                </div>
              </div>

              <div className="space-y-2">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl bg-[#FAF8F3] border border-slate-200/80 p-3 flex items-start gap-2.5 text-xs"
                  >
                    <FileText className="h-4 w-4 text-[#016BB7] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-extrabold text-[#1F2937]">
                        {isGu ? item.titleGu : item.titleEn}
                      </p>
                      <p className="text-slate-600 mt-0.5">
                        {item.applicantName} — {item.detailsSummary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {order.trackingNumber && (
                <div className="flex items-center gap-2 text-xs text-[#0B3558] font-semibold">
                  <Truck className="h-4 w-4 text-[#016BB7]" />
                  <span>
                    {order.courierName || "India Post"}: <code className="font-mono font-bold">{order.trackingNumber}</code>
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
