import { NextResponse } from "next/server";

const orders = [
  { id: "#CR-10824", customer: "Amelia Patel", email: "amelia@lumn.co", date: "Apr 22, 11:42", items: 3, total: 248.00, status: "paid", fulfillment: "Shipped", color: "oklch(70% 0.15 30)" },
  { id: "#CR-10823", customer: "Rohan Kapoor", email: "rohan.k@gmail.com", date: "Apr 22, 11:18", items: 1, total: 89.50, status: "pending", fulfillment: "Processing", color: "oklch(70% 0.15 260)" },
  { id: "#CR-10822", customer: "Yuki Tanaka", email: "y.tanaka@mail.jp", date: "Apr 22, 10:51", items: 5, total: 612.00, status: "paid", fulfillment: "Packed", color: "oklch(70% 0.15 150)" },
  { id: "#CR-10821", customer: "Sofía Alarcón", email: "sofia@alarcon.mx", date: "Apr 22, 10:07", items: 2, total: 154.90, status: "paid", fulfillment: "Shipped", color: "oklch(70% 0.15 330)" },
  { id: "#CR-10820", customer: "Jonas Lindgren", email: "jonas@lind.se", date: "Apr 22, 09:44", items: 1, total: 42.00, status: "refund", fulfillment: "Returned", color: "oklch(70% 0.15 70)" },
  { id: "#CR-10819", customer: "Naledi Mokoena", email: "naledi@cape.za", date: "Apr 22, 09:12", items: 4, total: 318.25, status: "paid", fulfillment: "Delivered", color: "oklch(70% 0.15 200)" },
  { id: "#CR-10818", customer: "Theo Van Dyke", email: "theo@vd.nl", date: "Apr 21, 18:30", items: 2, total: 97.00, status: "pending", fulfillment: "Processing", color: "oklch(70% 0.15 110)" },
  { id: "#CR-10817", customer: "Priya Rau", email: "priya.rau@hey.com", date: "Apr 21, 17:02", items: 3, total: 204.40, status: "paid", fulfillment: "Shipped", color: "oklch(70% 0.15 40)" },
];

const kpis = {
  openOrders: { value: 1284, delta: "+4.1%" },
  awaitingFulfillment: { value: 312, delta: "+12 today" },
  returnsPending: { value: 28, delta: "-6%" },
  avgOrderValue: { value: 84.20, delta: "+2.8%" },
  todaysRevenue: { value: 18204, delta: "+9.4%" },
};

const tabs = [
  { name: "All orders", count: 1284 },
  { name: "Unfulfilled", count: 312 },
  { name: "Paid", count: 942 },
  { name: "Returns", count: 28 },
  { name: "Draft", count: 14 },
];

export async function GET() {
  return NextResponse.json({ orders, kpis, tabs, total: 1284 });
}
