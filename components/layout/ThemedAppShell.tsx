"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { BottomNav } from "@/components/layout/BottomNav";
import { useEffect, useState } from "react";

type AppColorMode = "dark" | "light";

const routeThemes: Array<[string, string]> = [
  ["/vocabulary", "vocabulary"],
  ["/phrasal-verbs", "phrasal-verbs"],
  ["/idioms", "idioms"],
  ["/sentences/phrasal-verbs", "phrasal-verbs"],
  ["/sentences", "sentences"],
  ["/games", "games"],
  ["/grammar", "grammar"],
  ["/words", "words"],
  ["/recall", "words"],
  ["/profile", "profile"],
  ["/store", "store"],
  ["/premium", "store"],
  ["/more", "more"],
  ["/technical-support", "more"],
  ["/about", "more"],
  ["/contact", "more"],
  ["/delete-account", "more"],
  ["/auth", "words"],
  ["/home", "home"]
];

function getRouteTheme(pathname: string) {
  return routeThemes.find(([prefix]) => pathname === prefix || pathname.startsWith(`${prefix}/`))?.[1] ?? "home";
}

export function ThemedAppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [mode, setMode] = useState<AppColorMode>("dark");
  const pageMode = mode;

  useEffect(() => {
    const readStoredMode = () => {
      const storedMode = window.localStorage.getItem("app-color-mode");
      if (storedMode === "light" || storedMode === "dark") setMode(storedMode);
    };
    const onThemeChange = (event: Event) => {
      const nextMode = (event as CustomEvent<AppColorMode>).detail;
      if (nextMode === "light" || nextMode === "dark") setMode(nextMode);
    };
    readStoredMode();
    window.addEventListener("app-color-mode-change", onThemeChange);
    window.addEventListener("storage", readStoredMode);
    return () => {
      window.removeEventListener("app-color-mode-change", onThemeChange);
      window.removeEventListener("storage", readStoredMode);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", pageMode === "dark");
  }, [pageMode]);

  useEffect(() => {
    return () => {
      // The public landing page keeps its original dark appearance.
      document.documentElement.classList.add("dark");
    };
  }, []);

  return (
    <div className="app-shell" data-theme={getRouteTheme(pathname)} data-color-mode={pageMode}>
      <main className="flex-1">{children}</main>
      <BottomNav />
    </div>
  );
}
