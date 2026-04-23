"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "./icons";
import { useAppToast } from "./app-toast";
import { useShell } from "./shell-context";

interface TopbarProps {
  title: string;
  crumb?: string;
  children?: React.ReactNode;
}

const QUICK: { href: string; label: string; k: string }[] = [
  { href: "/dashboard", label: "Dashboard", k: "d" },
  { href: "/orders", label: "Orders", k: "o" },
  { href: "/products", label: "Products", k: "p" },
  { href: "/customers", label: "Customers", k: "c" },
  { href: "/reports", label: "Reports", k: "r" },
  { href: "/discounts", label: "Discounts", k: "i" },
  { href: "/settings", label: "Settings", k: "s" },
];

export function Topbar({ title, crumb, children }: TopbarProps) {
  const router = useRouter();
  const toast = useAppToast();
  const { isNarrow, setMobileOpen } = useShell();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const accountRef = useRef<HTMLDetailsElement | null>(null);

  const filtered = q.trim()
    ? QUICK.filter((x) => x.label.toLowerCase().includes(q.toLowerCase()) || x.href.includes(q))
    : QUICK;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(true);
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  const onPick = useCallback(
    (href: string) => {
      setOpen(false);
      setQ("");
      router.push(href);
    },
    [router]
  );

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        flexShrink: 0,
        flexWrap: "wrap",
        rowGap: 10,
        minWidth: 0,
        width: "100%",
      }}
    >
      {isNarrow && (
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          style={{
            width: 42,
            height: 42,
            borderRadius: 12,
            background: "var(--card)",
            border: "1px solid var(--line)",
            display: "grid",
            placeItems: "center",
            color: "var(--ink)",
            cursor: "pointer",
            flexShrink: 0,
          }}
        >
          <Icon.menu />
        </button>
      )}
      <div style={{ minWidth: 0, flex: isNarrow ? "1 1 200px" : "0 1 auto" }}>
        <h1 style={{ margin: 0, fontSize: isNarrow ? 22 : 26, fontWeight: 600, letterSpacing: "-0.02em" }}>{title}</h1>
        {crumb && (
          <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 2, lineHeight: 1.35 }}>{crumb}</div>
        )}
      </div>
      {children}
      <div ref={wrapRef} style={{ marginLeft: isNarrow ? 0 : "auto", position: "relative", flex: isNarrow ? "1 1 100%" : "0 1 auto", minWidth: 0 }}>
        <div
          style={{
            width: isNarrow ? "100%" : 340,
            maxWidth: "100%",
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 14px",
            background: "var(--card)",
            border: "1px solid var(--line)",
            borderRadius: 999,
            color: "var(--ink-3)",
            fontSize: 13,
            boxSizing: "border-box",
          }}
        >
          <Icon.search style={{ width: 16, height: 16, flexShrink: 0 }} />
          <input
            ref={searchRef}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            placeholder="Search or jump to…"
            aria-label="Search and command palette"
            style={{
              flex: 1,
              minWidth: 0,
              border: "none",
              outline: "none",
              background: "transparent",
              fontSize: 13,
              color: "var(--ink)",
              fontFamily: "inherit",
            }}
          />
          <span
            style={{
              fontSize: 11,
              padding: "2px 6px",
              border: "1px solid var(--line)",
              borderRadius: 4,
              color: "var(--ink-3)",
              flexShrink: 0,
              display: isNarrow ? "none" : "inline",
            }}
          >
            ⌘K
          </span>
        </div>
        {open && (
          <div
            style={{
              position: "absolute",
              right: 0,
              top: "calc(100% + 8px)",
              width: 320,
              maxHeight: 320,
              overflow: "auto",
              background: "var(--card)",
              border: "1px solid var(--line)",
              borderRadius: 12,
              boxShadow: "0 12px 40px rgba(22, 24, 40, 0.12)",
              zIndex: 50,
            }}
          >
            {filtered.length === 0 && (
              <div style={{ padding: 12, fontSize: 12, color: "var(--ink-3)" }}>No pages match.</div>
            )}
            {filtered.map((x) => (
              <button
                key={x.href}
                type="button"
                onClick={() => onPick(x.href)}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  padding: "10px 14px",
                  fontSize: 13,
                  fontWeight: 500,
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  color: "var(--ink)",
                }}
                onMouseDown={(e) => e.preventDefault()}
              >
                {x.label}
                <span style={{ float: "right", color: "var(--ink-3)", fontSize: 11 }}>Enter</span>
              </button>
            ))}
            <div
              style={{
                borderTop: "1px solid var(--line-2)",
                padding: 8,
                fontSize: 11,
                color: "var(--ink-3)",
              }}
            >
              Tip: type to filter, click or press Enter on first result via mouse.
            </div>
          </div>
        )}
      </div>
      <button
        type="button"
        onClick={() => toast("Support chat: queue position #3. An agent will reply in ~2 min.", "default")}
        style={{
          width: 40,
          height: 40,
          borderRadius: 12,
          background: "var(--card)",
          border: "1px solid var(--line)",
          display: "grid",
          placeItems: "center",
          color: "var(--ink-2)",
          cursor: "pointer",
        }}
        aria-label="Open messages"
      >
        <Icon.chat style={{ width: 18, height: 18 }} />
      </button>
      <button
        type="button"
        onClick={() => toast("Notifications: 2 unread · shipment delays in Oregon.", "default")}
        style={{
          width: 40,
          height: 40,
          borderRadius: 12,
          background: "var(--card)",
          border: "1px solid var(--line)",
          display: "grid",
          placeItems: "center",
          color: "var(--ink-2)",
          cursor: "pointer",
          position: "relative",
        }}
        aria-label="Notifications"
      >
        <Icon.bell style={{ width: 18, height: 18 }} />
        <span
          style={{
            position: "absolute",
            top: 9,
            right: 10,
            width: 7,
            height: 7,
            borderRadius: "50%",
            background: "var(--accent)",
            border: "2px solid var(--card)",
          }}
        />
      </button>
      <details
        ref={accountRef}
        style={{ position: "relative", flexShrink: 0 }}
        onToggle={(e) => {
          if (e.currentTarget.open) setOpen(false);
        }}
      >
        <summary
          style={{
            listStyle: "none",
            display: "flex",
            WebkitAppearance: "none" as const,
            alignItems: "center",
            gap: 10,
            padding: isNarrow ? 4 : "4px 14px 4px 4px",
            background: "var(--card)",
            border: "1px solid var(--line)",
            borderRadius: 999,
            cursor: "pointer",
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "linear-gradient(135deg, oklch(80% 0.12 45), oklch(70% 0.15 25))",
              display: "grid",
              placeItems: "center",
              color: "#fff",
              fontWeight: 600,
              fontSize: 12,
            }}
          >
            MG
          </div>
          {!isNarrow && (
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.1 }}>Marisol Greer</div>
              <div style={{ fontSize: 11, color: "var(--ink-3)" }}>Owner · Portland</div>
            </div>
          )}
          {!isNarrow && (
            <span style={{ color: "var(--ink-3)" }}>
              <Icon.chev style={{ width: 14, height: 14 }} />
            </span>
          )}
        </summary>
        <div
          style={{
            position: "absolute",
            right: 0,
            top: "calc(100% + 6px)",
            minWidth: 200,
            background: "var(--card)",
            border: "1px solid var(--line)",
            borderRadius: 12,
            boxShadow: "0 8px 28px rgba(22, 24, 40, 0.1)",
            padding: 6,
            zIndex: 60,
          }}
        >
          <button
            type="button"
            onClick={() => {
              accountRef.current?.removeAttribute("open");
              toast("Profile settings are coming in the next release.");
            }}
            style={{
              display: "block",
              width: "100%",
              textAlign: "left",
              padding: "8px 10px",
              border: "none",
              background: "transparent",
              borderRadius: 8,
              fontSize: 13,
              cursor: "pointer",
              color: "var(--ink)",
            }}
          >
            Profile
          </button>
          <button
            type="button"
            onClick={async () => {
              accountRef.current?.removeAttribute("open");
              await fetch("/api/auth/logout", { method: "POST" });
              router.push("/login");
              router.refresh();
            }}
            style={{
              display: "block",
              width: "100%",
              textAlign: "left",
              padding: "8px 10px",
              border: "none",
              background: "transparent",
              borderRadius: 8,
              fontSize: 13,
              cursor: "pointer",
              color: "var(--neg)",
              fontWeight: 600,
            }}
          >
            Sign out
          </button>
        </div>
      </details>
    </div>
  );
}
