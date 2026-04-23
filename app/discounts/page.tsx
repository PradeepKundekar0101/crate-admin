"use client";

import { useEffect, useState } from "react";
import { Sidebar } from "../components/sidebar";
import { Topbar } from "../components/topbar";
import { Icon } from "../components/icons";
import { Enter, CountUp } from "../components/enter";
import { Spark } from "../components/charts";
import { useAppToast } from "../components/app-toast";

interface Code {
  code: string;
  type: "percent" | "fixed";
  value: number;
  uses: number;
  cap: number;
  expires: string;
  status: "active" | "paused";
}

interface DiscountsData {
  codes: Code[];
  kpis: { active: number; redemptions: number; saved: number; scheduled: number };
  total: number;
}

const typeLabel = (c: Code) => (c.type === "percent" ? `${c.value}% off` : c.value > 0 ? `$${c.value} off` : "Free shipping");

export default function DiscountsPage() {
  const toast = useAppToast();
  const [data, setData] = useState<DiscountsData | null>(null);

  useEffect(() => {
    fetch("/api/discounts").then((r) => r.json()).then(setData);
  }, []);

  if (!data) {
    return (
      <div className="app-layout">
        <Sidebar />
        <div className="app-main" style={{ color: "var(--ink-3)" }}>Loading…</div>
      </div>
    );
  }

  const { codes, kpis } = data;
  const kpiList = [
    { label: "Active rules", v: kpis.active, sub: "running now", hi: true, icon: <Icon.discounts style={{ width: 18, height: 18 }} /> },
    { label: "Redemptions (30d)", v: kpis.redemptions, sub: "checkouts", icon: <Icon.cart style={{ width: 18, height: 18 }} /> },
    { label: "Est. saved", v: kpis.saved, sub: "to customers", money: true, icon: <Icon.dollar style={{ width: 18, height: 18 }} /> },
    { label: "Scheduled", v: kpis.scheduled, sub: "upcoming campaigns", icon: <Icon.reports style={{ width: 18, height: 18 }} /> },
  ];

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="app-main">
        <Topbar title="Discounts" crumb="Home / Promotions · Codes and automatic rules" />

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
                <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 12, fontSize: 24, fontWeight: 600, letterSpacing: "-0.02em" }}>
                  {k.money ? (
                    <CountUp value={k.v} duration={800} formatter={(n) => `$${Math.round(n).toLocaleString()}`} />
                  ) : (
                    <CountUp value={k.v} duration={800} formatter={(n) => Math.round(n).toLocaleString()} />
                  )}
                </div>
                <div style={{ marginTop: 4, fontSize: 11, color: "var(--ink-3)" }}>{k.sub}</div>
                {i === 0 && <div style={{ marginTop: 8 }}><Spark values={[8, 12, 10, 18, 20, 24, 22, 30]} color="oklch(58% 0.19 275)" width={200} height={28} /></div>}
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
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--ink-2)" }}>Discount codes</div>
            <div style={{ flex: 1 }} />
            <button
              type="button"
              onClick={() => {
                const b = new Blob([JSON.stringify({ codes: data?.codes, at: new Date().toISOString() }, null, 2)], { type: "application/json" });
                const a = document.createElement("a");
                a.href = URL.createObjectURL(b);
                a.download = "discounts-export.json";
                a.click();
                URL.revokeObjectURL(a.href);
                toast("Download: discounts-export.json", "success");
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
                background: "transparent",
                color: "var(--ink)",
                cursor: "pointer",
              }}
            >
              <Icon.export style={{ width: 14, height: 14 }} /> Export
            </button>
            <button
              type="button"
              onClick={() => toast("New discount: builder opens in a full flow (demo).", "success")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 16px",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 600,
                border: "none",
                background: "var(--accent)",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              <Icon.plus style={{ width: 14, height: 14 }} /> New code
            </button>
          </div>

          <div style={{ flex: 1, overflow: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr>
                  {["Code", "Type", "Uses", "Max", "Expires", "Status", ""].map((h) => (
                    <th
                      key={h}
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
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {codes.map((c) => (
                  <tr key={c.code}>
                    <td style={{ padding: "14px", borderBottom: "1px solid var(--line-2)", fontWeight: 600, fontFamily: "var(--font-geist-mono), ui-monospace, monospace" }}>{c.code}</td>
                    <td style={{ padding: "14px", borderBottom: "1px solid var(--line-2)", color: "var(--ink-2)" }}>{typeLabel(c)}</td>
                    <td style={{ padding: "14px", borderBottom: "1px solid var(--line-2)", fontVariantNumeric: "tabular-nums" }}>{c.uses.toLocaleString()}</td>
                    <td style={{ padding: "14px", borderBottom: "1px solid var(--line-2)", fontVariantNumeric: "tabular-nums" }}>{c.cap.toLocaleString()}</td>
                    <td style={{ padding: "14px", borderBottom: "1px solid var(--line-2)", color: "var(--ink-2)" }}>{c.expires}</td>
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
                          background: c.status === "active" ? "var(--pos-soft)" : "var(--line-2)",
                          color: c.status === "active" ? "var(--pos)" : "var(--ink-2)",
                        }}
                      >
                        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "currentColor" }} />
                        {c.status === "active" ? "Active" : "Paused"}
                      </span>
                    </td>
                    <td style={{ padding: "14px", borderBottom: "1px solid var(--line-2)" }}>
                      <button
                        type="button"
                        onClick={() => toast(`Code ${c.code}: edit · schedule · copy link`)}
                        style={{ background: "none", border: "none", padding: 4, cursor: "pointer" }}
                        aria-label="Discount actions"
                      >
                        <Icon.dots style={{ width: 16, height: 16, color: "var(--ink-3)" }} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
