"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";

import { browserKeys } from "../constants/storage";
import { useLearning } from "./LearningContext";

type Theme = "light" | "dark";
const ThemeContext = createContext<{ theme: Theme; toggleTheme: () => void }>({
  theme: "light", toggleTheme: () => {},
});

function current(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function subscribe(notify: () => void) {
  window.addEventListener("theme-change", notify);
  return () => window.removeEventListener("theme-change", notify);
}

function applyTheme(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
  try {
    localStorage.setItem(browserKeys.theme, current());
  } catch {
    // The current page can still change themes if browser storage is disabled.
  }
  window.dispatchEvent(new Event("theme-change"));
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, current, () => "light" as const);
  const { data, store } = useLearning();
  useEffect(() => {
    if (typeof data.darkMode === "boolean" && data.darkMode !== (current() === "dark")) {
      applyTheme(data.darkMode);
    }
  }, [data.darkMode]);
  function toggleTheme() {
    const dark = current() !== "dark";
    applyTheme(dark);
    store.theme(dark);
  }
  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
