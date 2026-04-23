import { NextResponse } from "next/server";

const discountsData = {
  codes: [
    { code: "SPRING20", type: "percent" as const, value: 20, uses: 1284, cap: 10000, expires: "May 1, 2026", status: "active" as const },
    { code: "VIP50", type: "fixed" as const, value: 50, uses: 86, cap: 500, expires: "Ongoing", status: "active" as const },
    { code: "FREESHIP", type: "fixed" as const, value: 0, uses: 4201, cap: 99999, expires: "Apr 30, 2026", status: "active" as const },
    { code: "BDAY15", type: "percent" as const, value: 15, uses: 0, cap: 2000, expires: "Paused", status: "paused" as const },
    { code: "BUNDLE", type: "percent" as const, value: 10, uses: 612, cap: 8000, expires: "Jun 1, 2026", status: "active" as const },
  ],
  kpis: {
    active: 4,
    redemptions: 6183,
    saved: 42800,
    scheduled: 2,
  },
  total: 5,
};

export async function GET() {
  return NextResponse.json(discountsData);
}
