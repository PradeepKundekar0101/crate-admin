"use client";

import { useCallback, useRef, useState } from "react";
import { Sidebar } from "../components/sidebar";
import { Topbar } from "../components/topbar";
import { Enter } from "../components/enter";
import { useAppToast } from "../components/app-toast";

function Row({ label, desc, children }: { label: string; desc: string; children: React.ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        padding: "16px 0",
        borderBottom: "1px solid var(--line-2)",
      }}
    >
      <div>
        <div style={{ fontWeight: 600, fontSize: 14 }}>{label}</div>
        <div style={{ fontSize: 12, color: "var(--ink-2)", marginTop: 4 }}>{desc}</div>
      </div>
      {children}
    </div>
  );
}

function Toggle({ on, onClick, "aria-label": ariaLabel }: { on: boolean; onClick: () => void; "aria-label": string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={ariaLabel}
      onClick={onClick}
      style={{
        width: 40,
        height: 22,
        borderRadius: 999,
        background: on ? "var(--accent)" : "var(--line-2)",
        position: "relative",
        display: "inline-block",
        flexShrink: 0,
        border: "none",
        padding: 0,
        cursor: "pointer",
        transition: "background 0.2s",
      }}
    >
      <span
        style={{
          position: "absolute",
          top: 2,
          left: on ? 20 : 2,
          width: 18,
          height: 18,
          borderRadius: "50%",
          background: "#fff",
          boxShadow: "0 1px 2px rgba(0,0,0,0.12)",
          transition: "left 0.2s",
        }}
      />
    </button>
  );
}

const CURRENCIES = ["USD", "EUR", "GBP", "JPY", "INR"] as const;
const TIMEZONES = [
  { v: "America/Los_Angeles", label: "America/Los_Angeles" },
  { v: "America/New_York", label: "America/New_York" },
  { v: "Europe/London", label: "Europe/London" },
  { v: "Asia/Tokyo", label: "Asia/Tokyo" },
] as const;

type Form = {
  storeName: string;
  currency: (typeof CURRENCIES)[number];
  timeZone: (typeof TIMEZONES)[number]["v"];
  nLow: string;
  nEmail: string;
  lowStockEnabled: boolean;
  orderDigest: boolean;
  payoutNotices: boolean;
};

export default function SettingsPage() {
  const toast = useAppToast();
  const baseline = useRef<Form>({
    storeName: "Crate Portland",
    currency: "USD",
    timeZone: "America/Los_Angeles",
    nLow: "12",
    nEmail: "marisol@crate.shop",
    lowStockEnabled: true,
    orderDigest: true,
    payoutNotices: false,
  });

  const [storeName, setStoreName] = useState("Crate Portland");
  const [currency, setCurrency] = useState<Form["currency"]>("USD");
  const [timeZone, setTimeZone] = useState<Form["timeZone"]>("America/Los_Angeles");
  const [nLow, setNLow] = useState("12");
  const [nEmail, setNEmail] = useState("marisol@crate.shop");
  const [lowStockEnabled, setLowStockEnabled] = useState(true);
  const [orderDigest, setOrderDigest] = useState(true);
  const [payoutNotices, setPayoutNotices] = useState(false);

  const reset = useCallback(() => {
    const b = baseline.current;
    setStoreName(b.storeName);
    setCurrency(b.currency);
    setTimeZone(b.timeZone);
    setNLow(b.nLow);
    setNEmail(b.nEmail);
    setLowStockEnabled(b.lowStockEnabled);
    setOrderDigest(b.orderDigest);
    setPayoutNotices(b.payoutNotices);
    toast("Reverted to last saved values.", "default");
  }, [toast]);

  const save = useCallback(() => {
    baseline.current = {
      storeName,
      currency,
      timeZone,
      nLow,
      nEmail,
      lowStockEnabled,
      orderDigest,
      payoutNotices,
    };
    toast("Settings saved. Changes apply on your next session.", "success");
  }, [storeName, currency, timeZone, nLow, nEmail, lowStockEnabled, orderDigest, payoutNotices, toast]);

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="app-main app-main--scroll" style={{ maxWidth: 880, width: "100%", alignSelf: "center" }}>
        <Topbar title="Settings" crumb="Home / Store settings · Unsaved until you save" />

        <Enter>
          <div
            style={{
              background: "var(--card)",
              border: "1px solid var(--line)",
              borderRadius: 18,
              padding: "6px 20px 20px",
            }}
          >
            <div style={{ fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink-3)", padding: "12px 0" }}>Store</div>
            <Row label="Store name" desc="Shown in receipts and the checkout header.">
              <input
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                style={{
                  padding: "10px 12px",
                  borderRadius: 10,
                  border: "1px solid var(--line)",
                  background: "var(--card-2)",
                  fontSize: 13,
                  width: 220,
                  textAlign: "right",
                }}
              />
            </Row>
            <Row label="Default currency" desc="Set once — changing it affects reporting windows.">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as Form["currency"])}
                aria-label="Default currency"
                style={{
                  padding: "8px 12px",
                  borderRadius: 10,
                  border: "1px solid var(--line)",
                  background: "var(--card-2)",
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                {CURRENCIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </Row>
            <Row label="Time zone" desc="Schedules, exports, and report cutoffs.">
              <select
                value={timeZone}
                onChange={(e) => setTimeZone(e.target.value as Form["timeZone"])}
                aria-label="Time zone"
                style={{
                  padding: "8px 12px",
                  borderRadius: 10,
                  border: "1px solid var(--line)",
                  background: "var(--card-2)",
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                {TIMEZONES.map((tz) => (
                  <option key={tz.v} value={tz.v}>
                    {tz.label}
                  </option>
                ))}
              </select>
            </Row>
          </div>
        </Enter>

        <Enter delay={80}>
          <div
            style={{
              background: "var(--card)",
              border: "1px solid var(--line)",
              borderRadius: 18,
              padding: "6px 20px 20px",
            }}
          >
            <div style={{ fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink-3)", padding: "12px 0" }}>Notifications</div>
            <Row label="Low-stock alerts" desc="Email and Slack when a variant crosses the floor.">
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <input
                  value={nLow}
                  onChange={(e) => setNLow(e.target.value)}
                  style={{
                    width: 48,
                    padding: "6px 8px",
                    borderRadius: 8,
                    border: "1px solid var(--line)",
                    fontSize: 13,
                    textAlign: "right",
                    fontVariantNumeric: "tabular-nums",
                  }}
                />
                <Toggle on={lowStockEnabled} onClick={() => setLowStockEnabled((v) => !v)} aria-label="Low-stock alerts" />
              </div>
            </Row>
            <Row label="Order digest" desc="Daily roll-up to your work email.">
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <input
                  value={nEmail}
                  onChange={(e) => setNEmail(e.target.value)}
                  style={{
                    padding: "8px 10px",
                    borderRadius: 8,
                    border: "1px solid var(--line)",
                    fontSize: 12,
                    width: 200,
                    textAlign: "right",
                  }}
                />
                <Toggle on={orderDigest} onClick={() => setOrderDigest((v) => !v)} aria-label="Order digest" />
              </div>
            </Row>
            <Row label="Payout transfer notices" desc="From Stripe to your bank account.">
              <Toggle on={payoutNotices} onClick={() => setPayoutNotices((v) => !v)} aria-label="Payout transfer notices" />
            </Row>
          </div>
        </Enter>

        <Enter delay={150}>
          <div
            style={{
              display: "flex",
              gap: 10,
              justifyContent: "flex-end",
            }}
          >
            <button
              type="button"
              onClick={reset}
              style={{
                padding: "10px 18px",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 600,
                border: "1px solid var(--line)",
                background: "var(--card)",
                cursor: "pointer",
              }}
            >
              Reset
            </button>
            <button
              type="button"
              onClick={save}
              style={{
                padding: "10px 18px",
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 600,
                border: "none",
                background: "var(--accent)",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              Save changes
            </button>
          </div>
        </Enter>
      </div>
    </div>
  );
}
