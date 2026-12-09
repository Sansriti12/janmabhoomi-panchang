"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  CheckCircle2,
  XCircle,
  Save,
  X,
} from "lucide-react";
import type { ServiceCategory, ServiceMasterItem } from "@/lib/server/catalogStore";

type ToastFn = (t: { type: "ok" | "err"; text: string }) => void;

export function ServicesMasterPanel({ onToast }: { onToast: ToastFn }) {
  const [services, setServices] = useState<ServiceMasterItem[]>([]);
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");

  // Add / Edit form state
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [nameGu, setNameGu] = useState("");
  const [nameEn, setNameEn] = useState("");
  const [categoryId, setCategoryId] = useState("kundli");
  const [rateInr, setRateInr] = useState("885");
  const [displayOrder, setDisplayOrder] = useState("1");
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/catalog/services");
      if (res.ok) {
        const data = await res.json();
        setServices(data.services || []);
        setCategories(data.categories || []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const openAddForm = () => {
    setEditingId(null);
    setNameGu("");
    setNameEn("");
    setCategoryId(categories[0]?.id || "kundli");
    setRateInr("885");
    setDisplayOrder(String(services.length + 1));
    setIsActive(true);
    setShowForm(true);
  };

  const openEditForm = (svc: ServiceMasterItem) => {
    setEditingId(svc.id);
    setNameGu(svc.nameGu);
    setNameEn(svc.nameEn);
    setCategoryId(svc.categoryId);
    setRateInr(String(svc.rateInr));
    setDisplayOrder(String(svc.displayOrder));
    setIsActive(svc.isActive);
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/catalog/services", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingId || undefined,
          categoryId,
          nameGu,
          nameEn,
          rateInr: Number(rateInr),
          displayOrder: Number(displayOrder) || 1,
          isActive,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        onToast({
          type: "ok",
          text: editingId
            ? `Updated "${nameEn}" (Rs. ${rateInr}/-) live on the website!`
            : `Added new service "${nameEn}"!`,
        });
        setShowForm(false);
        await loadData();
      } else {
        onToast({ type: "err", text: data.error || "Failed to save service." });
      }
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (svc: ServiceMasterItem) => {
    const res = await fetch("/api/admin/catalog/services", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: svc.id,
        categoryId: svc.categoryId,
        nameGu: svc.nameGu,
        nameEn: svc.nameEn,
        rateInr: svc.rateInr,
        displayOrder: svc.displayOrder,
        isActive: !svc.isActive,
      }),
    });
    if (res.ok) {
      onToast({
        type: "ok",
        text: `"${svc.nameEn}" marked ${!svc.isActive ? "Active" : "Inactive"}.`,
      });
      await loadData();
    }
  };

  const handleDelete = async (svc: ServiceMasterItem) => {
    const res = await fetch(`/api/admin/catalog/services?id=${encodeURIComponent(svc.id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      onToast({ type: "ok", text: `Deleted service "${svc.nameEn}".` });
      await loadData();
    }
  };

  const catMap = new Map(categories.map((c) => [c.id, c]));
  const q = search.trim().toLowerCase();
  const filtered = services.filter((s) => {
    const matchesCat = catFilter === "all" || s.categoryId === catFilter;
    const matchesQ =
      !q ||
      s.nameEn.toLowerCase().includes(q) ||
      s.nameGu.toLowerCase().includes(q) ||
      String(s.rateInr).includes(q);
    return matchesCat && matchesQ;
  });

  return (
    <div className="space-y-4">
      {/* Top Action & Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 flex-1">
          <div className="relative min-w-[220px] flex-1 max-w-sm">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search service name or rate..."
              className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2 text-xs focus:border-[#016BB7] focus:outline-none"
            />
          </div>
          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
          >
            <option value="all">All Categories ({services.length})</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nameEn} ({c.nameGu})
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={openAddForm}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#016BB7] hover:bg-[#015a99] text-white px-4 py-2 text-xs font-extrabold cursor-pointer shadow-xs"
        >
          <Plus className="h-4 w-4" />
          <span>Add Service</span>
        </button>
      </div>

      {/* Add / Edit Form Card */}
      {showForm && (
        <form
          onSubmit={handleSave}
          className="rounded-lg border-2 border-[#016BB7]/30 bg-white p-5 space-y-4 shadow-xs"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <h3 className="text-sm font-extrabold text-[#0C192C]">
              {editingId ? `Edit Service — ${nameEn}` : "Add New Service"}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              aria-label="Close form"
              className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Gujarati Name *</label>
              <input
                type="text"
                required
                value={nameGu}
                onChange={(e) => setNameGu(e.target.value)}
                placeholder="દા.ત. નિરયન ગણિત + ભાવફળ (ભારત)"
                className="w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">English Name *</label>
              <input
                type="text"
                required
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
                placeholder="e.g. Nirayan Ganit Paddhati + Bhavfal"
                className="w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Category *</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nameGu} — {c.nameEn}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Rate (INR, Incl. GST & Postal) *
                </label>
                <input
                  type="number"
                  required
                  min={0}
                  value={rateInr}
                  onChange={(e) => setRateInr(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono font-bold"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Display Order</label>
                <input
                  type="number"
                  min={1}
                  value={displayOrder}
                  onChange={(e) => setDisplayOrder(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="rounded border-slate-300 text-[#016BB7]"
              />
              <span>Active (Visible & available for customers)</span>
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#016BB7] hover:bg-[#015a99] text-white px-4 py-2 text-xs font-extrabold cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                <span>{saving ? "Saving..." : "Save Service"}</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Services Table */}
      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F5F7FA] text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-4 py-2.5 font-bold">Gujarati Name</th>
                <th className="px-4 py-2.5 font-bold">English Name</th>
                <th className="px-4 py-2.5 font-bold">Category</th>
                <th className="px-4 py-2.5 font-bold whitespace-nowrap">Rate (Incl. GST)</th>
                <th className="px-4 py-2.5 font-bold text-center">Order</th>
                <th className="px-4 py-2.5 font-bold">Status</th>
                <th className="px-4 py-2.5 font-bold whitespace-nowrap">Last Updated</th>
                <th className="px-4 py-2.5 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={8} className="px-4 py-8 text-center text-slate-500">
                    Loading services...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-8 text-center text-slate-500">
                    No services match this search.
                  </td>
                </tr>
              ) : (
                filtered.map((svc) => {
                  const cat = catMap.get(svc.categoryId);
                  return (
                    <tr key={svc.id} className="hover:bg-slate-50">
                      <td className="px-4 py-2.5 font-semibold text-slate-800 font-gujarati">
                        {svc.nameGu}
                      </td>
                      <td className="px-4 py-2.5 font-medium text-slate-700">{svc.nameEn}</td>
                      <td className="px-4 py-2.5 whitespace-nowrap">
                        <div className="font-semibold text-slate-800">{cat?.nameGu || svc.categoryId}</div>
                        <div className="text-[11px] text-slate-500">{cat?.nameEn || ""}</div>
                      </td>
                      <td className="px-4 py-2.5 font-extrabold text-[#016BB7] whitespace-nowrap">
                        Rs. {svc.rateInr.toLocaleString("en-IN")}/-
                      </td>
                      <td className="px-4 py-2.5 text-center font-mono text-slate-600">
                        {svc.displayOrder}
                      </td>
                      <td className="px-4 py-2.5 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleToggleActive(svc)}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold cursor-pointer ${
                            svc.isActive
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-slate-200 text-slate-600"
                          }`}
                        >
                          {svc.isActive ? (
                            <CheckCircle2 className="h-3 w-3" />
                          ) : (
                            <XCircle className="h-3 w-3" />
                          )}
                          <span>{svc.isActive ? "Active" : "Inactive"}</span>
                        </button>
                      </td>
                      <td className="px-4 py-2.5 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                        {svc.updatedAt.slice(0, 10)}
                      </td>
                      <td className="px-4 py-2.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditForm(svc)}
                            title="Edit service"
                            aria-label={`Edit ${svc.nameEn}`}
                            className="p-1.5 rounded-lg border border-slate-200 text-[#016BB7] hover:bg-blue-50 cursor-pointer"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(svc)}
                            title="Delete service"
                            aria-label={`Delete ${svc.nameEn}`}
                            className="p-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function CategoriesPanel({ onToast }: { onToast: ToastFn }) {
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [nameGu, setNameGu] = useState("");
  const [nameEn, setNameEn] = useState("");
  const [displayOrder, setDisplayOrder] = useState("1");
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/catalog/categories");
      if (res.ok) {
        const data = await res.json();
        setCategories(data.categories || []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const openAdd = () => {
    setEditingId(null);
    setNameGu("");
    setNameEn("");
    setDisplayOrder(String(categories.length + 1));
    setIsActive(true);
    setShowForm(true);
  };

  const openEdit = (c: ServiceCategory) => {
    setEditingId(c.id);
    setNameGu(c.nameGu);
    setNameEn(c.nameEn);
    setDisplayOrder(String(c.displayOrder));
    setIsActive(c.isActive);
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/catalog/categories", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingId || undefined,
          nameGu,
          nameEn,
          displayOrder: Number(displayOrder) || 1,
          isActive,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        onToast({
          type: "ok",
          text: editingId ? `Updated category "${nameEn}".` : `Added category "${nameEn}".`,
        });
        setShowForm(false);
        await loadData();
      } else {
        onToast({ type: "err", text: data.error || "Failed to save category." });
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (c: ServiceCategory) => {
    const res = await fetch(`/api/admin/catalog/categories?id=${encodeURIComponent(c.id)}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (res.ok) {
      onToast({ type: "ok", text: `Deleted category "${c.nameEn}".` });
      await loadData();
    } else {
      onToast({ type: "err", text: data.error || "Unable to delete category." });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs text-slate-600">
          Manage bilingual service categories shown across Janmabhoomi Panchang.
        </p>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#016BB7] hover:bg-[#015a99] text-white px-4 py-2 text-xs font-extrabold cursor-pointer shadow-xs"
        >
          <Plus className="h-4 w-4" />
          <span>Add Category</span>
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSave}
          className="rounded-lg border-2 border-[#016BB7]/30 bg-white p-5 space-y-4 shadow-xs"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h3 className="text-sm font-extrabold text-[#0C192C]">
              {editingId ? `Edit Category — ${nameEn}` : "Add New Category"}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              aria-label="Close form"
              className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Category in Gujarati *</label>
              <input
                type="text"
                required
                value={nameGu}
                onChange={(e) => setNameGu(e.target.value)}
                placeholder="દા.ત. વાસ્તુ શાસ્ત્ર"
                className="w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Category in English *</label>
              <input
                type="text"
                required
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
                placeholder="e.g. Vastu Shastra"
                className="w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Display Order</label>
              <input
                type="number"
                min={1}
                value={displayOrder}
                onChange={(e) => setDisplayOrder(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono"
              />
            </div>
          </div>
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#016BB7] hover:bg-[#015a99] text-white px-4 py-2 text-xs font-extrabold cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              <span>{saving ? "Saving..." : "Save Category"}</span>
            </button>
          </div>
        </form>
      )}

      <div className="rounded-lg border border-slate-200 bg-white overflow-hidden max-w-3xl">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#016BB7] text-white">
            <tr>
              <th className="px-4 py-2.5 font-bold w-12">#</th>
              <th className="px-4 py-2.5 font-bold">Category in Gujarati</th>
              <th className="px-4 py-2.5 font-bold">Category in English</th>
              <th className="px-4 py-2.5 font-bold">Status</th>
              <th className="px-4 py-2.5 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                  Loading categories...
                </td>
              </tr>
            ) : (
              categories.map((c, idx) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="px-4 py-2.5 font-mono text-slate-500">{idx + 1}</td>
                  <td className="px-4 py-2.5 font-bold text-slate-800 font-gujarati">{c.nameGu}</td>
                  <td className="px-4 py-2.5 font-semibold text-slate-700">{c.nameEn}</td>
                  <td className="px-4 py-2.5">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        c.isActive
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {c.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(c)}
                        className="text-[#016BB7] font-bold hover:underline cursor-pointer"
                      >
                        Edit
                      </button>
                      <span className="text-slate-300">|</span>
                      <button
                        type="button"
                        onClick={() => handleDelete(c)}
                        className="text-rose-600 font-bold hover:underline cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
