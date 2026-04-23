import { NextResponse } from "next/server";

const productsData = {
  products: [
    { sku: "CR-SHOE-28", name: "Meridian Trail Runner", category: "Footwear", price: 148, stock: 84, status: "in_stock" as const, imageColor: "oklch(58% 0.19 275)" },
    { sku: "CR-TEE-S", name: "Basin Organic Tee", category: "Apparel", price: 38, stock: 12, status: "low" as const, imageColor: "oklch(70% 0.15 265)" },
    { sku: "CR-MUG-01", name: "Cedar Camp Mug", category: "Home", price: 24, stock: 0, status: "out" as const, imageColor: "oklch(80% 0.11 260)" },
    { sku: "CR-BAG-L", name: "Ridge Rolltop 28L", category: "Accessories", price: 112, stock: 156, status: "in_stock" as const, imageColor: "oklch(64% 0.17 270)" },
    { sku: "CR-HAT-M", name: "Signal Cap", category: "Apparel", price: 32, stock: 48, status: "in_stock" as const, imageColor: "oklch(76% 0.12 275)" },
    { sku: "CR-JKT-XL", name: "Northwind Shell", category: "Outerwear", price: 198, stock: 6, status: "low" as const, imageColor: "oklch(52% 0.2 255)" },
    { sku: "CR-DOG-S", name: "Summit Rope Leash", category: "Pets", price: 28, stock: 200, status: "in_stock" as const, imageColor: "oklch(72% 0.14 75)" },
    { sku: "CR-LMP-01", name: "Harbor Table Lamp", category: "Home", price: 86, stock: 22, status: "in_stock" as const, imageColor: "oklch(85% 0.08 85)" },
  ],
  kpis: {
    total: 1284,
    active: 1182,
    lowStock: 24,
    newThisWeek: 18,
  },
  total: 1284,
};

export async function GET() {
  return NextResponse.json(productsData);
}
