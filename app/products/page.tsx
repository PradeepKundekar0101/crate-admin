"use client";

import { useEffect, useState } from "react";
import { Sidebar } from "../components/sidebar";
import { Topbar } from "../components/topbar";
import { Icon } from "../components/icons";
import { Enter, CountUp } from "../components/enter";
import { Spark } from "../components/charts";
import { useAppToast } from "../components/app-toast";

interface Product {
  sku: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: "in_stock" | "low" | "out";
  imageColor: string;
}

interface ProductsData {
  products: Product[];
  kpis: { total: number; active: number; lowStock: number; newThisWeek: number };
  total: number;
}

const statusChip = (s: Product["status"]) => {
  const map: Record<typeof s, { label: string; bg: string; c: string }> = {
    in_stock: { label: "In stock", bg: "var(--pos-soft)", c: "var(--pos)" },
    low: { label: "Low", bg: "oklch(95% 0.05 80)", c: "oklch(55% 0.16 60)" },
    out: { label: "Out", bg: "var(--neg-soft)", c: "var(--neg)" },
  };
  const o = map[s];
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "3px 9px", borderRadius: 999, fontSize: 11, fontWeight: 600, background: o.bg, color: o.c }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: "currentColor" }} />
      {o.label}
    </span>
  );
};

export default function ProductsPage() {
  const toast = useAppToast();
  const [data, setData] = useState<ProductsData | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);

  useEffect(() => {
    fetch("/api/products").then((r) => r.json()).then(setData);
  }, []);

  if (!data) {
    return (
      <div className="app-layout">
        <Sidebar />
        <div className="app-main" style={{ color: "var(--ink-3)" }}>Loading…</div>
      </div>
    );
  }

  const { products, kpis } = data;
  const kpiList = [
    { label: "Active SKUs", v: kpis.active, sub: "of live catalog", hi: true, icon: <Icon.products style={{ width: 18, height: 18 }} /> },
    { label: "New this week", v: kpis.newThisWeek, sub: "drafts published", icon: <Icon.plus style={{ width: 18, height: 18 }} /> },
    { label: "Low stock", v: kpis.lowStock, sub: "need reorder", icon: <Icon.dots style={{ width: 18, height: 18 }} /> },
    { label: "Total products", v: kpis.total, sub: "including variants", icon: <Icon.dollar style={{ width: 18, height: 18 }} /> },
  ];
  const initials = (name: string) => name.split(" ").map((s) => s[0]).join("").slice(0, 2);

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="app-main">
        <Topbar title="Products" crumb="Home / Catalog · 1,284 SKUs" />

        <div style={{ display: "flex", gap: 16, flexShrink: 0, flexWrap: "wrap" }}>
          {kpiList.map((k, i) => (
            <Enter key={k.label} delay={i * 55} style={{ flex: "1 1 180px", minWidth: 160 }}>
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
                <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 12 }}>
                  <CountUp value={k.v} duration={800} formatter={(n) => Math.round(n).toLocaleString()} style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.02em" }} />
                </div>
                <div style={{ marginTop: 4, fontSize: 11, color: "var(--ink-3)" }}>{k.sub}</div>
                {i === 0 && <div style={{ marginTop: 8 }}><Spark values={[12, 18, 14, 22, 20, 28, 30, 26]} width={200} height={28} /></div>}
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
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--ink-2)" }}>Catalog</div>
            <div style={{ flex: 1 }} />
            <button
              type="button"
              onClick={() => {
                setFilterOpen((f) => !f);
                toast(filterOpen ? "Filters hidden." : "Filter by: category, stock, status. (demo UI)");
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
              <Icon.filter style={{ width: 14, height: 14 }} /> Filter
            </button>
            <button
              type="button"
              onClick={() => {
                const json = JSON.stringify({ products: data?.products, exportedAt: new Date().toISOString() }, null, 2);
                const a = document.createElement("a");
                a.href = URL.createObjectURL(new Blob([json], { type: "application/json" }));
                a.download = "products-export.json";
                a.click();
                URL.revokeObjectURL(a.href);
                toast("Download: products-export.json", "success");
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
              onClick={() => toast("New product: editor opens in a real integration.", "success")}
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
              <Icon.plus style={{ width: 14, height: 14 }} /> New product
            </button>
          </div>
          {filterOpen && (
            <div style={{ padding: "8px 18px 12px", borderBottom: "1px solid var(--line)", display: "flex", gap: 12, flexWrap: "wrap", background: "var(--card-2)" }}>
              <label style={{ fontSize: 12, display: "flex", alignItems: "center", gap: 6 }}>
                Category
                <select
                  onChange={() => toast("Category filter updated (client demo).")}
                  style={{ padding: 6, borderRadius: 8, border: "1px solid var(--line)" }}
                >
                  <option>All</option>
                  <option>Apparel</option>
                  <option>Home</option>
                </select>
              </label>
            </div>
          )}

          <div style={{ flex: 1, overflow: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr>
                  {["Product", "SKU", "Category", "Price", "Stock", "Status", ""].map((h, j) => (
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
                {products.map((p, i) => (
                  <tr key={p.sku}>
                    <td style={{ padding: "14px", borderBottom: "1px solid var(--line-2)" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div
                          style={{
                            width: 40,
                            height: 40,
                            borderRadius: 10,
                            background: p.imageColor,
                            display: "grid",
                            placeItems: "center",
                            color: "#fff",
                            fontSize: 12,
                            fontWeight: 700,
                            flexShrink: 0,
                          }}
                        >
                          {initials(p.name)}
                        </div>
                        <div>
                          <div style={{ fontWeight: 600 }}>{p.name}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "14px", borderBottom: "1px solid var(--line-2)", fontVariantNumeric: "tabular-nums", color: "var(--ink-2)" }}>{p.sku}</td>
                    <td style={{ padding: "14px", borderBottom: "1px solid var(--line-2)", color: "var(--ink-2)" }}>{p.category}</td>
                    <td style={{ padding: "14px", borderBottom: "1px solid var(--line-2)", fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>${p.price.toFixed(2)}</td>
                    <td style={{ padding: "14px", borderBottom: "1px solid var(--line-2)", fontVariantNumeric: "tabular-nums" }}>{p.stock}</td>
                    <td style={{ padding: "14px", borderBottom: "1px solid var(--line-2)" }}>{statusChip(p.status)}</td>
                    <td style={{ padding: "14px", borderBottom: "1px solid var(--line-2)" }}>
                      <button
                        type="button"
                        onClick={() => toast(`SKU ${p.sku}: edit · duplicate · archive`)}
                        style={{ background: "none", border: "none", padding: 4, cursor: "pointer" }}
                        aria-label="Product actions"
                      >
                        <Icon.dots style={{ width: 16, height: 16, color: "var(--ink-3)" }} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "12px 18px",
              borderTop: "1px solid var(--line)",
              fontSize: 12,
              color: "var(--ink-3)",
            }}
          >
            <span>Showing {products.length} of {kpis.total.toLocaleString()} products</span>
            <div style={{ flex: 1 }} />
          </div>
        </div>
      </div>
    </div>
  );
}
