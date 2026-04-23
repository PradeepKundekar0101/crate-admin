"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Sidebar } from "../components/sidebar";
import { Topbar } from "../components/topbar";
import { Icon } from "../components/icons";
import { BarChart, Spark } from "../components/charts";
import { Enter } from "../components/enter";
import { useAppToast } from "../components/app-toast";

interface Customer {
  name: string;
  email: string;
  location: string;
  orders: number;
  spent: number;
  lastOrder: string;
  tier: "VIP" | "Regular" | "New";
  color: string;
  sparkline: number[];
}

interface Segment {
  name: string;
  value: number;
  pct: number;
  color: string;
}

interface WeekData {
  label: string;
  value: number;
  hi?: boolean;
}

interface CustomersData {
  customers: Customer[];
  kpis: {
    totalCustomers: { value: number; change: number };
    newThisMonth: { value: number; change: number };
    repeatRate: { value: number; change: number };
    avgLifetimeValue: { value: number; change: number };
    churnRisk: { value: number };
  };
  segments: Segment[];
  weeklyAcquisition: WeekData[];
  total: number;
}

const tierChip = (t: string) => {
  const map: Record<string, { bg: string; c: string }> = {
    VIP: { bg: 'var(--accent)', c: '#fff' },
    Regular: { bg: 'var(--line-2)', c: 'var(--ink-2)' },
    New: { bg: 'var(--pos-soft)', c: 'var(--pos)' },
  };
  const style = map[t] || map.Regular;
  return (
    <span style={{ padding: '3px 10px', borderRadius: 999, fontSize: 11, fontWeight: 600, background: style.bg, color: style.c }}>
      {t}
    </span>
  );
};

const PAGE_SIZE = 8;

function rowId(c: Customer) {
  return c.email;
}

export default function CustomersPage() {
  const toast = useAppToast();
  const [data, setData] = useState<CustomersData | null>(null);
  const [searchQ, setSearchQ] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [rowMenu, setRowMenu] = useState<string | null>(null);
  const [rangeLabel, setRangeLabel] = useState<"12w" | "24w">("12w");

  useEffect(() => {
    fetch("/api/customers").then((r) => r.json()).then(setData);
  }, []);

  useEffect(() => {
    if (!rowMenu) return;
    const close = () => setRowMenu(null);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [rowMenu]);

  const toggleRow = useCallback((id: string) => {
    setSelected((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  }, []);

  // Hooks must run before any conditional return
  const customers = data?.customers ?? [];
  const filtered = useMemo(() => {
    const s = searchQ.trim().toLowerCase();
    if (!s) return customers;
    return customers.filter(
      (c) =>
        c.name.toLowerCase().includes(s) ||
        c.email.toLowerCase().includes(s) ||
        c.location.toLowerCase().includes(s) ||
        c.tier.toLowerCase().includes(s)
    );
  }, [customers, searchQ]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageClamped = Math.min(page, totalPages);
  const paged = useMemo(
    () => filtered.slice((pageClamped - 1) * PAGE_SIZE, pageClamped * PAGE_SIZE),
    [filtered, pageClamped]
  );
  const rangeStart = filtered.length === 0 ? 0 : (pageClamped - 1) * PAGE_SIZE + 1;
  const rangeEnd = Math.min(pageClamped * PAGE_SIZE, filtered.length);

  useEffect(() => {
    setPage(1);
  }, [searchQ]);

  useEffect(() => {
    setPage((p) => Math.min(p, totalPages));
  }, [totalPages]);

  const exportCustomers = useCallback(() => {
    const blob = new Blob(
      [JSON.stringify({ exportedAt: new Date().toISOString(), customers: filtered }, null, 2)],
      { type: "application/json" }
    );
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "customers-export.json";
    a.click();
    URL.revokeObjectURL(a.href);
    toast("Download started: customers-export.json", "success");
  }, [filtered, toast]);

  if (!data) {
    return (
    <div className="app-layout">
      <Sidebar />
      <div className="app-main" style={{ color: "var(--ink-3)" }}>Loading…</div>
    </div>
    );
  }

  const { kpis, segments, weeklyAcquisition, total: catalogTotal } = data;
  const initials = (name: string) => name.split(" ").map(s => s[0]).join("").slice(0, 2);

  const kpiList = [
    { label: "Total customers", v: kpis.totalCustomers.value.toLocaleString(), delta: `+${kpis.totalCustomers.change}`, hi: true, icon: <Icon.users style={{ width: 18, height: 18 }} /> },
    { label: "New this month", v: kpis.newThisMonth.value.toLocaleString(), delta: `+${kpis.newThisMonth.change}%` },
    { label: "Repeat rate", v: `${kpis.repeatRate.value}%`, delta: `+${kpis.repeatRate.change}%` },
    { label: "Avg lifetime value", v: `$${kpis.avgLifetimeValue.value.toFixed(2)}`, delta: `${kpis.avgLifetimeValue.change}%`, neg: true },
    { label: "Churn risk", v: kpis.churnRisk.value.toLocaleString(), delta: "action", neg: true },
  ];

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="app-main">
        <Topbar title="Customers" crumb="Home / Customers · 12,408 total · +124 this week" />

        {/* KPI row */}
        <div style={{ display: 'flex', gap: 16, flexShrink: 0 }}>
          {kpiList.map((k, i) => (
            <Enter key={i} delay={i * 50} style={{ flex: 1 }}>
            <div
              onClick={i === 4 ? () => toast("Opening churn and winback tools (demo)…", "default") : undefined}
              onKeyDown={i === 4 ? (e) => (e.key === "Enter" || e.key === " ") && toast("Opening churn and winback tools (demo)…", "default") : undefined}
              role={i === 4 ? "button" : undefined}
              tabIndex={i === 4 ? 0 : undefined}
              style={{
              flex: 1, borderRadius: 18, padding: 20,
              background: k.hi ? 'var(--accent-soft)' : 'var(--card)',
              border: k.hi ? '1px solid transparent' : '1px solid var(--line)',
              cursor: i === 4 ? "pointer" : undefined,
            }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'var(--ink-2)', fontSize: 13, fontWeight: 500 }}>
                <span>{k.label}</span>
                {k.icon && (
                  <div style={{ width: 32, height: 32, borderRadius: 10, display: 'grid', placeItems: 'center', background: 'var(--accent)', color: '#fff' }}>
                    {k.icon}
                  </div>
                )}
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 14 }}>
                <span style={{ fontSize: 30, fontWeight: 600, letterSpacing: '-0.03em' }}>{k.v}</span>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 10px',
                  borderRadius: 999, fontSize: 11, fontWeight: 600,
                  background: k.neg ? 'var(--neg-soft)' : 'var(--pos-soft)',
                  color: k.neg ? 'var(--neg)' : 'var(--pos)',
                }}>
                  {!k.neg && <Icon.up style={{ width: 10, height: 10 }} />}
                  {k.neg && k.delta !== "action" && <Icon.down style={{ width: 10, height: 10 }} />}
                  {k.delta}
                </span>
              </div>
              <div style={{ marginTop: 6, fontSize: 11, color: 'var(--ink-3)' }}>
                {i === 0 ? "this week" : i === 1 ? "vs previous month" : i === 2 ? "customers buying >1×" : i === 3 ? "rolling 12-month" : "inactive > 90 days"}
              </div>
            </div>
            </Enter>
          ))}
        </div>

        {/* Second row: acquisition chart + segments */}
        <div style={{ display: 'flex', gap: 16, flexShrink: 0 }}>
          {/* Weekly acquisition chart */}
          <div style={{ flex: 2, background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 18, padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <div>
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em' }}>New customers by week</h3>
                <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 4 }}>12 weeks · organic + paid</div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const next = rangeLabel === "12w" ? "24w" : "12w";
                  setRangeLabel(next);
                  toast(
                    `Chart range: ${next === "12w" ? "Last 12 weeks" : "Last 24 weeks"} (demo; same sample data).`,
                    "default"
                  );
                }}
                style={{
                display: 'inline-flex', alignItems: 'center', gap: 4, padding: '6px 12px',
                borderRadius: 999, background: 'var(--accent)', color: '#fff', fontSize: 11, fontWeight: 600,
                border: 'none', cursor: 'pointer', font: 'inherit',
              }}
              >
                {rangeLabel === "12w" ? "Last 12 weeks" : "Last 24 weeks"} <Icon.chev style={{ width: 12, height: 12, marginLeft: 4 }} />
              </button>
            </div>
            <BarChart width={620} height={180} data={weeklyAcquisition} />
          </div>

          {/* Segments */}
          <div style={{ flex: 1, background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 18, padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em' }}>Segments</h3>
              <button
                type="button"
                onClick={() => toast("Segment actions: save view, export, refresh (demo).", "default")}
                aria-label="Segment actions"
                style={{ background: "none", border: "none", padding: 4, cursor: "pointer" }}
              >
                <Icon.dots style={{ width: 16, height: 16, color: 'var(--ink-3)' }} />
              </button>
            </div>
            {segments.map((s, i) => (
              <div key={i} style={{ padding: '10px 0', borderBottom: i < segments.length - 1 ? '1px solid var(--line-2)' : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <span style={{ width: 8, height: 8, borderRadius: 3, background: s.color }} />
                  <span style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>{s.name}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{s.value.toLocaleString()}</span>
                </div>
                <div style={{ height: 4, borderRadius: 999, background: 'var(--line-2)', overflow: 'hidden' }}>
                  <div style={{ width: `${s.pct}%`, height: '100%', background: s.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Customer directory */}
        <div style={{
          background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 18,
          padding: 0, display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden',
        }}>
          {/* Directory header */}
          <div style={{ display: 'flex', alignItems: 'center', padding: '14px 18px', borderBottom: '1px solid var(--line)', gap: 12 }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600 }}>Customer directory</h3>
            <span style={{ fontSize: 11, color: 'var(--ink-3)' }}>{catalogTotal.toLocaleString()} records</span>
            <div style={{ flex: 1 }} />
            <div style={{
              width: 260, display: 'flex', alignItems: 'center', gap: 10,
              padding: '8px 12px', background: 'var(--card)', border: '1px solid var(--line)',
              borderRadius: 999, color: 'var(--ink-3)', fontSize: 13,
            }}>
              <Icon.search style={{ width: 14, height: 14 }} />
              <input
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
                placeholder="Search by name, email…"
                aria-label="Search customers"
                style={{
                  flex: 1, border: "none", outline: "none", background: "transparent", font: "inherit", color: "var(--ink)", minWidth: 0,
                }}
              />
            </div>
            <button
              type="button"
              onClick={() => toast("Pick a segment: VIP, New, At-risk (demo) — add filters in settings.", "default")}
              style={{
              display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 16px',
              borderRadius: 10, fontSize: 13, fontWeight: 600, border: '1px solid var(--line)',
              background: 'transparent', color: 'var(--ink)', cursor: 'pointer',
            }}
            >
              <Icon.filter style={{ width: 14, height: 14 }} /> Segment
            </button>
            <button
              type="button"
              onClick={exportCustomers}
              style={{
              display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 16px',
              borderRadius: 10, fontSize: 13, fontWeight: 600, border: '1px solid var(--line)',
              background: 'transparent', color: 'var(--ink)', cursor: 'pointer',
            }}
            >
              <Icon.export style={{ width: 14, height: 14 }} /> Export JSON
            </button>
            <button
              type="button"
              onClick={() => toast("Add customer: opens creation form (demo).", "default")}
              style={{
              display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 16px',
              borderRadius: 10, fontSize: 13, fontWeight: 600, border: 'none',
              background: 'var(--accent)', color: '#fff', cursor: 'pointer',
            }}
            >
              <Icon.plus style={{ width: 14, height: 14 }} /> Add customer
            </button>
          </div>

          {/* Table */}
          <div style={{ flex: 1, overflow: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr>
                  {["", "Customer", "Location", "Orders", "Total spent", "Last order", "Tier", "Trend", ""].map((h, i) => (
                    <th key={i} style={{
                      textAlign: 'left', padding: '10px 14px', color: 'var(--ink-3)',
                      fontWeight: 500, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em',
                      background: 'var(--card-2)', borderBottom: '1px solid var(--line)',
                      width: i === 0 || i === 8 ? 36 : undefined,
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paged.map((c) => {
                  const id = rowId(c);
                  const checked = selected.has(id);
                  return (
                    <tr key={id}>
                      <td style={{ padding: '14px', borderBottom: '1px solid var(--line-2)', verticalAlign: 'middle' }}>
                        <button
                          type="button"
                          onClick={() => toggleRow(id)}
                          style={{
                            width: 16, height: 16, borderRadius: 5, display: "inline-grid", placeItems: "center",
                            border: checked ? "none" : "1.5px solid var(--line)",
                            background: checked ? "var(--accent)" : "var(--card)",
                            color: checked ? "#fff" : "transparent",
                            padding: 0, cursor: "pointer",
                          }}
                        >
                          {checked && <Icon.check style={{ width: 10, height: 10 }} />}
                        </button>
                      </td>
                      <td style={{ padding: '14px', borderBottom: '1px solid var(--line-2)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{
                            width: 32, height: 32, borderRadius: '50%', display: 'inline-grid', placeItems: 'center',
                            color: '#fff', fontWeight: 600, fontSize: 12, flexShrink: 0, background: c.color,
                          }}>{initials(c.name)}</div>
                          <div>
                            <div style={{ fontWeight: 600 }}>{c.name}</div>
                            <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>{c.email}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '14px', borderBottom: '1px solid var(--line-2)', color: 'var(--ink-2)' }}>{c.location}</td>
                      <td style={{ padding: '14px', borderBottom: '1px solid var(--line-2)', fontVariantNumeric: 'tabular-nums' }}>{c.orders}</td>
                      <td style={{ padding: '14px', borderBottom: '1px solid var(--line-2)', fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>${c.spent.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                      <td style={{ padding: '14px', borderBottom: '1px solid var(--line-2)', color: 'var(--ink-2)' }}>{c.lastOrder}</td>
                      <td style={{ padding: '14px', borderBottom: '1px solid var(--line-2)' }}>{tierChip(c.tier)}</td>
                      <td style={{ padding: '14px', borderBottom: '1px solid var(--line-2)' }}>
                        <Spark values={c.sparkline} width={80} height={24} color={c.tier === 'VIP' ? 'oklch(55% 0.15 150)' : 'oklch(58% 0.19 275)'} />
                      </td>
                      <td style={{ padding: '14px', borderBottom: '1px solid var(--line-2)', position: "relative" }}>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setRowMenu((x) => (x === id ? null : id));
                          }}
                          style={{ background: "none", border: "none", padding: 4, cursor: "pointer" }}
                          aria-label="Customer actions"
                        >
                          <Icon.dots style={{ width: 16, height: 16, color: 'var(--ink-3)' }} />
                        </button>
                        {rowMenu === id && (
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
                            {(["View profile", "Send email", "Add note"] as const).map((a) => (
                              <button
                                key={a}
                                type="button"
                                onClick={() => {
                                  setRowMenu(null);
                                  toast(`${a}: ${c.name} (demo) — no backend.`);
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

          {/* Pagination */}
          <div style={{
            display: 'flex', alignItems: 'center', padding: '12px 18px',
            borderTop: '1px solid var(--line)', fontSize: 12, color: 'var(--ink-3)',
          }}>
            <span>
              {filtered.length === 0
                ? "No customers match this search."
                : `Showing ${rangeStart}–${rangeEnd} of ${filtered.length} in this view (catalog ${catalogTotal.toLocaleString()})`}
            </span>
            <div style={{ flex: 1 }} />
            <div style={{ display: 'flex', gap: 4, alignItems: "center" }}>
              <button
                type="button"
                disabled={pageClamped <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                style={{ minWidth: 28, height: 28, borderRadius: 8, fontSize: 12, fontWeight: 500, border: "1px solid var(--line)", background: "var(--card)", cursor: pageClamped <= 1 ? "not-allowed" : "pointer" }}
              >
                ‹
              </button>
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((n) => (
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
                    background: pageClamped === n ? "var(--ink)" : "transparent",
                    color: pageClamped === n ? "#fff" : "var(--ink-2)",
                    cursor: "pointer",
                  }}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                disabled={pageClamped >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                style={{ minWidth: 28, height: 28, borderRadius: 8, fontSize: 12, fontWeight: 500, border: "1px solid var(--line)", background: "var(--card)", cursor: pageClamped >= totalPages ? "not-allowed" : "pointer" }}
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
