"use client";

import { useEffect, useState } from "react";
import { Sidebar } from "../components/sidebar";
import { Topbar } from "../components/topbar";
import { Icon } from "../components/icons";
import { Enter, CountUp } from "../components/enter";
import { BarChart, Spark } from "../components/charts";
import { useAppToast } from "../components/app-toast";

const RANGE_LABELS = ["Last 7 days", "Last 30 days", "Last quarter"] as const;

interface ReportsData {
  kpis: { revenue: number; orders: number; aov: number; conversion: number };
  weekly: { label: string; value: number }[];
  spark: number[];
  templates: { id: string; name: string; desc: string; lastRun: string }[];
}

export default function ReportsPage() {
  const toast = useAppToast();
  const [data, setData] = useState<ReportsData | null>(null);
  const [rangeIdx, setRangeIdx] = useState(0);

  useEffect(() => {
    fetch("/api/reports").then((r) => r.json()).then(setData);
  }, []);

  if (!data) {
    return (
      <div className="app-layout">
        <Sidebar />
        <div className="app-main" style={{ color: "var(--ink-3)" }}>Loading…</div>
      </div>
    );
  }

  const { kpis, weekly, spark, templates } = data;
  const kpiList = [
    { label: "7-day revenue", fmt: (n: number) => `$${Math.round(n).toLocaleString()}`, v: kpis.revenue, hi: true, icon: <Icon.dollar style={{ width: 18, height: 18 }} /> },
    { label: "Orders", fmt: (n: number) => Math.round(n).toLocaleString(), v: kpis.orders, icon: <Icon.cart style={{ width: 18, height: 18 }} /> },
    { label: "Avg order", fmt: (n: number) => `$${n.toFixed(2)}`, v: kpis.aov, icon: <Icon.dots style={{ width: 16, height: 16 }} /> },
    { label: "Conversion", fmt: (n: number) => `${n.toFixed(1)}%`, v: kpis.conversion, icon: <Icon.reports style={{ width: 18, height: 18 }} /> },
  ];

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="app-main">
        <Topbar title="Reports" crumb="Home / Analytics · Exports and scheduled delivery" />

        <div style={{ display: "flex", gap: 16, flexShrink: 0, flexWrap: "wrap" }}>
          {kpiList.map((k, i) => (
            <Enter key={k.label} delay={i * 50} style={{ flex: "1 1 180px", minWidth: 160 }}>
              <div
                style={{
                  borderRadius: 18,
                  padding: 20,
                  background: k.hi ? "var(--accent-soft)" : "var(--card)",
                  border: k.hi ? "1px solid transparent" : "1px solid var(--line)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", color: "var(--ink-2)", fontSize: 13, fontWeight: 500 }}>
                  <span>{k.label}</span>
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 10,
                      display: "grid",
                      placeItems: "center",
                      background: k.hi ? "var(--accent)" : "var(--card-2)",
                      color: k.hi ? "#fff" : "var(--ink-2)",
                      border: k.hi ? "none" : "1px solid var(--line)",
                    }}
                  >
                    {k.icon}
                  </div>
                </div>
                <div style={{ marginTop: 12, fontSize: 26, fontWeight: 600, letterSpacing: "-0.02em" }}>
                  <CountUp value={k.v} duration={900} formatter={k.fmt} />
                </div>
                {i === 0 && <div style={{ marginTop: 8 }}><Spark values={spark} width={200} height={30} /></div>}
              </div>
            </Enter>
          ))}
        </div>

        <div style={{ display: "flex", gap: 16, flex: 1, minHeight: 0 }}>
          <Enter delay={200} style={{ flex: 2, minWidth: 0, display: "flex", flexDirection: "column" }}>
            <div
              style={{
                background: "var(--card)",
                border: "1px solid var(--line)",
                borderRadius: 18,
                padding: 20,
                flex: 1,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, letterSpacing: "-0.01em" }}>Orders ({RANGE_LABELS[rangeIdx].toLowerCase()})</h3>
                <button
                  type="button"
                  onClick={() => {
                    setRangeIdx((i) => {
                      const n = (i + 1) % RANGE_LABELS.length;
                      queueMicrotask(() => toast(`Chart: ${RANGE_LABELS[n]}`));
                      return n;
                    });
                  }}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    padding: "6px 12px",
                    borderRadius: 999,
                    background: "var(--accent)",
                    color: "#fff",
                    fontSize: 11,
                    fontWeight: 600,
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  {RANGE_LABELS[rangeIdx]} <Icon.chev style={{ width: 12, height: 12, marginLeft: 4 }} />
                </button>
              </div>
              <div style={{ flex: 1, display: "grid", placeItems: "center" }}>
                <BarChart width={520} height={200} data={weekly.map((w) => ({ label: w.label, value: w.value, hi: w.value >= 60 }))} />
              </div>
            </div>
          </Enter>

          <Enter delay={260} style={{ flex: 1, minWidth: 280, display: "flex", flexDirection: "column" }}>
            <div
              style={{
                background: "var(--card)",
                border: "1px solid var(--line)",
                borderRadius: 18,
                padding: 20,
                flex: 1,
              }}
            >
              <h3 style={{ margin: "0 0 12px", fontSize: 15, fontWeight: 600, letterSpacing: "-0.01em" }}>Report library</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {templates.map((t) => (
                  <div
                    key={t.id}
                    style={{
                      padding: "12px 14px",
                      borderRadius: 12,
                      background: "var(--card-2)",
                      border: "1px solid var(--line-2)",
                    }}
                  >
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: "var(--ink-2)", marginTop: 4, lineHeight: 1.45 }}>{t.desc}</div>
                    <div style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 8 }}>{t.lastRun}</div>
                    <button
                      type="button"
                      onClick={() => toast(`Running “${t.name}”… You’ll get an email when the CSV is ready.`, "success")}
                      style={{ marginTop: 8, fontSize: 12, color: "var(--accent-ink)", fontWeight: 600, cursor: "pointer", background: "none", border: "none", padding: 0, font: "inherit" }}
                    >
                      Run now →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </Enter>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "12px 16px",
            background: "var(--card-2)",
            border: "1px solid var(--line)",
            borderRadius: 12,
            fontSize: 12,
            color: "var(--ink-2)",
          }}
        >
          <Icon.export style={{ width: 16, height: 16, color: "var(--ink-3)" }} />
          Scheduled exports: <strong>Weekly P&amp;L</strong> to finance@crate.shop (Mon 7:00 AM) ·
          <button
            type="button"
            onClick={() => toast("Scheduled jobs: add recipients, change cadence, or pause. (demo)", "default")}
            style={{ color: "var(--accent-ink)", fontWeight: 600, cursor: "pointer", background: "none", border: "none", font: "inherit", padding: 0 }}
          >
            Manage
          </button>
        </div>
      </div>
    </div>
  );
}
