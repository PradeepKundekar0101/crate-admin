import { NextResponse } from "next/server";

const reportsData = {
  kpis: {
    revenue: 428900,
    orders: 3842,
    aov: 111.6,
    conversion: 3.8,
  },
  weekly: [
    { label: "Mon", value: 42 },
    { label: "Tue", value: 55 },
    { label: "Wed", value: 38 },
    { label: "Thu", value: 62 },
    { label: "Fri", value: 71 },
    { label: "Sat", value: 48 },
    { label: "Sun", value: 36 },
  ],
  spark: [20, 28, 24, 40, 44, 38, 52, 60],
  templates: [
    { id: "r1", name: "Sales by channel", desc: "Revenue, fees, and margin across storefronts", lastRun: "Today · 6:00 AM" },
    { id: "r2", name: "Inventory aging", desc: "SKUs with slow turn and stock risk", lastRun: "Yesterday" },
    { id: "r3", name: "Customer cohorts", desc: "Repeat and churn by first purchase month", lastRun: "Apr 20" },
    { id: "r4", name: "Returns & quality", desc: "Reason codes, refunds, and vendor scorecards", lastRun: "Apr 18" },
  ],
};

export async function GET() {
  return NextResponse.json(reportsData);
}
