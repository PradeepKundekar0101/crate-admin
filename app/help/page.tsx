"use client";

import { useMemo, useState } from "react";
import { Sidebar } from "../components/sidebar";
import { Topbar } from "../components/topbar";
import { Icon } from "../components/icons";
import { Enter } from "../components/enter";
import { useAppToast } from "../components/app-toast";

const articles = [
  { id: "1", title: "Getting started with Crate Admin", sub: "Navigation, search, and keyboard shortcuts", tag: "Basics" },
  { id: "2", title: "Orders: fulfillment and partial refunds", sub: "Capture, ship, and handle edge cases", tag: "Orders" },
  { id: "3", title: "Importing a product catalog", sub: "CSV, Shopify sync, and image hosting", tag: "Catalog" },
  { id: "4", title: "Tax and regional pricing", sub: "Nexus, VAT ID, and display rules", tag: "Finance" },
  { id: "5", title: "Inviting team members and SSO", sub: "Roles, Okta, and session policies", tag: "Security" },
  { id: "6", title: "Webhooks and API health", sub: "Retries, signing, and monitoring", tag: "Developers" },
];

export default function HelpPage() {
  const toast = useAppToast();
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return articles;
    return articles.filter((a) => a.title.toLowerCase().includes(s) || a.sub.toLowerCase().includes(s) || a.tag.toLowerCase().includes(s));
  }, [q]);

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="app-main">
        <Topbar title="Help Center" crumb="Home / Support · Search docs and guides" />

        <Enter>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "12px 16px",
              maxWidth: 520,
              background: "var(--card)",
              border: "1px solid var(--line)",
              borderRadius: 12,
            }}
          >
            <Icon.search style={{ width: 16, height: 16, color: "var(--ink-3)" }} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search help articles, API, and status…"
              aria-label="Search help"
              style={{
                flex: 1,
                border: "none",
                outline: "none",
                background: "transparent",
                fontSize: 14,
                color: "var(--ink)",
                fontFamily: "inherit",
              }}
            />
            {q && (
              <button type="button" onClick={() => setQ("")} style={{ fontSize: 11, color: "var(--accent-ink)", fontWeight: 600, background: "none", border: "none", cursor: "pointer" }}>
                Clear
              </button>
            )}
          </div>
        </Enter>

        {filtered.length === 0 && <div style={{ fontSize: 13, color: "var(--ink-3)" }}>No articles match “{q}”. Try another term.</div>}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: 16,
          }}
        >
          {filtered.map((a, i) => (
            <Enter key={a.id} delay={i * 55}>
              <button
                type="button"
                onClick={() => toast(`Opening “${a.title}” (demo — full article is your CMS).`, "success")}
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--line)",
                  borderRadius: 18,
                  padding: 18,
                  cursor: "pointer",
                  textAlign: "left",
                  font: "inherit",
                  color: "inherit",
                }}
              >
                <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--ink-3)", fontWeight: 600 }}>{a.tag}</div>
                <div style={{ fontWeight: 600, fontSize: 15, marginTop: 8, letterSpacing: "-0.01em" }}>{a.title}</div>
                <div style={{ fontSize: 12, color: "var(--ink-2)", marginTop: 6, lineHeight: 1.5 }}>{a.sub}</div>
                <div style={{ marginTop: 12, fontSize: 12, color: "var(--accent-ink)", fontWeight: 600 }}>Read article →</div>
              </button>
            </Enter>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
            padding: "14px 16px",
            background: "var(--card-2)",
            border: "1px solid var(--line)",
            borderRadius: 12,
            fontSize: 12,
            color: "var(--ink-2)",
            alignItems: "center",
          }}
        >
          <Icon.chat style={{ width: 16, height: 16, color: "var(--ink-3)" }} />
          Need a human? Live chat: <strong>6am–6pm PT</strong> ·
          <button
            type="button"
            onClick={() => toast("You’re #2 in queue. Est. wait 1m 20s. (demo)")}
            style={{ color: "var(--accent-ink)", fontWeight: 600, cursor: "pointer", background: "none", border: "none", font: "inherit", padding: 0 }}
          >
            Open chat
          </button>
        </div>
      </div>
    </div>
  );
}
