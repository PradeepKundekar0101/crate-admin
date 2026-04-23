"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Sidebar } from "../components/sidebar";
import { Topbar } from "../components/topbar";
import { Icon } from "../components/icons";
import { Enter, CountUp } from "../components/enter";
import { RevenueChart, Donut, RadialGauge, Funnel, ProgressRow, Spark } from "../components/charts";
import { useAppToast } from "../components/app-toast";

interface DashboardData {
  kpis: {
    totalSales: { value: number; change: number; goal: number; sparkline: number[] };
    totalOrders: { value: number; change: number; weekOrders: number; sparkline: number[] };
    totalVisitors: { value: number; change: number; avgSession: string; sparkline: number[] };
  };
  monthlyTarget: {
    value: number; target: number; revenue: number; daysLeft: number; revenueUp: number; changeFromLastMonth: number;
  };
  topCategories: { name: string; value: number; color: string }[];
  activeUsers: { total: number; change: number; countries: { name: string; flag: string; pct: number }[] };
  trafficSources: { name: string; value: number; color: string }[];
}

const REV_RANGES = ["Last 8 days", "Last 30 days", "Quarter to date", "Custom…"] as const;
const FUNNEL_RANGES = ["This week", "Last 30 days", "This month"] as const;

export default function DashboardPage() {
  const toast = useAppToast();
  const [data, setData] = useState<DashboardData | null>(null);
  const [revRange, setRevRange] = useState(0);
  const [funnelRange, setFunnelRange] = useState(0);

  useEffect(() => {
    fetch("/api/dashboard").then(r => r.json()).then(setData);
  }, []);

  if (!data) return <div style={{ padding: 40, color: 'var(--ink-3)' }}>Loading...</div>;

  const { kpis, monthlyTarget, topCategories, activeUsers, trafficSources } = data;

  const fmt = (n: number) => n >= 1000000 ? `$${(n / 1000000).toFixed(1)}M` : n >= 1000 ? `$${n.toLocaleString()}` : `$${n}`;
  const fmtNum = (n: number) => n.toLocaleString();

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="app-main">
        <Topbar title="Dashboard" crumb="Home / Overview · Last refreshed 2 min ago" />

        {/* KPI row */}
        <div data-app-kpi style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          {/* Total Sales */}
          <Enter delay={0} style={{ flex: 1 }}>
            <div style={{ flex: 1, background: 'var(--accent-soft)', border: '1px solid transparent', borderRadius: 18, padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'var(--ink-2)', fontSize: 13, fontWeight: 500 }}>
                <span>Total sales</span>
                <div style={{ width: 32, height: 32, borderRadius: 10, display: 'grid', placeItems: 'center', background: 'var(--accent)', color: '#fff' }}>
                  <Icon.dollar style={{ width: 18, height: 18 }} />
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 14 }}>
                <CountUp value={kpis.totalSales.value} duration={1000} formatter={(n) => fmt(Math.round(n))} style={{ fontSize: 30, fontWeight: 600, letterSpacing: '-0.03em' }} />
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 10px', borderRadius: 999, background: 'var(--pos-soft)', color: 'var(--pos)', fontSize: 11, fontWeight: 600 }}>
                  <Icon.up style={{ width: 10, height: 10 }} />+{kpis.totalSales.change}%
                </span>
              </div>
              <div style={{ marginTop: 6, fontSize: 11, color: 'var(--ink-3)' }}>vs last week · goal {fmt(kpis.totalSales.goal)}</div>
              <div style={{ marginTop: 10, width: "100%", maxWidth: 220, minWidth: 0 }}>
                <Spark values={kpis.totalSales.sparkline} width={220} height={30} />
              </div>
            </div>
          </Enter>

          {/* Total Orders */}
          <Enter delay={60} style={{ flex: 1 }}>
            <div style={{ flex: 1, background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 18, padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'var(--ink-2)', fontSize: 13, fontWeight: 500 }}>
                <span>Total orders</span>
                <div style={{ width: 32, height: 32, borderRadius: 10, display: 'grid', placeItems: 'center', background: 'var(--card-2)', color: 'var(--ink-2)', border: '1px solid var(--line)' }}>
                  <Icon.cart style={{ width: 18, height: 18 }} />
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 14 }}>
                <CountUp value={kpis.totalOrders.value} duration={1000} formatter={(n) => fmtNum(Math.round(n))} style={{ fontSize: 30, fontWeight: 600, letterSpacing: '-0.03em' }} />
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 10px', borderRadius: 999, background: 'var(--neg-soft)', color: 'var(--neg)', fontSize: 11, fontWeight: 600 }}>
                  <Icon.down style={{ width: 10, height: 10 }} />{kpis.totalOrders.change}%
                </span>
              </div>
              <div style={{ marginTop: 6, fontSize: 11, color: 'var(--ink-3)' }}>{fmtNum(kpis.totalOrders.weekOrders)} orders this week</div>
              <div style={{ marginTop: 10, width: "100%", maxWidth: 220, minWidth: 0 }}>
                <Spark values={kpis.totalOrders.sparkline} width={220} height={30} color="oklch(60% 0.18 25)" />
              </div>
            </div>
          </Enter>

          {/* Total Visitors */}
          <Enter delay={120} style={{ flex: 1 }}>
            <div style={{ flex: 1, background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 18, padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'var(--ink-2)', fontSize: 13, fontWeight: 500 }}>
                <span>Total visitors</span>
                <div style={{ width: 32, height: 32, borderRadius: 10, display: 'grid', placeItems: 'center', background: 'var(--card-2)', color: 'var(--ink-2)', border: '1px solid var(--line)' }}>
                  <Icon.users style={{ width: 18, height: 18 }} />
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 14 }}>
                <CountUp value={kpis.totalVisitors.value} duration={1000} formatter={(n) => fmtNum(Math.round(n))} style={{ fontSize: 30, fontWeight: 600, letterSpacing: '-0.03em' }} />
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 10px', borderRadius: 999, background: 'var(--pos-soft)', color: 'var(--pos)', fontSize: 11, fontWeight: 600 }}>
                  <Icon.up style={{ width: 10, height: 10 }} />+{kpis.totalVisitors.change}%
                </span>
              </div>
              <div style={{ marginTop: 6, fontSize: 11, color: 'var(--ink-3)' }}>Avg session {kpis.totalVisitors.avgSession}</div>
              <div style={{ marginTop: 10, width: "100%", maxWidth: 220, minWidth: 0 }}>
                <Spark values={kpis.totalVisitors.sparkline} width={220} height={30} color="oklch(55% 0.15 150)" />
              </div>
            </div>
          </Enter>
        </div>

        {/* Middle row */}
        <div data-app-stack style={{ display: "flex", gap: 16, flex: 1, minHeight: 0, overflow: "hidden" }}>
          {/* Revenue Analytics */}
          <Enter delay={180} style={{ flex: 2, minWidth: 0, display: "flex" }}>
            <div style={{ flex: 1, width: "100%", minWidth: 0, background: "var(--card)", border: "1px solid var(--line)", borderRadius: 18, padding: 20, display: "flex", flexDirection: "column", overflow: "hidden" }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14, gap: 10, flexWrap: "wrap" }}>
                <div style={{ minWidth: 0 }}>
                  <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, letterSpacing: "-0.01em" }}>Revenue analytics</h3>
                  <div style={{ display: "flex", gap: 14, marginTop: 6, fontSize: 11, color: "var(--ink-3)", flexWrap: "wrap" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 8, height: 8, borderRadius: 2, background: "var(--accent)" }} />Revenue</span>
                    <span style={{ display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 16, height: 2, background: "var(--accent-soft)", backgroundImage: "repeating-linear-gradient(90deg,oklch(76% 0.12 275) 0 3px,transparent 3px 6px)" }} />Order count</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setRevRange((i) => {
                      const n = (i + 1) % REV_RANGES.length;
                      queueMicrotask(() => toast(`Chart range: ${REV_RANGES[n]}`));
                      return n;
                    });
                  }}
                  style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "6px 12px", borderRadius: 999, background: "var(--accent)", color: "#fff", fontSize: 11, fontWeight: 600, border: "none", cursor: "pointer", flexShrink: 0 }}
                >
                  {REV_RANGES[revRange]} <Icon.chev style={{ width: 12, height: 12, marginLeft: 4 }} />
                </button>
              </div>
              <div style={{ flex: 1, minHeight: 0, width: "100%", minWidth: 0, alignSelf: "stretch" }}>
                <RevenueChart width={600} height={260} />
              </div>
            </div>
          </Enter>

          {/* Monthly Target */}
          <Enter delay={220} style={{ flex: 1, minWidth: 0, display: 'flex' }}>
            <div style={{ flex: 1, width: '100%', background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 18, padding: 20, display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em' }}>Monthly target</h3>
                <button type="button" onClick={() => toast("Goal menu: export PNG · adjust target · set alerts")} style={{ background: 'none', border: 'none', padding: 4, cursor: 'pointer' }} aria-label="More options">
                  <Icon.dots style={{ width: 16, height: 16, color: 'var(--ink-3)' }} />
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                <RadialGauge width={180} value={monthlyTarget.value} />
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 10px', borderRadius: 999, background: 'var(--pos-soft)', color: 'var(--pos)', fontSize: 11, fontWeight: 600 }}>
                  <Icon.up style={{ width: 10, height: 10 }} />+{monthlyTarget.changeFromLastMonth}% from last month
                </span>
              </div>
              <div style={{ textAlign: 'center', marginTop: 12 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>Great progress 🎯</div>
                <div style={{ fontSize: 11.5, color: 'var(--ink-2)', marginTop: 4, lineHeight: 1.5 }}>
                  Revenue is up <strong style={{ color: 'var(--accent-ink)' }}>${fmtNum(monthlyTarget.revenueUp)}</strong> this month. {monthlyTarget.daysLeft} days left.
                </div>
              </div>
              <div style={{ marginTop: 'auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, paddingTop: 14 }}>
                <div style={{ background: 'var(--card-2)', borderRadius: 10, padding: '10px 12px' }}>
                  <div style={{ fontSize: 10, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Target</div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}><CountUp value={monthlyTarget.target} duration={900} formatter={(n) => fmt(Math.round(n))} /></div>
                </div>
                <div style={{ background: 'var(--card-2)', borderRadius: 10, padding: '10px 12px' }}>
                  <div style={{ fontSize: 10, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Revenue</div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}><CountUp value={monthlyTarget.revenue} duration={1000} formatter={(n) => fmt(Math.round(n))} /></div>
                </div>
              </div>
            </div>
          </Enter>

          {/* Top Categories */}
          <Enter delay={280} style={{ flex: 1, minWidth: 0, display: 'flex' }}>
            <div style={{ flex: 1, width: '100%', background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 18, padding: 20, display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em' }}>Top categories</h3>
                <Link href="/products" style={{ fontSize: 12, color: 'var(--accent-ink)', fontWeight: 600, textDecoration: 'none' }}>See all</Link>
              </div>
              <div style={{ display: 'grid', placeItems: 'center' }}>
                <Donut size={170} data={topCategories.map(c => ({ color: c.color, value: c.value }))} />
              </div>
              <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {topCategories.map((r, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12 }}>
                    <span style={{ width: 8, height: 8, borderRadius: 3, background: r.color }} />
                    <span style={{ flex: 1, color: 'var(--ink-2)' }}>{r.name}</span>
                    <span style={{ fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{fmt(r.value)}</span>
                  </div>
                ))}
              </div>
            </div>
          </Enter>
        </div>

        {/* Bottom row */}
        <div data-app-bottom style={{ display: "flex", gap: 16, minHeight: 260, flexWrap: "wrap" }}>
          {/* Active Users */}
          <Enter delay={200} style={{ flex: 1, display: 'flex' }}>
            <div style={{ flex: 1, width: '100%', background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 18, padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em' }}>Active users</h3>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 10px', borderRadius: 999, background: 'var(--pos-soft)', color: 'var(--pos)', fontSize: 11, fontWeight: 600 }}>
                  <Icon.up style={{ width: 10, height: 10 }} />+{activeUsers.change}%
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                <CountUp value={activeUsers.total} duration={1000} formatter={(n) => fmtNum(Math.round(n))} style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-0.02em' }} />
                <div style={{ color: 'var(--ink-3)', fontSize: 12 }}>users · from last month</div>
              </div>
              <div style={{ marginTop: 14 }}>
                {activeUsers.countries.map((c, i) => (
                  <ProgressRow key={i} label={`${c.flag}  ${c.name}`} pct={c.pct} value={`${c.pct}%`} />
                ))}
              </div>
            </div>
          </Enter>

          {/* Conversion Funnel */}
          <Enter delay={260} style={{ flex: 2, minWidth: 0, display: 'flex' }}>
            <div style={{ flex: 1, width: '100%', background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 18, padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em' }}>Conversion funnel</h3>
                <button
                  type="button"
                  onClick={() => {
                    setFunnelRange((i) => {
                      const n = (i + 1) % FUNNEL_RANGES.length;
                      queueMicrotask(() => toast(`Funnel: ${FUNNEL_RANGES[n]}`));
                      return n;
                    });
                  }}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '6px 12px', borderRadius: 999, background: 'var(--accent)', color: '#fff', fontSize: 11, fontWeight: 600, border: 'none', cursor: 'pointer' }}
                >
                  {FUNNEL_RANGES[funnelRange]} <Icon.chev style={{ width: 12, height: 12, marginLeft: 4 }} />
                </button>
              </div>
              <Funnel width={540} height={200} />
            </div>
          </Enter>

          {/* Traffic Sources */}
          <Enter delay={320} style={{ flex: 1, minWidth: 0, display: 'flex' }}>
            <div style={{ flex: 1, width: '100%', background: 'var(--card)', border: '1px solid var(--line)', borderRadius: 18, padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em' }}>Traffic sources</h3>
                <button type="button" onClick={() => toast("Source breakdown: CSV export and channel comparison report.")} style={{ background: 'none', border: 'none', padding: 4, cursor: 'pointer' }} aria-label="More">
                  <Icon.dots style={{ width: 16, height: 16, color: 'var(--ink-3)' }} />
                </button>
              </div>
              <div style={{ display: 'flex', height: 44, borderRadius: 8, overflow: 'hidden', gap: 3, marginBottom: 14 }}>
                {trafficSources.map((s, i) => (
                  <div key={i} style={{ flex: s.value, background: s.color }} />
                ))}
              </div>
              {trafficSources.map((r, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, padding: '5px 0' }}>
                  <span style={{ width: 8, height: 8, borderRadius: 2, background: r.color }} />
                  <span style={{ flex: 1, color: 'var(--ink-2)' }}>{r.name}</span>
                  <span style={{ fontWeight: 600 }}><CountUp value={r.value} duration={800} formatter={(n) => `${Math.round(n)}%`} /></span>
                </div>
              ))}
            </div>
          </Enter>
        </div>
      </div>
    </div>
  );
}
