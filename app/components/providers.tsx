"use client";

import type { ReactNode } from "react";
import { AppToastProvider } from "./app-toast";
import { ShellProvider } from "./shell-context";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ShellProvider>
      <AppToastProvider>{children}</AppToastProvider>
    </ShellProvider>
  );
}
