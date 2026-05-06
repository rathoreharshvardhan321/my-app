"use client";

import { useEffect, useMemo, useState } from "react";

const STATUS = ["NEW", "CALLED", "ENROLLED"];

function badgeClass(status) {
  if (status === "ENROLLED") return "bg-emerald-100 text-emerald-700";
  if (status === "CALLED") return "bg-amber-100 text-amber-700";
  return "bg-red-100 text-red-700";
}

export default function EnquiriesManager() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [savingId, setSavingId] = useState("");
  const [filter, setFilter] = useState("ALL");

  async function load() {
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/enquiries");
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Failed to load enquiries");
      setItems(data.enquiries || []);
    } catch (e) {
      setError(e.message || "Failed to load enquiries");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function updateItem(item, patch) {
    setSavingId(item.id);
    try {
      const res = await fetch("/api/admin/enquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, ...patch }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Save failed");
      setItems((prev) => prev.map((x) => (x.id === item.id ? data.enquiry : x)));
    } catch (e) {
      setError(e.message || "Save failed");
    } finally {
      setSavingId("");
    }
  }

  const counts = useMemo(() => {
    const base = { ALL: items.length, NEW: 0, CALLED: 0, ENROLLED: 0 };
    items.forEach((x) => {
      if (base[x.status] != null) base[x.status] += 1;
    });
    return base;
  }, [items]);

  const filtered = useMemo(
    () => (filter === "ALL" ? items : items.filter((x) => x.status === filter)),
    [items, filter]
  );

  return (
    <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">Enquiries Manager</h2>
          <p className="mt-1 text-sm text-slate-600">Track status and notes for admissions leads.</p>
        </div>
        <a
          href="/api/admin/enquiries/export"
          className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-red-200 hover:text-[#b23626]"
        >
          Export CSV
        </a>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {["ALL", ...STATUS].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setFilter(s)}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
              filter === s ? "bg-[#c23b2a] text-white" : "bg-slate-100 text-slate-700"
            }`}
          >
            {s} ({counts[s] ?? 0})
          </button>
        ))}
      </div>

      {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}

      <div className="mt-4 overflow-x-auto">
        {loading ? (
          <p className="text-sm text-slate-500">Loading enquiries...</p>
        ) : filtered.length === 0 ? (
          <p className="text-sm text-slate-500">No enquiries found.</p>
        ) : (
          <table className="min-w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-[0.08em] text-slate-500">
                <th className="py-3 pr-3">Lead</th>
                <th className="py-3 pr-3">Course/Area</th>
                <th className="py-3 pr-3">Status</th>
                <th className="py-3 pr-3">Notes</th>
                <th className="py-3 pr-3">Created</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id} className="border-b border-slate-100 align-top">
                  <td className="py-3 pr-3">
                    <p className="font-semibold text-slate-900">{item.name}</p>
                    <p className="text-slate-600">{item.phone}</p>
                    {item.message ? (
                      <p className="mt-1 max-w-xs text-xs text-slate-500">{item.message}</p>
                    ) : null}
                  </td>
                  <td className="py-3 pr-3 text-slate-700">
                    <p>{item.course || "-"}</p>
                    <p className="text-xs text-slate-500">{item.area || "-"}</p>
                  </td>
                  <td className="py-3 pr-3">
                    <div className="flex items-center gap-2">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${badgeClass(item.status)}`}>
                        {item.status}
                      </span>
                      <select
                        value={item.status}
                        onChange={(e) => updateItem(item, { status: e.target.value, notes: item.notes })}
                        disabled={savingId === item.id}
                        className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs text-slate-700"
                      >
                        {STATUS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </td>
                  <td className="py-3 pr-3">
                    <textarea
                      value={item.notes || ""}
                      onChange={(e) =>
                        setItems((prev) =>
                          prev.map((x) => (x.id === item.id ? { ...x, notes: e.target.value } : x))
                        )
                      }
                      onBlur={(e) => updateItem(item, { status: item.status, notes: e.target.value })}
                      disabled={savingId === item.id}
                      rows={2}
                      className="w-56 rounded-md border border-slate-200 bg-white px-2 py-1 text-xs text-slate-700"
                      placeholder="Call details, follow-up date..."
                    />
                  </td>
                  <td className="py-3 pr-3 text-xs text-slate-500">
                    {new Date(item.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
