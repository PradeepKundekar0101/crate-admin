"use client";
import { useCallback, useEffect, useState } from "react";
import { Sidebar } from "../components/sidebar";
import { Topbar } from "../components/topbar";
import { Icon } from "../components/icons";
import { Enter } from "../components/enter";
import { useAppToast } from "../components/app-toast";

interface Order {
  id: string;
  customer: string;
  email: string;
  date: string;
  items: number;
  total: number;
  status: "paid" | "pending" | "refund";
  fulfillment: string;
  color: string;
}

interface KPI {
  value: number;
  delta: string;
}

interface Tab {
  name: string;
  count: number;
}

interface OrdersData {
  orders: Order[];
  kpis: {
    openOrders: KPI;
    awaitingFulfillment: KPI;
    returnsPending: KPI;
    avgOrderValue: KPI;
    todaysRevenue: KPI;
  };
  tabs: Tab[];
  total: number;
}

const PAGES = 161;

export default function OrdersPage() {
  const toast = useAppToast();
  const [data, setData] = useState<OrdersData | null>(null);
  const [activeTab, setActiveTab] = useState(0);
  const [filterOpen, setFilterOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<"all" | Order["status"]>("all");
  const [datePreset, setDatePreset] = useState<"7d" | "30d" | "all">("7d");
  const [chips, setChips] = useState({ status: true, date: true });
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [menuId, setMenuId] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/orders").then((r) => r.json()).then(setData);
  }, []);

  useEffect(() => {
    if (!menuId) return;
    const close = () => setMenuId(null);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [menuId]);

  const toggleRow = useCallback((id: string) => {
    setSelected((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  }, []);

  // Hooks must run before any conditional return — derive list from `data` with safe fallbacks
  const orders = data?.orders ?? [];
  const filtered = orders.filter((o) => (statusFilter === "all" ? true : o.status === statusFilter));
  const exportOrders = useCallback(() => {
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), orders: filtered }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "orders-export.json";
    a.click();
    URL.revokeObjectURL(a.href);
    toast("Download started: orders-export.json", "success");
  }, [filtered, toast]);

  if (!data) {
    return (
      <div className="app-layout">
        <Sidebar />
        <div className="app-main" style={{ color: "var(--ink-3)" }}>Loading…</div>
      </div>
    );
  }

  const { kpis, tabs } = data;

  const kpiList = [
    { label: "Open orders", v: kpis.openOrders.value.toLocaleString(), delta: kpis.openOrders.delta, hi: true },
    { label: "Awaiting fulfillment", v: kpis.awaitingFulfillment.value.toLocaleString(), delta: kpis.awaitingFulfillment.delta },
    { label: "Returns pending", v: kpis.returnsPending.value.toLocaleString(), delta: kpis.returnsPending.delta, neg: true },
    { label: "Avg order value", v: `$${kpis.avgOrderValue.value.toFixed(2)}`, delta: kpis.avgOrderValue.delta },
    { label: "Today's revenue", v: `$${kpis.todaysRevenue.value.toLocaleString()}`, delta: kpis.todaysRevenue.delta },
  ];

  const statusLabel = (s: string) => (s === "paid" ? "Paid" : s === "pending" ? "Pending" : "Refunded");
  const shipClass = (s: string) => (s === "Shipped" || s === "Delivered" ? "ship" : s === "Returned" ? "refund" : "pending");
  const initials = (name: string) => name.split(" ").map((s) => s[0]).join("").slice(0, 2);

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="app-main">
        <Topbar title="Orders" crumb="Home / Orders · 24 need your attention" />

        <div style={{ display: "flex", gap: 16 }}>
          {kpiList.map((k, i) => (
            <Enter key={i} delay={i * 50} style={{ flex: 1 }}>
              <div
                style={{
                  flex: 1,
                  padding: "16px 18px",
                  borderRadius: 18,
                  background: k.hi ? "var(--accent-soft)" : "var(--card)",
                  border: k.hi ? "1px solid transparent" : "1px solid var(--line)",
                }}
              >
                <div style={{ fontSize: 12, color: "var(--ink-2)" }}>{k.label}</div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 6 }}>
                  <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em" }}>{k.v}</div>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                      padding: "2px 7px",
                      borderRadius: 999,
                      fontSize: 10,
                      fontWeight: 600,
                      background: k.neg ? "var(--neg-soft)" : "var(--pos-soft)",
                      color: k.neg ? "var(--neg)" : "var(--pos)",
                    }}
                  >
                    {k.delta}
                  </span>
                </div>
              </div>
            </Enter>
          ))}
        </div>

        <div
          style={{
            background: "var(--card)",
            border: "1px solid var(--line)",
            borderRadius: 18,
            padding: 0,
            display: "flex",
            flexDirection: "column",
            flex: 1,
            minHeight: 0,
            overflow: "hidden",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", padding: "14px 18px", borderBottom: "1px solid var(--line)", gap: 6 }}>
            {tabs.map((t, i) => (
              <div
                key={i}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " " ? setActiveTab(i) : null)}
                onClick={() => setActiveTab(i)}
                style={{
                  padding: "8px 14px",
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 500,
                  background: activeTab === i ? "var(--ink)" : "transparent",
                  color: activeTab === i ? "#fff" : "var(--ink-2)",
                  cursor: "pointer",
                  display: "flex",
                  gap: 8,
                  alignItems: "center",
                }}
              >
                {t.name}
                <span
                  style={{
                    fontSize: 11,
                    padding: "1px 7px",
                    borderRadius: 999,
                    background: activeTab === i ? "rgba(255,255,255,0.2)" : "var(--line-2)",
                    color: activeTab === i ? "#fff" : "var(--ink-3)",
                  }}
                >
                  {t.count}
                </span>
              </div>
            ))}
            <div style={{ flex: 1 }} />
            <button
              type="button"
              onClick={() => {
                setFilterOpen((o) => !o);
                toast(filterOpen ? "Filters collapsed." : "Filter panel: narrow by status and date.");
              }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 16px",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 600,
                border: "1px solid var(--line)",
                background: filterOpen ? "var(--line-2)" : "transparent",
                color: "var(--ink)",
                cursor: "pointer",
              }}
            >
              <Icon.filter style={{ width: 14, height: 14 }} /> Filter {chips.status || chips.date ? "· on" : ""}
            </button>
            <button type="button" onClick={exportOrders} style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 16px", borderRadius: 10, fontSize: 13, fontWeight: 600, border: "1px solid var(--line)", background: "transparent", color: "var(--ink)", cursor: "pointer" }}>
              <Icon.export style={{ width: 14, height: 14 }} /> Export
            </button>
            <button
              type="button"
              onClick={() => toast("Draft order created. You can add line items in the next step.", "success")}
              style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 16px", borderRadius: 10, fontSize: 13, fontWeight: 600, border: "none", background: "var(--accent)", color: "#fff", cursor: "pointer" }}
            >
              <Icon.plus style={{ width: 14, height: 14 }} /> New order
            </button>
          </div>

          {filterOpen && (
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, padding: "10px 18px", borderBottom: "1px solid var(--line)", background: "var(--card-2)" }}>
              <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}>
                Status
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)} style={{ padding: 6, borderRadius: 8, border: "1px solid var(--line)", fontSize: 12, background: "var(--card)" }}>
                  <option value="all">All</option>
                  <option value="paid">Paid</option>
                  <option value="pending">Pending</option>
                  <option value="refund">Refunded</option>
                </select>
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}>
                Date
                <select value={datePreset} onChange={(e) => setDatePreset(e.target.value as typeof datePreset)} style={{ padding: 6, borderRadius: 8, border: "1px solid var(--line)", fontSize: 12, background: "var(--card)" }}>
                  <option value="7d">Last 7 days</option>
                  <option value="30d">Last 30 days</option>
                  <option value="all">All time</option>
                </select>
              </label>
            </div>
          )}

          <div
            style={{
              display: "flex",
              gap: 8,
              padding: "10px 18px",
              background: "var(--card-2)",
              borderBottom: (chips.status || chips.date) ? "1px solid var(--line)" : "none",
            }}
          >
            {(chips.status || chips.date) && <span style={{ fontSize: 11, color: "var(--ink-3)", alignSelf: "center", textTransform: "uppercase", letterSpacing: "0.06em" }}>Filters:</span>}
            {chips.status && (
              <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 9px", borderRadius: 999, fontSize: 11, fontWeight: 600, background: "var(--accent-soft)", color: "var(--accent-ink)" }}>
                Status: {statusFilter === "all" ? "All" : statusLabel(statusFilter)}
                <button type="button" onClick={() => setChips((c) => ({ ...c, status: false }))} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, padding: 0, color: "inherit" }} aria-label="Remove status filter">
                  ✕
                </button>
              </span>
            )}
            {chips.date && (
              <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 9px", borderRadius: 999, fontSize: 11, fontWeight: 600, background: "var(--line-2)", color: "var(--ink-2)" }}>
                {datePreset === "7d" ? "Last 7 days" : datePreset === "30d" ? "Last 30 days" : "All time"}
                <button type="button" onClick={() => setChips((c) => ({ ...c, date: false }))} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, padding: 0, color: "inherit" }} aria-label="Remove date filter">
                  ✕
                </button>
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                setChips({ status: false, date: false });
                setStatusFilter("all");
                setDatePreset("all");
                toast("Cleared all filters.");
              }}
              style={{ fontSize: 12, color: "var(--accent-ink)", fontWeight: 600, alignSelf: "center", marginLeft: "auto", cursor: "pointer", background: "none", border: "none" }}
            >
              Clear all
            </button>
          </div>

          <div style={{ flex: 1, overflow: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr>
                  {["", "Order", "Customer", "Date", "Items", "Total", "Payment", "Fulfillment", ""].map((h, i) => (
                    <th
                      key={i}
                      style={{
                        textAlign: "left",
                        padding: "10px 14px",
                        color: "var(--ink-3)",
                        fontWeight: 500,
                        fontSize: 11,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        background: "var(--card-2)",
                        borderBottom: "1px solid var(--line)",
                        width: i === 0 || i === 8 ? 36 : undefined,
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((o) => {
                  const checked = selected.has(o.id);
                  return (
                    <tr key={o.id}>
                      <td style={{ padding: "14px", borderBottom: "1px solid var(--line-2)", verticalAlign: "middle" }}>
                        <button
                          type="button"
                          onClick={() => toggleRow(o.id)}
                          style={{
                            width: 16,
                            height: 16,
                            borderRadius: 5,
                            display: "inline-grid",
                            placeItems: "center",
                            border: checked ? "none" : "1.5px solid var(--line)",
                            background: checked ? "var(--accent)" : "var(--card)",
                            color: checked ? "#fff" : "transparent",
                            padding: 0,
                            cursor: "pointer",
                          }}
                        >
                          {checked && <Icon.check style={{ width: 10, height: 10 }} />}
                        </button>
                      </td>
                      <td style={{ padding: "14px", borderBottom: "1px solid var(--line-2)", fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{o.id}</td>
                      <td style={{ padding: "14px", borderBottom: "1px solid var(--line-2)" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div
                            style={{
                              width: 32,
                              height: 32,
                              borderRadius: "50%",
                              display: "inline-grid",
                              placeItems: "center",
                              color: "#fff",
                              fontWeight: 600,
                              fontSize: 12,
                              flexShrink: 0,
                              background: o.color,
                            }}
                          >
                            {initials(o.customer)}
                          </div>
                          <div>
                            <div style={{ fontWeight: 600 }}>{o.customer}</div>
                            <div style={{ fontSize: 11, color: "var(--ink-3)" }}>{o.email}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: "14px", borderBottom: "1px solid var(--line-2)", color: "var(--ink-2)", fontVariantNumeric: "tabular-nums" }}>{o.date}</td>
                      <td style={{ padding: "14px", borderBottom: "1px solid var(--line-2)", fontVariantNumeric: "tabular-nums" }}>{o.items}</td>
                      <td style={{ padding: "14px", borderBottom: "1px solid var(--line-2)", fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>${o.total.toFixed(2)}</td>
                      <td style={{ padding: "14px", borderBottom: "1px solid var(--line-2)" }}>
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6,
                            padding: "3px 9px",
                            borderRadius: 999,
                            fontSize: 11,
                            fontWeight: 600,
                            background: o.status === "paid" ? "var(--pos-soft)" : o.status === "pending" ? "var(--accent-soft)" : "var(--neg-soft)",
                            color: o.status === "paid" ? "var(--pos)" : o.status === "pending" ? "var(--accent-ink)" : "var(--neg)",
                          }}
                        >
                          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "currentColor" }} />
                          {statusLabel(o.status)}
                        </span>
                      </td>
                      <td style={{ padding: "14px", borderBottom: "1px solid var(--line-2)" }}>
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6,
                            padding: "3px 9px",
                            borderRadius: 999,
                            fontSize: 11,
                            fontWeight: 600,
                            background: shipClass(o.fulfillment) === "ship" ? "oklch(94% 0.04 230)" : shipClass(o.fulfillment) === "refund" ? "var(--neg-soft)" : "var(--accent-soft)",
                            color: shipClass(o.fulfillment) === "ship" ? "oklch(50% 0.15 230)" : shipClass(o.fulfillment) === "refund" ? "var(--neg)" : "var(--accent-ink)",
                          }}
                        >
                          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "currentColor" }} />
                          {o.fulfillment}
                        </span>
                      </td>
                      <td style={{ padding: "14px", borderBottom: "1px solid var(--line-2)", position: "relative" }}>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setMenuId((id) => (id === o.id ? null : o.id));
                          }}
                          style={{ background: "none", border: "none", padding: 4, cursor: "pointer" }}
                          aria-label="Order actions"
                        >
                          <Icon.dots style={{ width: 16, height: 16, color: "var(--ink-3)" }} />
                        </button>
                        {menuId === o.id && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            style={{
                              position: "absolute",
                              right: 8,
                              top: 36,
                              zIndex: 5,
                              minWidth: 160,
                              background: "var(--card)",
                              border: "1px solid var(--line)",
                              borderRadius: 10,
                              boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
                              padding: 4,
                            }}
                          >
                            {(["View", "Duplicate", "Refund"] as const).map((a) => (
                              <button
                                key={a}
                                type="button"
                                onClick={() => {
                                  setMenuId(null);
                                  toast(`Order ${o.id}: ${a} (demo) — no backend.`);
                                }}
                                style={{ display: "block", width: "100%", textAlign: "left", padding: "8px 10px", border: "none", background: "transparent", fontSize: 12, cursor: "pointer", borderRadius: 6 }}
                              >
                                {a}
                              </button>
                            ))}
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div style={{ display: "flex", alignItems: "center", padding: "12px 18px", borderTop: "1px solid var(--line)", fontSize: 12, color: "var(--ink-3)" }}>
            <span>
              Page {page} of {PAGES} · {filtered.length} on this view
            </span>
            <div style={{ flex: 1 }} />
            <div style={{ display: "flex", gap: 4 }}>
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                style={{ minWidth: 28, height: 28, borderRadius: 8, fontSize: 12, fontWeight: 500, border: "1px solid var(--line)", background: "var(--card)", cursor: page <= 1 ? "not-allowed" : "pointer" }}
              >
                ‹
              </button>
              {([1, 2, 3, 4] as const).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPage(n)}
                  style={{
                    minWidth: 28,
                    height: 28,
                    padding: "0 8px",
                    display: "grid",
                    placeItems: "center",
                    borderRadius: 8,
                    fontSize: 12,
                    fontWeight: 500,
                    border: "none",
                    background: page === n ? "var(--ink)" : "transparent",
                    color: page === n ? "#fff" : "var(--ink-2)",
                    cursor: "pointer",
                  }}
                >
                  {n}
                </button>
              ))}
              <span style={{ padding: "0 4px" }}>…</span>
              <button
                type="button"
                onClick={() => setPage(PAGES)}
                style={{ minWidth: 28, height: 28, padding: "0 8px", borderRadius: 8, fontSize: 12, border: "none", background: "transparent", cursor: "pointer" }}
              >
                {PAGES}
              </button>
              <button
                type="button"
                disabled={page >= PAGES}
                onClick={() => setPage((p) => Math.min(PAGES, p + 1))}
                style={{ minWidth: 28, height: 28, borderRadius: 8, fontSize: 12, fontWeight: 500, border: "1px solid var(--line)", background: "var(--card)", cursor: page >= PAGES ? "not-allowed" : "pointer" }}
              >
                ›
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
