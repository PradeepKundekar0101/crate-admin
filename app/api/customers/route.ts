import { NextResponse } from "next/server";

const customers = [
  { name: "Amelia Patel", email: "amelia@lumn.co", location: "Portland, US", orders: 18, spent: 2418.00, lastOrder: "2 days ago", tier: "VIP", color: "oklch(70% 0.15 30)", sparkline: [23,28,22,36,30,42,38,52] },
  { name: "Rohan Kapoor", email: "rohan.k@gmail.com", location: "Mumbai, IN", orders: 6, spent: 512.50, lastOrder: "1 week ago", tier: "Regular", color: "oklch(70% 0.15 260)", sparkline: [26,28,22,36,30,42,38,54] },
  { name: "Yuki Tanaka", email: "y.tanaka@mail.jp", location: "Osaka, JP", orders: 24, spent: 4112.00, lastOrder: "5 hr ago", tier: "VIP", color: "oklch(70% 0.15 150)", sparkline: [29,28,22,36,30,42,38,56] },
  { name: "Sofía Alarcón", email: "sofia@alarcon.mx", location: "Mexico City, MX", orders: 11, spent: 1284.90, lastOrder: "Yesterday", tier: "Regular", color: "oklch(70% 0.15 330)", sparkline: [32,28,22,36,30,42,38,58] },
  { name: "Jonas Lindgren", email: "jonas@lind.se", location: "Stockholm, SE", orders: 2, spent: 84.00, lastOrder: "3 weeks ago", tier: "New", color: "oklch(70% 0.15 70)", sparkline: [35,28,22,36,30,42,38,60] },
  { name: "Naledi Mokoena", email: "naledi@cape.za", location: "Cape Town, ZA", orders: 9, spent: 938.25, lastOrder: "4 days ago", tier: "Regular", color: "oklch(70% 0.15 200)", sparkline: [38,28,22,36,30,42,38,62] },
  { name: "Theo Van Dyke", email: "theo@vd.nl", location: "Amsterdam, NL", orders: 14, spent: 2080.00, lastOrder: "1 day ago", tier: "VIP", color: "oklch(70% 0.15 110)", sparkline: [41,28,22,36,30,42,38,64] },
  { name: "Priya Rau", email: "priya.rau@hey.com", location: "Bengaluru, IN", orders: 7, spent: 604.40, lastOrder: "12 hr ago", tier: "Regular", color: "oklch(70% 0.15 40)", sparkline: [44,28,22,36,30,42,38,66] },
];

const kpis = {
  totalCustomers: { value: 12408, change: 124 },
  newThisMonth: { value: 1842, change: 14.2 },
  repeatRate: { value: 38.6, change: 2.1 },
  avgLifetimeValue: { value: 412.80, change: -0.8 },
  churnRisk: { value: 284 },
};

const segments = [
  { name: "VIP (5+ orders)", value: 1284, pct: 62, color: "oklch(58% 0.19 275)" },
  { name: "Regular", value: 6418, pct: 48, color: "oklch(70% 0.15 265)" },
  { name: "New (last 30 d)", value: 1842, pct: 34, color: "oklch(80% 0.11 260)" },
  { name: "At-risk / dormant", value: 2864, pct: 24, color: "oklch(60% 0.18 25)" },
];

const weeklyAcquisition = [
  { label: "W06", value: 72 }, { label: "W07", value: 84 }, { label: "W08", value: 65 },
  { label: "W09", value: 96 }, { label: "W10", value: 112 }, { label: "W11", value: 88 },
  { label: "W12", value: 124 }, { label: "W13", value: 142, hi: true }, { label: "W14", value: 108 },
  { label: "W15", value: 118 }, { label: "W16", value: 132 }, { label: "W17", value: 154, hi: true },
];

export async function GET() {
  return NextResponse.json({ customers, kpis, segments, weeklyAcquisition, total: 12408 });
}
