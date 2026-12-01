"use client";

import React, { useState } from "react";
import {
  Lock,
  ShieldCheck,
  RefreshCw,
  Upload,
  CheckCircle2,
  FileText,
  IndianRupee,
  Package,
  Clock,
  LogOut,
  Search,
  Download,
} from "lucide-react";
import { Locale } from "@/lib/i18n/config";
import type { StoredOrder, OrderStatus } from "@/lib/server/orderStore";

interface AdminStats {
  totalOrders: number;
  paidOrders: number;
  totalRevenueInr: number;
  inProgress: number;
  readyCount: number;
}

export function AdminDashboardClient({ lang }: { lang: Locale }) {
  const isGu = lang === "gu";
  const [pin, setPin] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [orders, setOrders] = useState<StoredOrder[]>([]);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<StoredOrder | null>(null);

  // Fulfillment form state
  const [editStatus, setEditStatus] = useState<OrderStatus>("confirmed");
  const [editCourier, setEditCourier] = useState("");
  const [editTracking, setEditTracking] = useState("");
  const [editNotes, setEditNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const loadOrders = async (usePin: string) => {
    setLoading(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/admin/orders", {
        headers: { "x-admin-pin": usePin },
      });
      if (!res.ok) {
        setAuthError(isGu ? "ખોટો એડમિન પિન. (ડેમો પિન: 2083)" : "Invalid Admin PIN. (Demo PIN: 2083)");
        setActivePin(null);
        return;
      }
      const data = await res.json();
      setActivePin(usePin);
      setOrders(data.orders || []);
      setStats(data.stats || null);
      if (data.orders?.length > 0) {
        const current = selectedOrder
          ? data.orders.find((o: StoredOrder) => o.orderId === selectedOrder.orderId) || data.orders[0]
          : data.orders[0];
        selectOrderForEdit(current);
      }
    } catch {
      setAuthError("Network error while loading orders.");
    } finally {
      setLoading(false);
    }
  };

  const selectOrderForEdit = (order: StoredOrder) => {
    setSelectedOrder(order);
    setEditStatus(order.status);
    setEditCourier(order.courierName || "");
    setEditTracking(order.trackingNumber || "");
    setEditNotes(order.scholarNotes || "");
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loadOrders(pin.trim());
  };

  const handleSaveChanges = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder || !activePin) return;
    setSaving(true);
    setToast(null);
    try {
      const res = await fetch(`/api/admin/orders/${encodeURIComponent(selectedOrder.orderId)}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-admin-pin": activePin,
        },
        body: JSON.stringify({
          status: editStatus,
          courierName: editCourier,
          trackingNumber: editTracking,
          scholarNotes: editNotes,
        }),
      });
      if (res.ok) {
        setToast(
          isGu
            ? `ઓર્ડર ${selectedOrder.orderId} સફળતાપૂર્વક અપડેટ થયો!`
            : `Order ${selectedOrder.orderId} updated successfully!`
        );
        await loadOrders(activePin);
      }
    } finally {
      setSaving(false);
    }
  };

  const handlePdfUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedOrder || !activePin) return;
    setUploading(true);
    setToast(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch(
        `/api/admin/orders/${encodeURIComponent(selectedOrder.orderId)}/upload-pdf`,
        {
          method: "POST",
          headers: { "x-admin-pin": activePin },
          body: formData,
        }
      );
      if (res.ok) {
        setToast(
          isGu
            ? `PDF રિપોર્ટ અપલોડ થયો અને ઓર્ડર 'Ready' માર્ક થયો!`
            : `PDF uploaded and order marked Ready for download!`
        );
        await loadOrders(activePin);
      } else {
        const err = await res.json();
        setToast(err.error || "Upload failed.");
      }
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  // PIN Login Gate
  if (!activePin) {
    return (
      <div className="max-w-md mx-auto rounded-2xl border-2 border-[#016BB7]/25 bg-white p-6 sm:p-8 shadow-sm space-y-5">
        <div className="text-center space-y-2">
          <div className="mx-auto h-12 w-12 rounded-full bg-[#F0F6FA] text-[#016BB7] flex items-center justify-center">
            <Lock className="h-6 w-6" />
          </div>
          <h2 className="text-lg font-black text-[#1F2937]">
            {isGu ? "પંચાંગ વિભાગ — સ્ટાફ લોગિન" : "Panchang Office — Staff Access"}
          </h2>
          <p className="text-xs text-slate-600">
            {isGu
              ? "ઓર્ડર મેનેજ કરવા અને કુંડળી PDF અપલોડ કરવા માટે એડમિન પિન દાખલ કરો. (ડેમો પિન: 2083)"
              : "Enter your Panchang Office Admin PIN to manage orders & upload reports. (Demo PIN: 2083)"}
          </p>
        </div>

        {authError && (
          <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-xs font-bold text-red-700">
            {authError}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="password"
            required
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            placeholder="Enter Admin PIN (e.g. 2083)"
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-center font-mono text-base tracking-widest focus:border-[#016BB7] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#016BB7] hover:bg-[#015a99] text-white py-3 text-sm font-extrabold cursor-pointer"
          >
            {loading
              ? isGu
                ? "ચકાસી રહ્યું છે..."
                : "Verifying..."
              : isGu
              ? "ડેશબોર્ડ ખોલો"
              : "Open Fulfillment Dashboard"}
          </button>
        </form>
      </div>
    );
  }

  const filteredOrders = orders.filter((o) => {
    const matchesStatus = statusFilter === "all" || o.status === statusFilter;
    const q = searchTerm.trim().toLowerCase();
    const matchesQuery =
      !q ||
      o.orderId.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.email.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-800">
          <ShieldCheck className="h-4 w-4" />
          <span>{isGu ? "મુંબઈ પંચાંગ ઓફિસ — એડમિન સેશન સક્રિય" : "Mumbai Panchang Office — Authenticated"}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => loadOrders(activePin)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>{isGu ? "રિફ્રેશ" : "Refresh"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActivePin(null);
              setPin("");
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{isGu ? "લોગઆઉટ" : "Sign Out"}</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <Package className="h-4 w-4 text-[#016BB7]" />
              <span>{isGu ? "કુલ ઓર્ડર" : "Total Orders"}</span>
            </div>
            <p className="text-2xl font-black text-[#1F2937] mt-1">{stats.totalOrders}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <IndianRupee className="h-4 w-4 text-emerald-600" />
              <span>{isGu ? "કુલ આવક (GST સહિત)" : "Paid Revenue"}</span>
            </div>
            <p className="text-2xl font-black text-emerald-700 mt-1">
              Rs. {stats.totalRevenueInr.toLocaleString("en-IN")}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <Clock className="h-4 w-4 text-amber-600" />
              <span>{isGu ? "પ્રક્રિયામાં" : "In Progress"}</span>
            </div>
            <p className="text-2xl font-black text-amber-700 mt-1">{stats.inProgress}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <CheckCircle2 className="h-4 w-4 text-[#016BB7]" />
              <span>{isGu ? "તૈયાર / ડિસ્પેચ" : "Ready / Dispatched"}</span>
            </div>
            <p className="text-2xl font-black text-[#016BB7] mt-1">{stats.readyCount}</p>
          </div>
        </div>
      )}

      {toast && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-900">
          {toast}
        </div>
      )}

      {/* Main Split View: Orders Queue + Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Order List */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-3">
          <div className="relative">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={isGu ? "ઓર્ડર ID કે નામ શોધો..." : "Search Order ID or customer..."}
              className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2 text-xs focus:border-[#016BB7] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {["all", "confirmed", "calculating", "review", "ready"].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold capitalize cursor-pointer ${
                  statusFilter === st
                    ? "bg-[#016BB7] text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="divide-y divide-slate-100 max-h-[520px] overflow-y-auto">
            {filteredOrders.map((order) => {
              const isSelected = selectedOrder?.orderId === order.orderId;
              return (
                <button
                  key={order.orderId}
                  type="button"
                  onClick={() => selectOrderForEdit(order)}
                  className={`w-full text-left p-3 rounded-xl transition-colors cursor-pointer ${
                    isSelected ? "bg-[#F0F6FA] border border-[#016BB7]/40" : "hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-black text-[#016BB7]">
                      {order.orderId}
                    </span>
                    <span className="text-xs font-extrabold text-[#1F2937]">
                      Rs. {order.totalInr}/-
                    </span>
                  </div>
                  <p className="text-xs font-bold text-slate-800 mt-0.5 truncate">
                    {order.customerName}
                  </p>
                  <div className="flex items-center justify-between mt-1 text-[10px]">
                    <span className="text-slate-500 truncate">{order.items[0]?.titleEn}</span>
                    <span className="rounded-full bg-slate-200 px-2 py-0.5 font-bold uppercase text-slate-700 shrink-0">
                      {order.status}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Order Fulfillment Panel */}
        <div className="lg:col-span-7">
          {selectedOrder ? (
            <div className="rounded-2xl border-2 border-[#016BB7]/25 bg-white p-5 sm:p-6 shadow-sm space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <h3 className="text-lg font-black font-mono text-[#016BB7]">
                    {selectedOrder.orderId}
                  </h3>
                  <p className="text-xs text-slate-600">
                    {selectedOrder.customerName} • {selectedOrder.email} • {selectedOrder.phone}
                  </p>
                </div>
                <a
                  href={`/api/orders/${selectedOrder.orderId}/download`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#016BB7]/30 bg-[#F0F6FA] px-3 py-1.5 text-xs font-bold text-[#016BB7]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{isGu ? "વર્તમાન PDF" : "Current PDF"}</span>
                </a>
              </div>

              {/* Service Items */}
              <div className="space-y-2">
                {selectedOrder.items.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-[#FAF8F3] p-3 text-xs space-y-1"
                  >
                    <div className="flex items-center gap-2 font-extrabold text-[#1F2937]">
                      <FileText className="h-4 w-4 text-[#016BB7]" />
                      <span>{item.titleEn}</span>
                      <span className="text-[#016BB7]">({item.serviceCode})</span>
                    </div>
                    <p className="text-slate-700">
                      <strong>Applicant:</strong> {item.applicantName} — {item.detailsSummary}
                    </p>
                  </div>
                ))}
              </div>

              {/* Fulfillment Update Form */}
              <form onSubmit={handleSaveChanges} className="space-y-4 pt-2 border-t border-slate-200">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {isGu ? "ઓર્ડર સ્ટેટસ" : "Preparation Status"}
                    </label>
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value as OrderStatus)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    >
                      <option value="confirmed">1. Confirmed (Payment Received)</option>
                      <option value="calculating">2. Jyotish Calculation In Progress</option>
                      <option value="review">3. Senior Scholar Verification</option>
                      <option value="ready">4. Ready / PDF & Courier Dispatched</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {isGu ? "કુરિયર / પોસ્ટ નામ" : "Courier / Post Service"}
                    </label>
                    <input
                      type="text"
                      value={editCourier}
                      onChange={(e) => setEditCourier(e.target.value)}
                      placeholder="India Post Speed Post / DHL"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {isGu ? "ટ્રેકિંગ નંબર" : "Courier Tracking Number"}
                    </label>
                    <input
                      type="text"
                      value={editTracking}
                      onChange={(e) => setEditTracking(e.target.value)}
                      placeholder="e.g. EM482910384IN"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {isGu ? "જ્યોતિષ વિભાગ નોંધ (ગ્રાહકને દેખાશે)" : "Scholar Notes (Visible on Track Order)"}
                    </label>
                    <textarea
                      rows={2}
                      value={editNotes}
                      onChange={(e) => setEditNotes(e.target.value)}
                      placeholder="e.g. Nirayan Ganit verified; dispatched from Mumbai Fort office."
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label className="inline-flex items-center gap-2 rounded-xl border-2 border-dashed border-[#016BB7]/50 bg-[#F0F6FA] hover:bg-blue-100/70 px-4 py-2.5 text-xs font-extrabold text-[#016BB7] cursor-pointer">
                    <Upload className="h-4 w-4" />
                    <span>
                      {uploading
                        ? isGu
                          ? "અપલોડ થઈ રહ્યું છે..."
                          : "Uploading PDF..."
                        : isGu
                        ? "ફાઇનલ કુંડળી PDF અપલોડ કરો"
                        : "Upload Completed Report PDF"}
                    </span>
                    <input
                      type="file"
                      accept="application/pdf,.pdf"
                      onChange={handlePdfUpload}
                      className="hidden"
                    />
                  </label>

                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-xl bg-[#016BB7] hover:bg-[#015a99] text-white px-6 py-2.5 text-sm font-extrabold cursor-pointer"
                  >
                    {saving
                      ? isGu
                        ? "સેવ થઈ રહ્યું છે..."
                        : "Saving..."
                      : isGu
                      ? "સ્ટેટસ અપડેટ કરો"
                      : "Save Status Update"}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              Select an order to manage fulfillment.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
