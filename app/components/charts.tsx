"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";
import { usePrefersReducedMotion } from "./enter";

const ACCENT = "oklch(58% 0.19 275)";
const ACCENT_SOFT = "oklch(76% 0.12 275)";

function usePathDraw(
  ref: RefObject<SVGPathElement | null>,
  active: boolean,
  duration = 1000
) {
  const reduced = usePrefersReducedMotion();
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !active || reduced) {
      if (el && reduced) {
        const L = el.getTotalLength();
        el.style.strokeDasharray = String(L);
        el.style.strokeDashoffset = "0";
      }
      return;
    }
    const L = el.getTotalLength();
    el.style.strokeDasharray = String(L);
    el.style.strokeDashoffset = String(L);
    const id = requestAnimationFrame(() => {
      el.style.transition = `stroke-dashoffset ${duration}ms cubic-bezier(0.25, 0.1, 0.25, 1)`;
      el.style.strokeDashoffset = "0";
    });
    return () => cancelAnimationFrame(id);
  }, [ref, active, duration, reduced]);
}

/** Wraps charts for a soft fade / slide-in (chart-fade-in in globals.css). */
export function ChartShell({
  children,
  delay = 0,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  style?: React.CSSProperties;
}) {
  const reduced = usePrefersReducedMotion();
  return (
    <div
      style={{
        opacity: reduced ? 1 : 0,
        animation: reduced
          ? undefined
          : `chart-fade-in 0.5s ease ${delay}ms forwards`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// Revenue dual-line + area
export function RevenueChart({ width = 620, height = 260 }: { width?: number; height?: number }) {
  const days = ["12 Aug", "13", "14", "15", "16", "17", "18", "19"];
  const revenue = [62, 78, 58, 95, 118, 88, 72, 102];
  const orders = [38, 52, 42, 60, 72, 50, 46, 66];
  const pad = { l: 34, r: 16, t: 16, b: 28 };
  const w = width - pad.l - pad.r;
  const h = height - pad.t - pad.b;
  const max = 140;
  const xPos = (i: number) => pad.l + (i / (days.length - 1)) * w;
  const yPos = (v: number) => pad.t + h - (v / max) * h;

  const smooth = (vals: number[]) => {
    const pts = vals.map((v, i) => [xPos(i), yPos(v)] as [number, number]);
    let d = `M ${pts[0][0]},${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[Math.max(0, i - 1)];
      const [x1, y1] = pts[i];
      const [x2, y2] = pts[i + 1];
      const [x3, y3] = pts[Math.min(pts.length - 1, i + 2)];
      const cp1x = x1 + (x2 - x0) / 6;
      const cp1y = y1 + (y2 - y0) / 6;
      const cp2x = x2 - (x3 - x1) / 6;
      const cp2y = y2 - (y3 - y1) / 6;
      d += ` C ${cp1x},${cp1y} ${cp2x},${cp2y} ${x2},${y2}`;
    }
    return d;
  };

  const rpath = smooth(revenue);
  const opath = smooth(orders);
  const areaPath = rpath + ` L ${xPos(revenue.length - 1)},${pad.t + h} L ${xPos(0)},${pad.t + h} Z`;
  const highlight = 4;
  const yTicks = [0, 35, 70, 105, 140];
  const revRef = useRef<SVGPathElement | null>(null);
  const reduced = usePrefersReducedMotion();
  usePathDraw(revRef, true, 1100);

  return (
    <ChartShell style={{ width: "100%", minWidth: 0, maxWidth: "100%", overflow: "hidden" }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        height="auto"
        preserveAspectRatio="xMinYMin meet"
        style={{ display: "block", maxWidth: "100%", minWidth: 0, verticalAlign: "top" }}
      >
        <defs>
          <linearGradient id="rev-area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={ACCENT} stopOpacity={0.25} />
            <stop offset="100%" stopColor={ACCENT} stopOpacity={0} />
          </linearGradient>
        </defs>
        {yTicks.map((t, i) => (
          <g key={i}>
            <line x1={pad.l} x2={pad.l + w} y1={yPos(t)} y2={yPos(t)} stroke="#DEE0EC" strokeDasharray="2 4" />
            <text x={pad.l - 8} y={yPos(t) + 3} fontSize="10" fill="#868AA0" textAnchor="end">
              {t}K
            </text>
          </g>
        ))}
        <rect x={xPos(highlight) - 22} y={pad.t} width="44" height={h} fill={ACCENT} opacity={0.08} rx="6" />
        <path
          d={areaPath}
          fill="url(#rev-area)"
          style={{
            opacity: reduced ? 1 : 0,
            animation: reduced ? undefined : "chart-fade-in 0.55s ease 0.2s forwards",
          }}
        />
        <path
          d={opath}
          stroke={ACCENT_SOFT}
          strokeWidth="2"
          fill="none"
          strokeDasharray="4 4"
          style={{
            opacity: reduced ? 1 : 0,
            animation: reduced ? undefined : "chart-fade-in 0.5s ease 0.4s forwards",
          }}
        />
        <path ref={revRef} d={rpath} stroke={ACCENT} strokeWidth="2.5" fill="none" />
        <g
          style={{
            opacity: reduced ? 1 : 0,
            animation: reduced ? undefined : "chart-fade-in 0.4s ease 0.9s forwards",
          }}
        >
          <line
            x1={xPos(highlight)}
            x2={xPos(highlight)}
            y1={yPos(revenue[highlight])}
            y2={pad.t + h}
            stroke={ACCENT}
            strokeDasharray="3 3"
            opacity={0.5}
          />
          <circle
            cx={xPos(highlight)}
            cy={yPos(revenue[highlight])}
            r="5"
            fill="#fff"
            stroke={ACCENT}
            strokeWidth="2.5"
          />
          <g transform={`translate(${xPos(highlight) - 42}, ${yPos(revenue[highlight]) - 46})`}>
            <rect width="84" height="36" rx="8" fill="#161828" />
            <text x="10" y="15" fontSize="10" fill="#868AA0">
              Revenue
            </text>
            <text x="10" y="29" fontSize="12" fontWeight="600" fill="#fff">
              $14,521
            </text>
          </g>
        </g>
        {days.map((d, i) => (
          <text key={i} x={xPos(i)} y={height - 8} fontSize="10" fill="#868AA0" textAnchor="middle">
            {d}
          </text>
        ))}
      </svg>
    </ChartShell>
  );
}

// Donut chart
export function Donut({ size = 170, data }: { size?: number; data: { color: string; value: number }[] }) {
  const cx = size / 2;
  const cy = size / 2;
  const rO = size / 2 - 6;
  const rI = rO - 22;
  const total = data.reduce((a, b) => a + b.value, 0);
  let acc = -Math.PI / 2;
  const reduced = usePrefersReducedMotion();

  const arc = (from: number, to: number) => {
    const large = to - from > Math.PI ? 1 : 0;
    const x0 = cx + Math.cos(from) * rO;
    const y0 = cy + Math.sin(from) * rO;
    const x1 = cx + Math.cos(to) * rO;
    const y1 = cy + Math.sin(to) * rO;
    const x2 = cx + Math.cos(to) * rI;
    const y2 = cy + Math.sin(to) * rI;
    const x3 = cx + Math.cos(from) * rI;
    const y3 = cy + Math.sin(from) * rI;
    return `M ${x0},${y0} A ${rO},${rO} 0 ${large} 1 ${x1},${y1} L ${x2},${y2} A ${rI},${rI} 0 ${large} 0 ${x3},${y3} Z`;
  };

  return (
    <ChartShell delay={40} style={{ width: "min(100%, 200px)", margin: "0 auto" }}>
      <svg
        viewBox={`0 0 ${size} ${size}`}
        width="100%"
        height="auto"
        preserveAspectRatio="xMidYMid meet"
        style={{ display: "block", maxWidth: size, height: "auto" }}
      >
        {data.map((d, i) => {
          const frac = d.value / total;
          const from = acc;
          const to = acc + frac * Math.PI * 2 - 0.02;
          acc += frac * Math.PI * 2;
          return (
            <path
              key={i}
              d={arc(from, to)}
              fill={d.color}
              style={{
                opacity: reduced ? 1 : 0,
                animation: reduced
                  ? undefined
                  : `donut-seg 0.4s ease ${100 + i * 70}ms forwards`,
              }}
            />
          );
        })}
        <text x={cx} y={cy - 4} textAnchor="middle" fontSize="10" fill="#868AA0">
          Total sales
        </text>
        <text x={cx} y={cy + 14} textAnchor="middle" fontSize="18" fontWeight="600" fill="#161828">
          $3.4M
        </text>
      </svg>
    </ChartShell>
  );
}

// Radial gauge
export function RadialGauge({ width = 180, value = 0.85 }: { width?: number; value?: number }) {
  const stroke = 16;
  const pad = stroke / 2 + 2;
  const r = width / 2 - pad;
  const cx = width / 2;
  const cy = pad + r;
  const h = cy + pad;
  const start = -Math.PI;
  const end = 0;
  const a = start - (start - end) * value;

  const arcPathS = (rr: number, from: number, to: number) => {
    const large = Math.abs(to - from) > Math.PI ? 1 : 0;
    const sweep = from < to ? 1 : 0;
    const x0 = cx + Math.cos(from) * rr;
    const y0 = cy + Math.sin(from) * rr;
    const x1 = cx + Math.cos(to) * rr;
    const y1 = cy + Math.sin(to) * rr;
    return `M ${x0},${y0} A ${rr},${rr} 0 ${large} ${sweep} ${x1},${y1}`;
  };

  const trackRef = useRef<SVGPathElement | null>(null);
  const progRef = useRef<SVGPathElement | null>(null);
  const reduced = usePrefersReducedMotion();
  usePathDraw(trackRef, true, 700);
  usePathDraw(progRef, true, 950);

  return (
    <ChartShell style={{ width: "min(100%, 200px)", margin: "0 auto" }}>
      <svg
        viewBox={`0 0 ${width} ${h}`}
        width="100%"
        height="auto"
        preserveAspectRatio="xMidYMid meet"
        style={{ display: "block", maxWidth: width, height: "auto" }}
      >
        <path
          ref={trackRef}
          d={arcPathS(r, start, end)}
          stroke="oklch(92% 0.05 275)"
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
        />
        <path
          ref={progRef}
          d={arcPathS(r, start, a)}
          stroke="oklch(58% 0.19 275)"
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
        />
        <text x={cx} y={cy - 22} textAnchor="middle" fontSize="26" fontWeight="600" fill="#161828">
          {Math.round(value * 100)}%
        </text>
        <text x={cx} y={cy - 6} textAnchor="middle" fontSize="10" fill="#868AA0">
          of $600K target
        </text>
      </svg>
    </ChartShell>
  );
}

// Funnel
export function Funnel({ width = 540, height = 200 }: { width?: number; height?: number }) {
  const steps = [
    { label: "Views", sub: "Product", value: 25000, delta: "+9%" },
    { label: "Add cart", sub: "", value: 12000, delta: "+6%" },
    { label: "Checkout", sub: "Proceed", value: 8500, delta: "+4%" },
    { label: "Purchase", sub: "Completed", value: 6200, delta: "+7%" },
    { label: "Abandon", sub: "Carts", value: 3000, delta: "-5%", neg: true },
  ];
  const max = 25000;
  const stepW = (width - 40) / steps.length;
  const bw = stepW - 10;
  const base = height - 38;
  const reduced = usePrefersReducedMotion();

  return (
    <ChartShell style={{ width: "100%", minWidth: 0, maxWidth: "100%", overflow: "hidden" }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        height="auto"
        preserveAspectRatio="xMinYMin meet"
        style={{ display: "block", maxWidth: "100%", minWidth: 0, verticalAlign: "top" }}
      >
        {steps.map((s, i) => {
          const barH = (s.value / max) * (base - 70);
          const x = 20 + i * stepW;
          return (
            <g key={i}>
              <rect
                x={x}
                y={base - barH}
                width={bw}
                height={barH}
                rx="10"
                fill={
                  i === 0
                    ? "oklch(76% 0.12 275)"
                    : i === steps.length - 1
                      ? "oklch(92% 0.05 275)"
                      : "oklch(84% 0.09 275)"
                }
                style={{
                  transformBox: "fill-box",
                  transformOrigin: "center bottom",
                  transform: reduced ? "scaleY(1)" : "scaleY(0)",
                  animation: reduced
                    ? undefined
                    : `funnel-bar 0.55s cubic-bezier(0.25, 0.1, 0.25, 1) ${i * 60}ms forwards`,
                }}
              />
              <text
                x={x + bw / 2}
                y={base - barH - 30}
                textAnchor="middle"
                fontSize="10"
                fill="#868AA0"
                style={{
                  opacity: reduced ? 1 : 0,
                  animation: reduced ? undefined : `chart-fade-in 0.35s ease ${400 + i * 50}ms forwards`,
                }}
              >
                {s.sub}
              </text>
              <text
                x={x + bw / 2}
                y={base - barH - 16}
                textAnchor="middle"
                fontSize="16"
                fontWeight="600"
                fill="#161828"
                style={{
                  opacity: reduced ? 1 : 0,
                  animation: reduced ? undefined : `chart-fade-in 0.35s ease ${400 + i * 50}ms forwards`,
                }}
              >
                {s.value.toLocaleString()}
              </text>
              <text x={x + bw / 2} y={base + 14} textAnchor="middle" fontSize="10" fill="#868AA0">
                {s.label}
              </text>
              <text
                x={x + bw / 2}
                y={base + 28}
                textAnchor="middle"
                fontSize="10"
                fontWeight="600"
                fill={s.neg ? "oklch(60% 0.18 25)" : "oklch(52% 0.15 150)"}
              >
                {s.delta}
              </text>
            </g>
          );
        })}
      </svg>
    </ChartShell>
  );
}

// Progress row
export function ProgressRow({ label, pct, value }: { label: string; pct: number; value: string }) {
  const reduced = usePrefersReducedMotion();
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
      <div style={{ width: 110, fontSize: 12, color: "var(--ink-2)" }}>{label}</div>
      <div style={{ flex: 1, height: 6, borderRadius: 999, background: "var(--line-2)", overflow: "hidden" }}>
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            background: "var(--accent)",
            borderRadius: 999,
            transformOrigin: "left",
            transform: reduced ? "scaleX(1)" : "scaleX(0)",
            animation: reduced ? undefined : "progress-x 0.55s cubic-bezier(0.25, 0.1, 0.25, 1) 0.12s forwards",
          }}
        />
      </div>
      <div style={{ width: 40, textAlign: "right", fontSize: 12, fontWeight: 600 }}>{value}</div>
    </div>
  );
}

// Sparkline
export function Spark({ values, color = ACCENT, width = 110, height = 34 }: { values: number[]; color?: string; width?: number; height?: number }) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const xPos = (i: number) => (i / (values.length - 1)) * width;
  const yPos = (v: number) => height - ((v - min) / (max - min || 1)) * (height - 4) - 2;
  const d = values.map((v, i) => `${i === 0 ? "M" : "L"} ${xPos(i)},${yPos(v)}`).join(" ");
  const ref = useRef<SVGPathElement | null>(null);
  usePathDraw(ref, true, 900);

  return (
    <ChartShell delay={80} style={{ width: "100%", minWidth: 0, maxWidth: width, overflow: "hidden" }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        preserveAspectRatio="xMinYMin meet"
        style={{ display: "block", maxWidth: "100%", height: "auto", aspectRatio: `${width} / ${height}` }}
      >
        <path
          ref={ref}
          d={d}
          fill="none"
          stroke={color}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </ChartShell>
  );
}

// Bar chart
export function BarChart({ width = 620, height = 220, data }: { width?: number; height?: number; data: { label: string; value: number; hi?: boolean }[] }) {
  const max = Math.max(...data.map((d) => d.value));
  const pad = { l: 34, r: 12, t: 16, b: 28 };
  const w = width - pad.l - pad.r;
  const h = height - pad.t - pad.b;
  const bw = w / data.length - 8;
  const reduced = usePrefersReducedMotion();

  return (
    <ChartShell style={{ width: "100%", minWidth: 0, maxWidth: "100%", overflow: "hidden" }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        height="auto"
        preserveAspectRatio="xMinYMin meet"
        style={{ display: "block", maxWidth: "100%", minWidth: 0, verticalAlign: "top" }}
      >
        {[0, max / 4, max / 2, (3 * max) / 4, max].map((t, i) => (
          <g key={i}>
            <line
              x1={pad.l}
              x2={pad.l + w}
              y1={pad.t + h - (t / max) * h}
              y2={pad.t + h - (t / max) * h}
              stroke="#DEE0EC"
              strokeDasharray="2 4"
            />
            <text
              x={pad.l - 8}
              y={pad.t + h - (t / max) * h + 3}
              fontSize="10"
              fill="#868AA0"
              textAnchor="end"
            >
              {Math.round(t)}
            </text>
          </g>
        ))}
        {data.map((d, i) => {
          const bh = (d.value / max) * h;
          const x = pad.l + i * (w / data.length) + 4;
          return (
            <g key={i}>
              <g
                style={{
                  transformBox: "fill-box",
                  transformOrigin: "center bottom",
                  transform: reduced ? "scaleY(1)" : "scaleY(0)",
                  animation: reduced
                    ? undefined
                    : `funnel-bar 0.55s cubic-bezier(0.25, 0.1, 0.25, 1) ${i * 55}ms forwards`,
                }}
              >
                <rect
                  x={x}
                  y={pad.t + h - bh}
                  width={bw}
                  height={bh}
                  rx="6"
                  fill={d.hi ? "oklch(58% 0.19 275)" : "oklch(84% 0.09 275)"}
                />
              </g>
              <text
                x={x + bw / 2}
                y={height - 8}
                fontSize="10"
                fill="#868AA0"
                textAnchor="middle"
              >
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
    </ChartShell>
  );
}
