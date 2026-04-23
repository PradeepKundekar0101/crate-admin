"use client";

import { useEffect, useState } from "react";

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const fn = () => setReduced(mq.matches);
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);
  return reduced;
}

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

/**
 * Staggered fade + slide for cards and sections (respects reduced motion).
 */
export function Enter({
  children,
  delay = 0,
  className,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const reduced = usePrefersReducedMotion();
  return (
    <div
      className={className}
      style={{
        opacity: reduced ? 1 : 0,
        transform: reduced ? "none" : "translateY(10px)",
        animation: reduced
          ? undefined
          : `enter-up 0.55s cubic-bezier(0.25, 0.1, 0.25, 1) ${delay}ms forwards`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/**
 * Counts a numeric value on mount. Pass `formatter` for currency, %, etc.
 */
export function CountUp({
  value,
  duration = 900,
  formatter,
  style,
  className,
}: {
  value: number;
  duration?: number;
  formatter: (n: number) => string;
  style?: React.CSSProperties;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();
  const [display, setDisplay] = useState(reduced ? value : 0);

  useEffect(() => {
    if (reduced) {
      setDisplay(value);
      return;
    }
    const start = performance.now();
    let frame: number;
    const from = 0;
    const to = value;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = easeOutCubic(t);
      setDisplay(from + (to - from) * eased);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value, duration, reduced]);

  return (
    <span className={className} style={{ fontVariantNumeric: "tabular-nums", ...style }}>
      {formatter(display)}
    </span>
  );
}
