"use client";

import { useCallback, useEffect, useState } from "react";
import { Sidebar } from "../components/sidebar";
import { Topbar } from "../components/topbar";
import { Enter } from "../components/enter";
import { useAppToast } from "../components/app-toast";
import { IntegrationLogo } from "../components/integration-logos";

interface Integ {
  id: string;
  name: string;
  desc: string;
  status: "connected" | "available";
  icon: string;
}

interface IntegData {
  items: Integ[];
}

const badge = (o: { label: string; bg: string; c: string }) => (
  <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 999, background: o.bg, color: o.c }}>{o.label}</span>
);

export default function IntegrationsPage() {
  const toast = useAppToast();
  const [data, setData] = useState<IntegData | null>(null);
  const [statusById, setStatusById] = useState<Record<string, "connected" | "available">>({});

  useEffect(() => {
    fetch("/api/integrations")
      .then((r) => r.json())
      .then((d: IntegData) => {
        setData(d);
        setStatusById(Object.fromEntries(d.items.map((it) => [it.id, it.status])) as Record<string, "connected" | "available">);
      });
  }, []);

  const onPrimary = useCallback(
    (it: Integ) => {
      const s = statusById[it.id] ?? it.status;
      if (s === "available") {
        setStatusById((prev) => ({ ...prev, [it.id]: "connected" }));
        toast(`Connected to ${it.name}. Finish setup in the drawer (demo).`, "success");
        return;
      }
      toast(`Opening configuration for ${it.name}… (demo)`, "default");
    },
    [statusById, toast]
  );

  if (!data) {
    return (
      <div className="app-layout">
        <Sidebar />
        <div className="app-main" style={{ color: "var(--ink-3)" }}>Loading…</div>
      </div>
    );
  }

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="app-main">
        <Topbar title="Integrations" crumb="Home / Connect · Apps and data sources" />

        <Enter>
          <div
            style={{
              padding: "16px 18px",
              background: "var(--accent-softer)",
              border: "1px dashed var(--accent)",
              borderRadius: 14,
              fontSize: 13,
              color: "var(--ink-2)",
              lineHeight: 1.5,
            }}
            >
            <strong style={{ color: "var(--accent-ink)" }}>Webhooks &amp; API keys</strong> are available on the Pro plan. Contact success@crate.shop to enable custom endpoints and signed payloads.
          </div>
        </Enter>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: 16,
          }}
        >
          {data.items.map((it, i) => {
            const s = statusById[it.id] ?? it.status;
            return (
            <Enter key={it.id} delay={i * 70}>
              <div
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--line)",
                  borderRadius: 18,
                  padding: 18,
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  minHeight: 150,
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <IntegrationLogo id={it.id} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                      <span style={{ fontWeight: 600, fontSize: 15 }}>{it.name}</span>
                      {s === "connected"
                        ? badge({ label: "Connected", bg: "var(--pos-soft)", c: "var(--pos)" })
                        : badge({ label: "Available", bg: "var(--line-2)", c: "var(--ink-2)" })}
                    </div>
                    <p style={{ margin: "8px 0 0", fontSize: 12, color: "var(--ink-2)", lineHeight: 1.5 }}>{it.desc}</p>
                  </div>
                </div>
                <div style={{ marginTop: "auto", display: "flex", justifyContent: "flex-end" }}>
                  <button
                    type="button"
                    onClick={() => onPrimary(it)}
                    style={{
                      padding: "8px 14px",
                      borderRadius: 10,
                      fontSize: 12,
                      fontWeight: 600,
                      background: s === "connected" ? "var(--card-2)" : "var(--accent)",
                      color: s === "connected" ? "var(--ink-2)" : "#fff",
                      cursor: "pointer",
                      border: s === "connected" ? "1px solid var(--line)" : "none",
                    }}
                  >
                    {s === "connected" ? "Configure" : "Connect"}
                  </button>
                </div>
              </div>
            </Enter>
            );
          })}
        </div>
      </div>
    </div>
  );
}
