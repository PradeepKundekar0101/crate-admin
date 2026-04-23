/** Brand tiles use Simple Icons (MIT) SVGs in /public/integrations, plus a stroke-K for Klaviyo. */
const INTEGRATION_LOGO: Record<string, { src: string; bg: string; invert: boolean }> = {
  sh: { src: "/integrations/shopify.svg", bg: "#95BF47", invert: true },
  st: { src: "/integrations/stripe.svg", bg: "#635BFF", invert: true },
  ml: { src: "/integrations/klaviyo.svg", bg: "#0A0A0A", invert: false },
  ga: { src: "/integrations/googleanalytics.svg", bg: "#E37400", invert: true },
  ok: { src: "/integrations/okta.svg", bg: "#007DC1", invert: true },
  sl: { src: "/integrations/slack.svg", bg: "#4A154B", invert: true },
};

export function IntegrationLogo({ id }: { id: string }) {
  const cfg = INTEGRATION_LOGO[id];
  if (!cfg) {
    return (
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 10,
          background: "var(--ink)",
          color: "#fff",
          display: "grid",
          placeItems: "center",
          fontSize: 14,
          fontWeight: 700,
          flexShrink: 0,
        }}
        aria-hidden
      >
        ·
      </div>
    );
  }

  return (
    <div
      style={{
        width: 40,
        height: 40,
        borderRadius: 10,
        background: cfg.bg,
        display: "grid",
        placeItems: "center",
        flexShrink: 0,
        boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
        border: "1px solid rgba(0,0,0,0.06)",
        padding: id === "ml" ? 7 : 8,
        boxSizing: "border-box",
      }}
      aria-hidden
    >
      <img
        src={cfg.src}
        alt=""
        width={24}
        height={24}
        style={{
          objectFit: "contain",
          display: "block",
          maxWidth: "100%",
          maxHeight: "100%",
          ...(cfg.invert ? { filter: "brightness(0) invert(1)" } : null),
        }}
      />
    </div>
  );
}
