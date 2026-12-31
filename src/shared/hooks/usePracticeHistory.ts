"use client";

import { useMemo, useSyncExternalStore } from "react";
import { useLearning } from "../context/LearningContext";

type Result = "passed" | "retry";
type History = Record<string, Result>;
const changed = "backendstack:practice-history";
const fallback = new Map<string, string>();

function read(key: string) {
  try { return fallback.get(key) ?? localStorage.getItem(key); }
  catch { return fallback.get(key) ?? null; }
}

function parse(raw: string | null): History {
  try {
    const value = JSON.parse(raw ?? "{}");
    return Object.fromEntries(Object.entries(value).filter(([, result]) =>
      result === "passed" || result === "retry")) as History;
  } catch { return {}; }
}

function subscribe(notify: () => void) {
  window.addEventListener(changed, notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener(changed, notify);
    window.removeEventListener("storage", notify);
  };
}

// Local outcomes supplement the existing synced completion list, which also
// contains manual marks. Never infer a passing test from a manual mark.
export function usePracticeHistory(area: "submissions" | "incidents" | "project") {
  const { store } = useLearning();
  const key = "backendstack." + area + "." + (store.account ?? "guest");
  const raw = useSyncExternalStore(subscribe, () => store.checking ? null : read(key), () => null);
  const history = useMemo(() => parse(raw), [raw]);

  function record(id: string, result: Result | null) {
    if (store.checking) return;
    const next = parse(read(key));
    if (result) next[id] = result;
    else delete next[id];
    const value = JSON.stringify(next);
    try {
      localStorage.setItem(key, value);
      fallback.delete(key);
    } catch { fallback.set(key, value); }
    window.dispatchEvent(new Event(changed));
  }

  return { history, record, checking: store.checking };
}
