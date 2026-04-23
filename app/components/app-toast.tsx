"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

type Toast = { id: string; message: string; tone: "default" | "success" | "error" };

const ToastContext = createContext<((message: string, tone?: Toast["tone"]) => void) | null>(null);

export function useAppToast() {
  const fn = useContext(ToastContext);
  return useCallback(
    (message: string, tone: Toast["tone"] = "default") => {
      if (fn) fn(message, tone);
      else if (typeof window !== "undefined") console.info("[toast]", message);
    },
    [fn]
  );
}

export function AppToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const show = useCallback((message: string, tone: Toast["tone"] = "default") => {
    const id = `t-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    setToasts((prev) => [...prev, { id, message, tone }]);
    const ms = 3200;
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, ms);
  }, []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div
        style={{
          position: "fixed",
          bottom: 20,
          right: 20,
          zIndex: 10000,
          display: "flex",
          flexDirection: "column",
          gap: 8,
          maxWidth: 400,
          pointerEvents: "none",
        }}
        aria-live="polite"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            style={{
              pointerEvents: "auto",
              padding: "12px 16px",
              borderRadius: 12,
              fontSize: 13,
              fontWeight: 500,
              lineHeight: 1.4,
              boxShadow: "0 8px 30px rgba(22, 24, 40, 0.12)",
              border: "1px solid var(--line)",
              background: t.tone === "error" ? "oklch(98% 0.02 25)" : t.tone === "success" ? "oklch(98% 0.04 150)" : "var(--card)",
              color: t.tone === "error" ? "oklch(40% 0.15 25)" : t.tone === "success" ? "oklch(35% 0.12 150)" : "var(--ink)",
              animation: "appToastIn 0.3s ease",
            }}
          >
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
