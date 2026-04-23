import { NextResponse } from "next/server";

const integrationsData = {
  items: [
    { id: "sh", name: "Shopify", desc: "Sync products, orders, and inventory in real time.", status: "connected" as const, icon: "sh" },
    { id: "st", name: "Stripe", desc: "Accept cards, payouts, and reconciliation.", status: "connected" as const, icon: "st" },
    { id: "ml", name: "Klaviyo", desc: "Email, SMS, and list sync from your customer graph.", status: "connected" as const, icon: "ml" },
    { id: "ga", name: "Google Analytics 4", desc: "Web traffic and funnels to compare with in-app revenue.", status: "available" as const, icon: "ga" },
    { id: "ok", name: "Okta SSO", desc: "SAML and SCIM for your admin team.", status: "available" as const, icon: "ok" },
    { id: "sl", name: "Slack", desc: "Low-stock and order alerts in channel.", status: "available" as const, icon: "sl" },
  ],
};

export async function GET() {
  return NextResponse.json(integrationsData);
}
