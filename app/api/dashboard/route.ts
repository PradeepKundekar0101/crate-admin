import { NextResponse } from "next/server";

const dashboardData = {
  kpis: {
    totalSales: { value: 983410, change: 3.34, goal: 1100000, sparkline: [20,32,28,40,34,48,42,58] },
    totalOrders: { value: 58375, change: -2.89, weekOrders: 4128, sparkline: [50,42,46,40,38,34,36,32] },
    totalVisitors: { value: 237782, change: 8.02, avgSession: "3m 42s", sparkline: [18,24,22,30,34,40,44,52] },
  },
  monthlyTarget: {
    value: 0.85,
    target: 600000,
    revenue: 510000,
    daysLeft: 12,
    revenueUp: 90000,
    changeFromLastMonth: 0.02,
  },
  topCategories: [
    { name: "Electronics", value: 1200000, color: "oklch(58% 0.19 275)" },
    { name: "Fashion", value: 950000, color: "oklch(70% 0.15 265)" },
    { name: "Home & Kitchen", value: 750000, color: "oklch(80% 0.11 260)" },
    { name: "Beauty & Care", value: 500000, color: "oklch(88% 0.07 255)" },
  ],
  activeUsers: {
    total: 2758,
    change: 8.02,
    countries: [
      { name: "United States", flag: "🇺🇸", pct: 36 },
      { name: "United Kingdom", flag: "🇬🇧", pct: 24 },
      { name: "Indonesia", flag: "🇮🇩", pct: 17.5 },
      { name: "Germany", flag: "🇩🇪", pct: 15 },
    ],
  },
  trafficSources: [
    { name: "Direct", value: 40, color: "oklch(58% 0.19 275)" },
    { name: "Organic search", value: 30, color: "oklch(70% 0.15 265)" },
    { name: "Social media", value: 15, color: "oklch(80% 0.11 260)" },
    { name: "Referral", value: 10, color: "oklch(88% 0.07 255)" },
    { name: "Email", value: 5, color: "oklch(93% 0.04 255)" },
  ],
};

export async function GET() {
  return NextResponse.json(dashboardData);
}
