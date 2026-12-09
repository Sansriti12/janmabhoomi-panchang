"use client";

import React, { useState, useEffect, useCallback } from "react";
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
  LayoutDashboard,
  ScrollText,
  BookOpen,
  Receipt,
  Printer,
  Database,
  Globe2,
  FileSpreadsheet,
  AlertCircle,
  CalendarDays,
  Star,
  Mail,
  Menu,
  X,
  SlidersHorizontal,
  FolderKanban,
} from "lucide-react";
import { Locale } from "@/lib/i18n/config";
import type { StoredOrder, OrderStatus } from "@/lib/server/orderStore";
import type { StaffSession } from "@/lib/server/adminAuth";
import { CalendarCmsPanel, RashifalCmsPanel, EmailLogsPanel } from "@/components/admin/AdminCmsPanels";
import { ServicesMasterPanel, CategoriesPanel } from "@/components/admin/AdminCatalogPanels";

interface AdminStats {
  totalOrders: number;
  paidOrders: number;
  totalRevenueInr: number;
  totalGstInr: number;
  inProgress: number;
  readyCount: number;
  bookOrdersCount: number;
  nriOrdersCount: number;
  storageMode: "postgresql" | "local_fallback";
}

type AdminTab =
  | "overview"
  | "jyotish"
  | "books"
  | "services_master"
  | "categories"
  | "billing"
  | "calendar_cms"
  | "rashifal_cms"
  | "emails";

function downloadCsv(filename: string, rows: string[][]) {
  const csv = rows
    .map((r) => r.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function AdminDashboardClient({ lang }: { lang: Locale }) {
  const isGu = lang === "gu";

  // Auth state
  const [staff, setStaff] = useState<StaffSession | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [email, setEmail] = useState("admin@janmabhoomi.in");
  const [pin, setPin] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  // Dashboard data
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [orders, setOrders] = useState<StoredOrder[]>([]);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loadingOrders, setLoadingOrders] = useState(false);

  // Filters & inspector
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<StoredOrder | null>(null);

  // Fulfillment form
  const [editStatus, setEditStatus] = useState<OrderStatus>("confirmed");
  const [editCourier, setEditCourier] = useState("");
  const [editTracking, setEditTracking] = useState("");
  const [editNotes, setEditNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [toast, setToast] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const selectOrderForEdit = useCallback((order: StoredOrder) => {
    setSelectedOrder(order);
    setEditStatus(order.status);
    setEditCourier(order.courierName || "");
    setEditTracking(order.trackingNumber || "");
    setEditNotes(order.scholarNotes || "");
  }, []);

  const fetchOrders = useCallback(
    async (keepSelectedId?: string) => {
      setLoadingOrders(true);
      try {
        const res = await fetch("/api/admin/orders");
        if (res.status === 401) {
          setStaff(null);
          return;
        }
        const data = await res.json();
        setOrders(data.orders || []);
        setStats(data.stats || null);
        if (data.staff) setStaff(data.staff);
        if (data.orders?.length > 0) {
          const target =
            (keepSelectedId &&
              data.orders.find((o: StoredOrder) => o.orderId === keepSelectedId)) ||
            data.orders[0];
          selectOrderForEdit(target);
        }
      } finally {
        setLoadingOrders(false);
      }
    },
    [selectOrderForEdit]
  );

  // Keep selectedOrder synchronized with the active tab's queue (prevents stale order in Books tab)
  useEffect(() => {
    if (activeTab !== "jyotish" && activeTab !== "books") return;
    const base =
      activeTab === "books"
        ? orders.filter((o) => o.items.some((i) => i.serviceCode.startsWith("panchang/vs2083-")))
        : orders;
    const q = searchTerm.trim().toLowerCase();
    const visible = base.filter((o) => {
      const matchesStatus = statusFilter === "all" || o.status === statusFilter;
      return (
        matchesStatus &&
        (!q ||
          o.orderId.toLowerCase().includes(q) ||
          o.customerName.toLowerCase().includes(q) ||
          o.email.toLowerCase().includes(q))
      );
    });
    if (visible.length === 0) {
      setSelectedOrder(null);
    } else if (!selectedOrder || !visible.some((o) => o.orderId === selectedOrder.orderId)) {
      selectOrderForEdit(visible[0]);
    }
  }, [activeTab, orders, statusFilter, searchTerm, selectedOrder, selectOrderForEdit]);

  // Check existing HttpOnly session on mount
  useEffect(() => {
    fetch("/api/admin/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.authenticated && data.staff) {
          setStaff(data.staff);
          fetchOrders();
        }
      })
      .finally(() => setCheckingSession(false));
  }, [fetchOrders]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, pin }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Invalid credentials.");
        return;
      }
      setStaff(data.staff);
      await fetchOrders();
    } catch {
      setAuthError("Network error while signing in.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    setStaff(null);
    setPin("");
  };

  const handleSaveChanges = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder) return;
    setSaving(true);
    setToast(null);
    try {
      const res = await fetch(
        `/api/admin/orders/${encodeURIComponent(selectedOrder.orderId)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            status: editStatus,
            courierName: editCourier,
            trackingNumber: editTracking,
            scholarNotes: editNotes,
          }),
        }
      );
      if (res.ok) {
        setToast({
          type: "ok",
          text: isGu
            ? `ઓર્ડર ${selectedOrder.orderId} સફળતાપૂર્વક અપડેટ થયો!`
            : `Order ${selectedOrder.orderId} saved successfully!`,
        });
        await fetchOrders(selectedOrder.orderId);
      } else {
        const err = await res.json();
        setToast({ type: "err", text: err.error || "Update failed." });
      }
    } finally {
      setSaving(false);
    }
  };

  const uploadPdfFile = async (file: File) => {
    if (!selectedOrder) return;
    if (!file.name.toLowerCase().endsWith(".pdf") && file.type !== "application/pdf") {
      setToast({ type: "err", text: "Only PDF files are accepted." });
      return;
    }
    if (file.size > 25 * 1024 * 1024) {
      setToast({ type: "err", text: "PDF file must be under 25 MB." });
      return;
    }
    setUploading(true);
    setToast(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch(
        `/api/admin/orders/${encodeURIComponent(selectedOrder.orderId)}/upload-pdf`,
        { method: "POST", body: formData }
      );
      if (res.ok) {
        setToast({
          type: "ok",
          text: `PDF (${file.name}) stored in database & order marked Ready!`,
        });
        await fetchOrders(selectedOrder.orderId);
      } else {
        const err = await res.json();
        setToast({ type: "err", text: err.error || "PDF upload failed." });
      }
    } finally {
      setUploading(false);
    }
  };

  const handlePrintPanditWorksheet = (order: StoredOrder) => {
    const win = window.open("", "_blank", "width=760,height=900");
    if (!win) return;
    const itemRows = order.items
      .map(
        (it, i) => `
      <div style="border:1px solid #cbd5e1;border-radius:8px;padding:12px;margin-bottom:10px;">
        <div style="font-weight:700;font-size:14px;color:#016BB7;">${i + 1}. ${it.titleEn} (${it.serviceCode})</div>
        <div style="margin-top:4px;font-size:13px;"><strong>Applicant:</strong> ${it.applicantName}</div>
        <div style="margin-top:4px;font-size:13px;"><strong>Birth / Service Details:</strong> ${it.detailsSummary}</div>
        <div style="margin-top:4px;font-size:12px;color:#475569;"><strong>Delivery Mode:</strong> ${it.deliveryMode}</div>
      </div>`
      )
      .join("");

    win.document.write(`
      <html><head><title>Jyotish Worksheet - ${order.orderId}</title></head>
      <body style="font-family:Arial,sans-serif;padding:28px;color:#1e293b;">
        <div style="border-bottom:2px solid #016BB7;padding-bottom:10px;margin-bottom:18px;display:flex;justify-content:space-between;">
          <div>
            <h2 style="margin:0;color:#016BB7;">JANMABHOOMI PANCHANG — JYOTISH WORKSHEET</h2>
            <p style="margin:4px 0 0;font-size:12px;color:#64748b;">Saurashtra Trust, Janmabhoomi Bhavan, Fort, Mumbai</p>
          </div>
          <div style="text-align:right;font-family:monospace;">
            <div style="font-size:16px;font-weight:700;">${order.orderId}</div>
            <div style="font-size:11px;color:#64748b;">Invoice: ${order.invoiceNo || "PENDING"}</div>
          </div>
        </div>
        <p style="font-size:13px;"><strong>Customer:</strong> ${order.customerName} | <strong>Phone:</strong> ${order.phone} | <strong>Email:</strong> ${order.email}</p>
        <h3 style="font-size:14px;margin-top:18px;">Requested Calculations</h3>
        ${itemRows}
        <div style="margin-top:24px;border:1px dashed #94a3b8;padding:14px;min-height:110px;">
          <strong style="font-size:12px;color:#475569;">Pandit Verification & Lagna/Nakshatra Notes:</strong>
          <p style="font-size:12px;margin-top:8px;">${order.scholarNotes || ""}</p>
        </div>
        <script>window.print();</script>
      </body></html>
    `);
    win.document.close();
  };

  const handleExportBookLabelsCsv = () => {
    const bookOrders = orders.filter((o) =>
      o.items.some((i) => i.serviceCode.startsWith("panchang/vs2083-"))
    );
    const rows: string[][] = [
      ["Order ID", "Invoice No", "Customer", "Phone", "Email", "Edition", "Summary", "Status", "Courier", "Tracking"],
      ...bookOrders.map((o) => [
        o.orderId,
        o.invoiceNo || "",
        o.customerName,
        o.phone,
        o.email,
        o.items[0]?.titleEn || "",
        o.items[0]?.detailsSummary || "",
        o.status,
        o.courierName || "",
        o.trackingNumber || "",
      ]),
    ];
    downloadCsv(`janmabhoomi-vs2083-shipping-labels-${new Date().toISOString().slice(0, 10)}.csv`, rows);
  };

  const handleExportGstCsv = () => {
    const paid = orders.filter((o) => o.paymentStatus === "paid");
    const rows: string[][] = [
      ["Invoice No", "Order ID", "Date", "Customer", "Payment Ref", "Taxable Value (INR)", "18% GST (INR)", "Grand Total (INR)"],
      ...paid.map((o) => [
        o.invoiceNo || "",
        o.orderId,
        o.createdAt.slice(0, 10),
        o.customerName,
        o.razorpayPaymentId || "",
        String(o.subtotalInr),
        String(o.gstInr),
        String(o.totalInr),
      ]),
    ];
    downloadCsv(`janmabhoomi-panchang-gst-ledger-${new Date().toISOString().slice(0, 10)}.csv`, rows);
  };

  if (checkingSession) {
    return (
      <div className="py-16 text-center text-sm font-semibold text-slate-500">
        Checking staff session...
      </div>
    );
  }

  // Staff Login Gate (Matching Janmabhoomi Newsroom Admin Palette)
  if (!staff) {
    return (
      <div className="max-w-md mx-auto my-6 rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="bg-[#0C192C] text-white px-6 py-5 space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-blue-300 uppercase tracking-wider">
            <Lock className="h-3.5 w-3.5" />
            <span>Saurashtra Trust Staff Portal</span>
          </div>
          <h2 className="text-lg font-extrabold">
            {isGu ? "જન્મભૂમિ પંચાંગ એડમિન લોગિન" : "Janmabhoomi Panchang Admin Login"}
          </h2>
          <p className="text-xs text-slate-300">
            {isGu
              ? "ઓર્ડર, જ્યોતિષ રિપોર્ટ, પંચાંગ ૨૦૮૩ પુસ્તિકા, કેલેન્ડર અને રાશિફળ માટે એડમિન લોગિન."
              : "Administrator access for Orders, Jyotish Reports, VS 2083 Books, Calendar & Rashifal."}
          </p>
        </div>

        <div className="p-6 space-y-5">
          {/* Local Dev Quick Fill (hidden in production) */}
          {process.env.NODE_ENV !== "production" && (
            <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-[#F5F7FA] px-3 py-2 text-[11px]">
              <span className="font-bold text-slate-600">Local Dev Admin</span>
              <button
                type="button"
                onClick={() => {
                  setEmail("admin@janmabhoomi.in");
                  setPin("2083");
                }}
                className="rounded-md bg-white border border-slate-300 hover:border-[#016BB7] hover:text-[#016BB7] px-2.5 py-1 font-bold cursor-pointer transition-colors"
              >
                Fill Admin (2083)
              </button>
            </div>
          )}

          {authError && (
            <div className="rounded-lg bg-rose-50 border border-rose-200 p-3 text-xs font-bold text-rose-800 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Admin Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Admin Access PIN</label>
              <input
                type="password"
                required
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter Admin Access PIN"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono tracking-widest focus:border-[#016BB7] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-lg bg-[#016BB7] hover:bg-[#015a99] text-white py-2.5 text-sm font-bold cursor-pointer"
            >
              {loggingIn ? "Signing In..." : "Sign In to Admin Panel"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const jyotishOrders = orders.filter(
    (o) => !o.items.every((i) => i.serviceCode.startsWith("panchang/vs2083-"))
  );
  const bookOrders = orders.filter((o) =>
    o.items.some((i) => i.serviceCode.startsWith("panchang/vs2083-"))
  );

  const filteredQueue = (activeTab === "books" ? bookOrders : orders).filter((o) => {
    const matchesStatus = statusFilter === "all" || o.status === statusFilter;
    const q = searchTerm.trim().toLowerCase();
    return (
      matchesStatus &&
      (!q ||
        o.orderId.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.email.toLowerCase().includes(q))
    );
  });

  const navItems: Array<{
    key: AdminTab;
    label: string;
    icon: React.ElementType;
    badge?: number;
  }> = [
    { key: "overview", label: "Overview", icon: LayoutDashboard },
    { key: "jyotish", label: "Jyotish Orders", icon: ScrollText, badge: jyotishOrders.length },
    { key: "books", label: "VS 2083 Book Orders", icon: BookOpen, badge: bookOrders.length },
    { key: "services_master", label: "Services Master", icon: SlidersHorizontal },
    { key: "categories", label: "Categories", icon: FolderKanban },
    { key: "billing", label: "Billing & GST Report", icon: Receipt },
    { key: "calendar_cms", label: "Calendar & Festivals", icon: CalendarDays },
    { key: "rashifal_cms", label: "Rashifal Editor", icon: Star },
    { key: "emails", label: "Sent Emails", icon: Mail },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-[#F5F7FA] shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[680px]">
      {/* LEFT DEEP NAVY SIDEBAR (#0C192C — Matches Janmabhoomi Newsroom Admin) */}
      <aside className="lg:col-span-3 bg-[#0C192C] text-slate-200 flex flex-col justify-between">
        <div>
          <div className="p-4 border-b border-[#1A2D48] flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-widest text-blue-400">
                Saurashtra Trust Admin
              </p>
              <p className="text-sm font-extrabold text-white mt-0.5 truncate">{staff.name}</p>
              <span className="mt-1.5 inline-flex items-center gap-1 rounded bg-[#1A2D48] px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                <ShieldCheck className="h-3 w-3" />
                <span>{staff.role}</span>
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center gap-1 rounded-lg border border-[#2A4266] bg-[#1A2D48] px-2.5 py-1.5 text-xs font-bold text-white cursor-pointer shrink-0"
              aria-label="Toggle admin menu"
            >
              {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              <span>{mobileNavOpen ? "Close" : "Menu"}</span>
            </button>
          </div>

          <nav className={`p-2.5 space-y-1 ${mobileNavOpen ? "block" : "hidden lg:block"}`}>
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.key);
                    setMobileNavOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-xs font-bold text-left transition-colors cursor-pointer ${
                    active
                      ? "bg-[#016BB7] text-white"
                      : "text-slate-300 hover:bg-[#1A2D48] hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-2 leading-snug">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  {typeof item.badge === "number" && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold shrink-0 ${
                        active ? "bg-white/20 text-white" : "bg-[#1A2D48] text-slate-300"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div
          className={`p-3 border-t border-[#1A2D48] space-y-2.5 text-[11px] ${
            mobileNavOpen ? "block" : "hidden lg:block"
          }`}
        >
          <div className="flex items-center gap-2 px-2 py-1.5 rounded bg-[#1A2D48]/80">
            <Database
              className={`h-3.5 w-3.5 shrink-0 ${
                stats?.storageMode === "postgresql" ? "text-emerald-400" : "text-amber-400"
              }`}
            />
            <span className="truncate font-semibold">
              {stats?.storageMode === "postgresql" ? "Database Connected" : "Local Storage Mode"}
            </span>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-1.5 rounded-lg bg-rose-950/60 hover:bg-rose-900 text-rose-200 py-2 font-bold cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* RIGHT WORKSURFACE (#F5F7FA) */}
      <div className="lg:col-span-9 p-5 sm:p-6 space-y-5">
        {/* Worksurface Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Admin / {navItems.find((n) => n.key === activeTab)?.label}
            </p>
            <h2 className="text-lg font-extrabold text-[#0C192C]">
              {navItems.find((n) => n.key === activeTab)?.label}
            </h2>
          </div>
          {activeTab !== "emails" && (
            <button
              type="button"
              onClick={() => fetchOrders(selectedOrder?.orderId)}
              disabled={loadingOrders}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loadingOrders ? "animate-spin" : ""}`} />
              <span>Refresh Data</span>
            </button>
          )}
        </div>

        {toast && (
          <div
            className={`rounded-lg border px-4 py-2.5 text-xs font-bold ${
              toast.type === "ok"
                ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                : "border-rose-300 bg-rose-50 text-rose-900"
            }`}
          >
            {toast.text}
          </div>
        )}

        {/* TAB 1: OVERVIEW & KPIS */}
        {activeTab === "overview" && stats && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 md:grid-cols-3 2xl:grid-cols-6 gap-3.5">
              {[
                { label: "Total Orders", val: stats.totalOrders, icon: Package, tone: "text-[#016BB7]" },
                { label: "Paid Revenue", val: `Rs. ${stats.totalRevenueInr.toLocaleString("en-IN")}`, icon: IndianRupee, tone: "text-emerald-700" },
                { label: "18% GST Collected", val: `Rs. ${stats.totalGstInr.toLocaleString("en-IN")}`, icon: Receipt, tone: "text-slate-700" },
                { label: "In Progress", val: stats.inProgress, icon: Clock, tone: "text-amber-700" },
                { label: "Ready / Dispatched", val: stats.readyCount, icon: CheckCircle2, tone: "text-emerald-700" },
                { label: "NRI / International", val: stats.nriOrdersCount, icon: Globe2, tone: "text-indigo-700" },
              ].map((kpi) => {
                const Icon = kpi.icon;
                return (
                  <div key={kpi.label} className="rounded-lg border border-slate-200 bg-white p-4">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
                      <Icon className={`h-3.5 w-3.5 shrink-0 ${kpi.tone}`} />
                      <span className="leading-snug">{kpi.label}</span>
                    </div>
                    <p className={`text-xl font-black mt-1 ${kpi.tone}`}>{kpi.val}</p>
                  </div>
                );
              })}
            </div>

            {/* Dense Editorial Recent Orders Table */}
            <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-[#0C192C]">Recent Panchang Orders</h3>
                <button
                  type="button"
                  onClick={() => setActiveTab("jyotish")}
                  className="text-xs font-bold text-[#016BB7] hover:underline cursor-pointer whitespace-nowrap"
                >
                  View All Orders →
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F5F7FA] text-slate-600 border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-2.5 font-bold whitespace-nowrap">Order ID</th>
                      <th className="px-4 py-2.5 font-bold">Customer</th>
                      <th className="px-4 py-2.5 font-bold">Service</th>
                      <th className="px-4 py-2.5 font-bold whitespace-nowrap">Amount</th>
                      <th className="px-4 py-2.5 font-bold">Status</th>
                      <th className="px-4 py-2.5 font-bold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {orders.slice(0, 8).map((o) => (
                      <tr key={o.orderId} className="hover:bg-slate-50">
                        <td className="px-4 py-2.5 font-mono font-bold text-[#016BB7] whitespace-nowrap">
                          {o.orderId}
                        </td>
                        <td className="px-4 py-2.5 font-semibold text-slate-800 whitespace-nowrap">
                          {o.customerName}
                        </td>
                        <td className="px-4 py-2.5 text-slate-600 max-w-xs truncate">
                          {o.items[0]?.titleEn}
                          {o.items.length > 1 && (
                            <span className="ml-1.5 rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-bold text-[#016BB7]">
                              +{o.items.length - 1} more
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-2.5 font-bold whitespace-nowrap">
                          Rs. {o.totalInr.toLocaleString("en-IN")}/-
                        </td>
                        <td className="px-4 py-2.5">
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-700">
                            {o.status}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              selectOrderForEdit(o);
                              setActiveTab("jyotish");
                            }}
                            className="text-[#016BB7] font-bold hover:underline cursor-pointer"
                          >
                            Manage
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2 & TAB 3: JYOTISH FULFILLMENT & VS 2083 BOOKS */}
        {(activeTab === "jyotish" || activeTab === "books") && (
          <div className="space-y-4">
            {activeTab === "books" && (
              <div className="rounded-lg border border-blue-200 bg-blue-50/70 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-[#0B3558]">
                  <strong>Vikram Samvat 2083 Print & Digital Book Orders:</strong> Export shipping labels for India Post & international courier dispatch.
                </div>
                <button
                  type="button"
                  onClick={handleExportBookLabelsCsv}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#016BB7] hover:bg-[#015a99] text-white px-3.5 py-2 text-xs font-bold cursor-pointer"
                >
                  <FileSpreadsheet className="h-4 w-4" />
                  <span>Export Shipping Labels CSV</span>
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
              {/* Left Queue */}
              <div className="xl:col-span-5 rounded-lg border border-slate-200 bg-white p-4 space-y-3">
                <div className="relative">
                  <Search className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search Order ID, name, or email..."
                    className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2 text-xs focus:border-[#016BB7] focus:outline-none"
                  />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {["all", "confirmed", "calculating", "review", "ready"].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`px-2.5 py-1 rounded text-[11px] font-bold capitalize cursor-pointer ${
                        statusFilter === st
                          ? "bg-[#016BB7] text-white"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                <div className="divide-y divide-slate-100 max-h-[480px] overflow-y-auto">
                  {filteredQueue.length === 0 ? (
                    <p className="py-8 text-center text-xs text-slate-500">No orders match this filter.</p>
                  ) : (
                    filteredQueue.map((order) => {
                      const active = selectedOrder?.orderId === order.orderId;
                      const primaryItem =
                        activeTab === "books"
                          ? order.items.find((i) => i.serviceCode.startsWith("panchang/vs2083-")) ||
                            order.items[0]
                          : order.items[0];
                      return (
                        <button
                          key={order.orderId}
                          type="button"
                          onClick={() => selectOrderForEdit(order)}
                          className={`w-full text-left p-3 rounded-lg transition-colors cursor-pointer ${
                            active ? "bg-[#F0F6FA] border border-[#016BB7]/40" : "hover:bg-slate-50"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-black text-[#016BB7]">
                              {order.orderId}
                            </span>
                            <span className="text-xs font-extrabold whitespace-nowrap">
                              Rs. {order.totalInr.toLocaleString("en-IN")}/-
                            </span>
                          </div>
                          <p className="text-xs font-bold text-slate-800 mt-0.5 truncate">
                            {order.customerName}
                          </p>
                          <div className="flex items-center justify-between gap-2 mt-1 text-[10px]">
                            <span className="text-slate-500 truncate">
                              {primaryItem?.titleEn}
                              {order.items.length > 1 ? ` (+${order.items.length - 1} more)` : ""}
                            </span>
                            <span className="rounded bg-slate-200 px-1.5 py-0.5 font-bold uppercase text-slate-700 shrink-0">
                              {order.status}
                            </span>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Right Fulfillment Inspector */}
              <div className="xl:col-span-7">
                {selectedOrder ? (
                  <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-3">
                      <div>
                        <h3 className="text-base font-black font-mono text-[#016BB7]">
                          {selectedOrder.orderId}
                        </h3>
                        <p className="text-xs text-slate-600">
                          {selectedOrder.customerName} • {selectedOrder.email} • {selectedOrder.phone}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handlePrintPanditWorksheet(selectedOrder)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 cursor-pointer"
                        >
                          <Printer className="h-3.5 w-3.5 text-[#016BB7]" />
                          <span>Print Pandit Worksheet</span>
                        </button>
                        <a
                          href={`/api/orders/${selectedOrder.orderId}/download`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#016BB7]/30 bg-[#F0F6FA] px-3 py-1.5 text-xs font-bold text-[#016BB7]"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>Download PDF</span>
                        </a>
                      </div>
                    </div>

                    {/* Items */}
                    <div className="space-y-2">
                      {selectedOrder.items.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-lg border border-slate-200 bg-[#F5F7FA] p-3 text-xs space-y-1"
                        >
                          <div className="flex items-center gap-2 font-extrabold text-[#0C192C]">
                            <FileText className="h-4 w-4 text-[#016BB7] shrink-0" />
                            <span>{item.titleEn}</span>
                          </div>
                          <p className="text-slate-700">
                            <strong>Applicant:</strong> {item.applicantName} — {item.detailsSummary}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Drag-and-Drop PDF Uploader (Matching Janmabhoomi E-Paper Dropzone) */}
                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragOver(true);
                      }}
                      onDragLeave={() => setDragOver(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragOver(false);
                        const file = e.dataTransfer.files?.[0];
                        if (file) uploadPdfFile(file);
                      }}
                      className={`rounded-lg border-2 border-dashed p-4 text-center transition-colors ${
                        dragOver
                          ? "border-[#016BB7] bg-blue-50"
                          : "border-slate-300 bg-[#F5F7FA]"
                      }`}
                    >
                      <Upload className="h-5 w-5 text-[#016BB7] mx-auto mb-1" />
                      <p className="text-xs font-bold text-slate-700">
                        {uploading
                          ? "Uploading PDF..."
                          : "Drag & drop completed Kundli/Melapak PDF here (max 25 MB)"}
                      </p>
                      <label className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#016BB7] hover:bg-[#015a99] text-white px-3.5 py-1.5 text-xs font-bold cursor-pointer">
                        <span>Choose PDF File</span>
                        <input
                          type="file"
                          accept="application/pdf,.pdf"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) uploadPdfFile(f);
                            e.target.value = "";
                          }}
                          className="hidden"
                        />
                      </label>
                      {selectedOrder.pdfFileName && (
                        <p className="mt-2 text-[11px] font-semibold text-emerald-700">
                          Stored PDF: {selectedOrder.pdfFileName}
                        </p>
                      )}
                    </div>

                    {/* Fulfillment Form */}
                    <form onSubmit={handleSaveChanges} className="space-y-3 pt-2 border-t border-slate-200">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Preparation Status
                          </label>
                          <select
                            value={editStatus}
                            onChange={(e) => setEditStatus(e.target.value as OrderStatus)}
                            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold"
                          >
                            <option value="confirmed">1. Confirmed (Paid)</option>
                            <option value="calculating">2. Jyotish Calculation</option>
                            <option value="review">3. Senior Scholar Verification</option>
                            <option value="ready">4. Ready / PDF & Courier Dispatched</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Courier / Post Service
                          </label>
                          <input
                            type="text"
                            value={editCourier}
                            onChange={(e) => setEditCourier(e.target.value)}
                            placeholder="India Post Speed Post / DHL"
                            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Tracking Number
                          </label>
                          <input
                            type="text"
                            value={editTracking}
                            onChange={(e) => setEditTracking(e.target.value)}
                            placeholder="EM482910384IN"
                            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-bold text-slate-700 mb-1">
                            Scholar Notes (Visible to Customer)
                          </label>
                          <textarea
                            rows={2}
                            value={editNotes}
                            onChange={(e) => setEditNotes(e.target.value)}
                            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                          />
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <button
                          type="submit"
                          disabled={saving}
                          className="rounded-lg bg-[#016BB7] hover:bg-[#015a99] text-white px-5 py-2 text-xs font-extrabold cursor-pointer"
                        >
                          {saving ? "Saving..." : "Save Changes"}
                        </button>
                      </div>
                    </form>
                  </div>
                ) : (
                  <div className="rounded-lg border border-slate-200 bg-white p-8 text-center text-xs text-slate-500">
                    Select an order from the queue.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: GST & RAZORPAY BILLING LEDGER */}
        {activeTab === "billing" && (
          <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-extrabold text-[#0C192C]">
                  GST Invoices & Razorpay Payment Ledger
                </h3>
                <p className="text-[11px] text-slate-500">
                  18% GST accounting ledger for Saurashtra Trust finance
                </p>
              </div>
              <button
                type="button"
                onClick={handleExportGstCsv}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 text-xs font-bold cursor-pointer"
              >
                <FileSpreadsheet className="h-4 w-4" />
                <span>Export GST Ledger CSV</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F5F7FA] text-slate-600 border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-2.5 font-bold">Invoice No</th>
                    <th className="px-4 py-2.5 font-bold">Order ID</th>
                    <th className="px-4 py-2.5 font-bold">Customer</th>
                    <th className="px-4 py-2.5 font-bold">Razorpay Ref</th>
                    <th className="px-4 py-2.5 font-bold">Taxable</th>
                    <th className="px-4 py-2.5 font-bold">18% GST</th>
                    <th className="px-4 py-2.5 font-bold">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orders.map((o) => (
                    <tr key={o.orderId} className="hover:bg-slate-50">
                      <td className="px-4 py-2.5 font-mono font-bold text-[#0C192C]">
                        {o.invoiceNo || "—"}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-[#016BB7] font-semibold">
                        {o.orderId}
                      </td>
                      <td className="px-4 py-2.5 font-semibold">{o.customerName}</td>
                      <td className="px-4 py-2.5 font-mono text-[11px] text-slate-600">
                        {o.razorpayPaymentId || "Pending"}
                      </td>
                      <td className="px-4 py-2.5">Rs. {o.subtotalInr}</td>
                      <td className="px-4 py-2.5">Rs. {o.gstInr}</td>
                      <td className="px-4 py-2.5 font-extrabold text-emerald-700">
                        Rs. {o.totalInr}/-
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: SERVICES MASTER */}
        {activeTab === "services_master" && <ServicesMasterPanel onToast={setToast} />}

        {/* TAB 6: CATEGORIES */}
        {activeTab === "categories" && <CategoriesPanel onToast={setToast} />}

        {/* TAB 7: CALENDAR & FESTIVALS CMS */}
        {activeTab === "calendar_cms" && <CalendarCmsPanel onToast={setToast} />}

        {/* TAB 6: RASHIFAL EDITORIAL CMS */}
        {activeTab === "rashifal_cms" && <RashifalCmsPanel onToast={setToast} />}

        {/* TAB 7: EMAIL NOTIFICATION LOGS */}
        {activeTab === "emails" && <EmailLogsPanel />}
      </div>
    </div>
  );
}
