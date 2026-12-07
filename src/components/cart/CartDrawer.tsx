"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  X,
  Trash2,
  ShoppingBag,
  ShieldCheck,
  CheckCircle2,
  CreditCard,
  Smartphone,
  Globe2,
  ArrowRight,
  Loader2,
  Download,
  AlertCircle,
} from "lucide-react";
import { Locale } from "@/lib/i18n/config";
import { useCartOrders } from "@/lib/context/CartOrdersContext";
import type { StoredOrder } from "@/lib/server/orderStore";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window !== "undefined" && window.Razorpay) {
      return resolve(true);
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function CartDrawer({ lang }: { lang: Locale }) {
  const isGu = lang === "gu";
  const { cart, cartOpen, setCartOpen, removeFromCart, clearCart } = useCartOrders();

  const [step, setStep] = useState<"cart" | "checkout" | "success">("cart");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Razorpay UPI");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<StoredOrder | null>(null);

  if (!cartOpen) return null;

  const totalInr = cart.reduce((sum, item) => sum + item.priceInr, 0);
  const subtotalInr = Math.round(totalInr / 1.18);
  const gstInr = totalInr - subtotalInr;

  const handleClose = () => {
    setCartOpen(false);
    setErrorMsg(null);
    if (step === "success") {
      setStep("cart");
      setConfirmedOrder(null);
    }
  };

  const verifyWithServer = async (payload: {
    orderId: string;
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
    paymentMethod: string;
  }) => {
    const verifyRes = await fetch("/api/payments/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const verifyData = await verifyRes.json();
    if (!verifyRes.ok || !verifyData.verified) {
      throw new Error(verifyData.error || "Payment verification failed.");
    }
    setConfirmedOrder(verifyData.order);
    clearCart();
    setStep("success");
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || cart.length === 0) return;

    setSubmitting(true);
    setErrorMsg(null);

    try {
      // 1. Create authoritative order on server
      const createRes = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          paymentMethod,
          items: cart,
        }),
      });

      const createData = await createRes.json();
      if (!createRes.ok) {
        throw new Error(createData.error || "Unable to create order.");
      }

      const { order, razorpay } = createData;

      // 2. If live Razorpay keys are configured, launch Razorpay Checkout popup
      if (razorpay.mode === "live") {
        const loaded = await loadRazorpayScript();
        if (!loaded || !window.Razorpay) {
          throw new Error("Could not load Razorpay Checkout script.");
        }

        const rzp = new window.Razorpay({
          key: razorpay.keyId,
          amount: razorpay.amountPaise,
          currency: razorpay.currency,
          name: "Janmabhoomi Panchang",
          description: `Order ${order.orderId} (Saurashtra Trust)`,
          order_id: razorpay.orderId,
          prefill: {
            name: name.trim(),
            email: email.trim(),
            contact: phone.trim(),
          },
          theme: { color: "#016BB7" },
          handler: async (response: {
            razorpay_order_id: string;
            razorpay_payment_id: string;
            razorpay_signature: string;
          }) => {
            try {
              await verifyWithServer({
                orderId: order.orderId,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                paymentMethod,
              });
            } catch (err) {
              setErrorMsg(err instanceof Error ? err.message : "Verification failed.");
            } finally {
              setSubmitting(false);
            }
          },
          modal: {
            ondismiss: () => setSubmitting(false),
          },
        });

        rzp.open();
        return;
      }

      // 3. Sandbox mode: verify signed HMAC-SHA256 payload directly against /api/payments/verify
      await verifyWithServer({
        orderId: order.orderId,
        razorpay_order_id: razorpay.orderId,
        razorpay_payment_id: razorpay.sandboxPaymentId,
        razorpay_signature: razorpay.sandboxSignature,
        paymentMethod: `${paymentMethod} (Razorpay Sandbox)`,
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Checkout failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60">
      <div className="flex-1" onClick={handleClose} aria-hidden="true" />
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-[#016BB7] text-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            <h2 className="text-base font-extrabold">
              {step === "success"
                ? isGu
                  ? "ચુકવણી સફળ — ઓર્ડર કન્ફર્મ!"
                  : "Payment Verified — Order Confirmed!"
                : step === "checkout"
                ? isGu
                  ? "Razorpay સુરક્ષિત ચેકઆઉટ"
                  : "Razorpay Secure Checkout"
                : isGu
                ? `તમારું સેવા કાર્ટ (${cart.length})`
                : `Your Services Cart (${cart.length})`}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-1 rounded-md hover:bg-white/20 transition-colors cursor-pointer"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {step === "success" && confirmedOrder ? (
            <div className="text-center py-4 space-y-4">
              <div className="mx-auto h-14 w-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-[#1F2937]">
                  {isGu ? "આભાર! તમારો ઓર્ડર નોંધાઈ ગયો છે." : "Thank you! Your order is confirmed."}
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  {isGu
                    ? "તમારી ચુકવણી સર્વર પર પ્રમાણિત થઈ ગઈ છે અને ઓર્ડર સૌરાષ્ટ્ર ટ્રસ્ટ પંચાંગ વિભાગને મોકલાઈ ગયો છે."
                    : "Your payment signature was verified on the server and sent to the Saurashtra Trust Panchang office."}
                </p>
              </div>

              <div className="rounded-xl border border-[#016BB7]/25 bg-[#F0F6FA] p-4 text-left space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-600">{isGu ? "ઓર્ડર નંબર:" : "Order ID:"}</span>
                  <span className="font-mono font-extrabold text-[#016BB7]">
                    {confirmedOrder.orderId}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">{isGu ? "GST ઇન્વોઇસ:" : "GST Invoice:"}</span>
                  <span className="font-mono font-bold text-[#1F2937]">
                    {confirmedOrder.invoiceNo}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">{isGu ? "કુલ રકમ (૧૮% GST સહિત):" : "Total Paid (Incl. 18% GST):"}</span>
                  <span className="font-bold text-[#1F2937]">
                    Rs. {confirmedOrder.totalInr.toLocaleString("en-IN")}/-
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">{isGu ? "પેમેન્ટ ID:" : "Payment Ref:"}</span>
                  <span className="font-mono text-[11px] font-semibold text-emerald-700">
                    {confirmedOrder.razorpayPaymentId}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Link
                  href={`/${lang}/track-order?id=${confirmedOrder.orderId}`}
                  onClick={handleClose}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#016BB7] hover:bg-[#015a99] text-white py-3 text-sm font-bold shadow-sm"
                >
                  <span>{isGu ? "ઓર્ડર સ્ટેટસ ટ્રેક કરો" : "Track Order Status"}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`/api/orders/${confirmedOrder.orderId}/download`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#016BB7]/30 bg-white hover:bg-[#F0F6FA] text-[#016BB7] py-2.5 text-xs font-bold"
                >
                  <Download className="h-4 w-4" />
                  <span>{isGu ? "GST રસીદ / PDF ડાઉનલોડ કરો" : "Download GST Receipt PDF"}</span>
                </a>
              </div>
            </div>
          ) : step === "checkout" ? (
            <form id="razorpay-checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              {errorMsg && (
                <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-xs text-red-800 flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="rounded-lg bg-[#F0F6FA] border border-[#016BB7]/20 p-3 text-xs text-[#0B3558]">
                {isGu
                  ? "Razorpay HMAC-SHA256 ચકાસણી સાથે સુરક્ષિત ચેકઆઉટ. લાઇવ Razorpay કી ન હોય ત્યારે સેન્ડબોક્સ મોડમાં સુરક્ષિત રીતે કાર્ય કરે છે."
                  : "Secured by Razorpay HMAC-SHA256 verification. Uses Live Razorpay Checkout when keys are set, or signed Sandbox Mode locally."}
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isGu ? "તમારું પૂરું નામ *" : "Full Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isGu ? "દા.ત. રમેશભાઈ પટેલ" : "e.g. Rameshbhai Patel"}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isGu ? "ઈમેઈલ સરનામું (PDF ડિલિવરી માટે) *" : "Email Address (for PDF delivery) *"}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isGu ? "મોબાઇલ નંબર *" : "Mobile Number *"}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98200 00000"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-slate-700 mb-2">
                  {isGu ? "Razorpay ચુકવણીનો વિકલ્પ" : "Razorpay Payment Method"}
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    { id: "Razorpay UPI", label: isGu ? "UPI (GPay / PhonePe / Paytm)" : "UPI (GPay / PhonePe / Paytm)", icon: Smartphone },
                    { id: "Razorpay Card", label: isGu ? "ડેબિટ / ક્રેડિટ કાર્ડ (ભારત)" : "Debit / Credit Card (India)", icon: CreditCard },
                    { id: "Razorpay International Card", label: isGu ? "આંતરરાષ્ટ્રીય કાર્ડ (NRI / વિદેશ)" : "International Card (NRI / Global)", icon: Globe2 },
                  ].map((pm) => {
                    const Icon = pm.icon;
                    const active = paymentMethod === pm.id;
                    return (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setPaymentMethod(pm.id)}
                        className={`flex items-center gap-2.5 rounded-lg border p-3 text-left text-xs font-bold transition-all cursor-pointer ${
                          active
                            ? "border-[#016BB7] bg-[#F0F6FA] text-[#016BB7]"
                            : "border-slate-200 hover:border-slate-300 text-slate-700"
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{pm.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </form>
          ) : cart.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="mx-auto h-14 w-14 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <p className="text-sm font-bold text-slate-700">
                {isGu ? "તમારું કાર્ટ હાલમાં ખાલી છે." : "Your services cart is currently empty."}
              </p>
              <Link
                href={`/${lang}/kundli`}
                onClick={handleClose}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#016BB7] text-white px-4 py-2 text-xs font-bold"
              >
                <span>{isGu ? "કુંડળી સેવા જુઓ" : "Explore Kundli Services"}</span>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-[#1F2937]">
                        {isGu ? item.titleGu : item.titleEn}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {isGu ? item.subtitleGu : item.subtitleEn}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="p-1 text-slate-400 hover:text-red-600 cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-600">
                    <span className="font-semibold">{item.applicantName}</span> — {item.detailsSummary}
                  </p>
                  <div className="pt-1 flex items-center justify-between text-xs">
                    <span className="rounded bg-blue-50 text-[#016BB7] px-2 py-0.5 font-semibold">
                      {item.deliveryMode === "print_intl"
                        ? isGu
                          ? "PDF + વિદેશી પોસ્ટ"
                          : "PDF + International Post"
                        : item.deliveryMode === "print_india"
                        ? isGu
                          ? "PDF + પ્રિન્ટ બુકલેટ"
                          : "PDF + Print Booklet"
                        : isGu
                        ? "ડિજિટલ PDF ડિલિવરી"
                        : "Digital PDF Delivery"}
                    </span>
                    <span className="text-sm font-extrabold text-[#016BB7]">
                      Rs. {item.priceInr.toLocaleString("en-IN")}/-
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer CTA */}
        {cart.length > 0 && step !== "success" && (
          <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
            <div className="space-y-1 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>{isGu ? "સેવા મૂલ્ય" : "Taxable Value"}</span>
                <span>Rs. {subtotalInr.toLocaleString("en-IN")}/-</span>
              </div>
              <div className="flex justify-between">
                <span>{isGu ? "GST (૧૮%)" : "GST (18%)"}</span>
                <span>Rs. {gstInr.toLocaleString("en-IN")}/-</span>
              </div>
              <div className="flex items-center justify-between text-sm pt-1 border-t border-slate-200">
                <span className="font-bold text-slate-800">
                  {isGu ? "કુલ રકમ" : "Grand Total"}
                </span>
                <span className="text-lg font-extrabold text-[#016BB7]">
                  Rs. {totalInr.toLocaleString("en-IN")}/-
                </span>
              </div>
            </div>

            {step === "cart" ? (
              <button
                type="button"
                onClick={() => setStep("checkout")}
                className="w-full rounded-xl bg-[#016BB7] hover:bg-[#015a99] text-white py-3 text-sm font-bold shadow-sm transition-colors cursor-pointer"
              >
                {isGu ? "Razorpay ચેકઆઉટ માટે આગળ વધો →" : "Proceed to Razorpay Checkout →"}
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => setStep("cart")}
                  className="px-4 py-3 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-700 cursor-pointer"
                >
                  {isGu ? "પાછા" : "Back"}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  form="razorpay-checkout-form"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white py-3 text-sm font-bold shadow-sm transition-colors cursor-pointer"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>
                    {isGu
                      ? `Rs. ${totalInr.toLocaleString("en-IN")}/- ચૂકવો (Razorpay)`
                      : `Pay Rs. ${totalInr.toLocaleString("en-IN")}/- via Razorpay`}
                  </span>
                </button>
              </div>
            )}

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              <span>
                {isGu
                  ? "Razorpay સુરક્ષિત • સૌરાષ્ટ્ર ટ્રસ્ટ દ્વારા પ્રમાણિત"
                  : "Secured by Razorpay • Saurashtra Trust Official"}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
