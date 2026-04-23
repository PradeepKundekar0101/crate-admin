"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { Icon } from "./icons";
import { useShell } from "./shell-context";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: Icon.dash, href: "/dashboard" },
  { id: "orders", label: "Orders", icon: Icon.orders, href: "/orders", count: 24 },
  { id: "products", label: "Products", icon: Icon.products, href: "/products" },
  { id: "customers", label: "Customers", icon: Icon.customers, href: "/customers" },
  { id: "reports", label: "Reports", icon: Icon.reports, href: "/reports" },
  { id: "discounts", label: "Discounts", icon: Icon.discounts, href: "/discounts" },
];

const supportItems = [
  { id: "integ", label: "Integrations", icon: Icon.integ, href: "/integrations" },
  { id: "help", label: "Help Center", icon: Icon.help, href: "/help" },
  { id: "settings", label: "Settings", icon: Icon.settings, href: "/settings" },
];

export function Sidebar() {
  const pathname = usePathname();
  const { mobileOpen, setMobileOpen, isNarrow } = useShell();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, setMobileOpen]);

  const isActive = (href: string) => {
    if (href === "#") return false;
    return pathname === href || pathname.startsWith(href + "/");
  };

  const narrow = isNarrow;
  return (
    <div
      style={
        narrow
          ? { flex: "0 0 0", width: 0, minWidth: 0, overflow: "visible", position: "relative" }
          : { width: 236, flexShrink: 0, alignSelf: "stretch" as const }
      }
    >
      {narrow && mobileOpen && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setMobileOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 199,
            background: "rgba(22, 24, 40, 0.4)",
            border: "none",
            cursor: "pointer",
          }}
        />
      )}
      <aside
        style={{
          width: 236,
          maxWidth: "min(86vw, 280px)",
          background: "var(--bg)",
          padding: "28px 18px",
          display: "flex",
          flexDirection: "column",
          borderRight: narrow ? "none" : "1px solid var(--line)",
          height: "100dvh",
          position: narrow ? "fixed" : "sticky",
          top: 0,
          left: 0,
          zIndex: narrow ? 200 : "auto",
          transform: narrow ? (mobileOpen ? "translateX(0)" : "translateX(-105%)") : "none",
          transition: narrow ? "transform 0.22s ease" : "none",
          boxShadow: narrow && mobileOpen ? "8px 0 32px rgba(0,0,0,0.12)" : "none",
        }}
      >
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 10px 28px', fontWeight: 600, fontSize: 18, letterSpacing: '-0.02em' }}>
        <div style={{
          width: 28, height: 28, borderRadius: 8, background: 'var(--ink)',
          display: 'grid', placeItems: 'center', color: 'var(--bg)',
          fontWeight: 700, fontSize: 14, position: 'relative',
        }}>
          C
          <span style={{ content: '""', position: 'absolute', inset: 5, border: '1.5px solid currentColor', borderRadius: 4, opacity: 0.35 }} />
        </div>
        <div>Crate<span style={{ fontWeight: 400, color: 'var(--ink-3)', marginLeft: 2 }}>/admin</span></div>
      </div>

      {/* Workspace */}
      <div style={{ padding: '18px 12px 8px', fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-3)' }}>Workspace</div>
      {navItems.map(n => {
        const active = isActive(n.href);
        const I = n.icon;
        return (
          <Link key={n.id} href={n.href} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '10px 12px', borderRadius: 10,
            color: active ? '#fff' : 'var(--ink-2)',
            fontSize: 14, fontWeight: 500, cursor: 'pointer', marginBottom: 2,
            background: active ? 'var(--accent)' : 'transparent',
            boxShadow: active ? 'inset 0 -1px 0 rgba(0,0,0,0.08)' : 'none',
            textDecoration: 'none',
          }}>
            <I style={{ width: 18, height: 18, flexShrink: 0 }} />
            <span>{n.label}</span>
            {n.count != null && (
              <span style={{
                marginLeft: 'auto', fontSize: 11, fontWeight: 600,
                padding: '1px 7px', borderRadius: 999,
                background: active ? 'rgba(255,255,255,0.25)' : 'var(--line-2)',
                color: active ? '#fff' : 'var(--ink-3)',
              }}>{n.count}</span>
            )}
          </Link>
        );
      })}

      {/* Support */}
      <div style={{ padding: '18px 12px 8px', fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-3)' }}>Support</div>
      {supportItems.map(n => {
        const I = n.icon;
        return (
          <Link key={n.id} href={n.href} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '10px 12px', borderRadius: 10,
            color: 'var(--ink-2)', fontSize: 14, fontWeight: 500,
            cursor: 'pointer', marginBottom: 2, textDecoration: 'none',
          }}>
            <I style={{ width: 18, height: 18, flexShrink: 0 }} />
            <span>{n.label}</span>
          </Link>
        );
      })}

      <div style={{ flex: 1 }} />

      {/* User chip */}
      <Link href="/settings" style={{
        display: 'flex', alignItems: 'center', gap: 10, padding: 10,
        borderRadius: 12, background: 'var(--card)', border: '1px solid var(--line)',
        textDecoration: 'none', color: 'inherit',
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: '50%',
          background: 'linear-gradient(135deg, oklch(80% 0.12 45), oklch(70% 0.15 25))',
          flexShrink: 0, display: 'grid', placeItems: 'center',
          color: '#fff', fontWeight: 600, fontSize: 12,
        }}>MG</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600, fontSize: 13, lineHeight: 1.2 }}>Marisol Greer</div>
          <div style={{ color: 'var(--ink-3)', fontSize: 11 }}>Store owner</div>
        </div>
        <Icon.chev style={{ width: 14, height: 14, color: 'var(--ink-3)' }} />
      </Link>
    </aside>
    </div>
  );
}
