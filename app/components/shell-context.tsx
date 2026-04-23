"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const BP = 1024;

type ShellValue = {
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
  isNarrow: boolean;
};

const ShellContext = createContext<ShellValue | null>(null);

export function ShellProvider({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isNarrow, setIsNarrow] = useState(false);

  useEffect(() => {
    const q = window.matchMedia(`(max-width: ${BP - 1}px)`);
    const apply = () => {
      setIsNarrow(q.matches);
      if (!q.matches) setMobileOpen(false);
    };
    apply();
    q.addEventListener("change", apply);
    return () => q.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (isNarrow && mobileOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isNarrow, mobileOpen]);

  return <ShellContext.Provider value={{ mobileOpen, setMobileOpen, isNarrow }}>{children}</ShellContext.Provider>;
}

export function useShell(): ShellValue {
  const v = useContext(ShellContext);
  if (v) return v;
  return { mobileOpen: false, setMobileOpen: () => {}, isNarrow: false };
}
