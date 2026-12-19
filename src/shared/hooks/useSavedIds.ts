"use client";

import { useSyncExternalStore } from "react";
import { browserKeys, readBrowserValue } from "../constants/storage";
import { useLearning, type List } from "../context/LearningContext";

export function createSavedIdsHook(list: List, defaults: string[] = []) {
  const key = browserKeys[list];
  let ids = defaults;
  let raw: string | null = null;
  let memoryOnly = false;

  function snapshot() {
    if (memoryOnly) return ids;
    try {
      const stored = readBrowserValue(key);
      if (raw !== stored) {
        raw = stored;
        const parsed = stored && JSON.parse(stored);
        ids = Array.isArray(parsed) ? parsed.filter(item => typeof item === "string") : defaults;
      }
    } catch {
      ids = defaults;
    }
    return ids;
  }

  function subscribe(notify: () => void) {
    window.addEventListener("storage", notify);
    window.addEventListener(key, notify);
    return () => {
      window.removeEventListener("storage", notify);
      window.removeEventListener(key, notify);
    };
  }

  function toggle(id: string, saved?: boolean) {
    const previous = snapshot();
    const exists = previous.includes(id);
    if (exists === saved) return;
    ids = exists ? previous.filter(value => value !== id) : [...previous, id];
    raw = JSON.stringify(ids);
    try {
      localStorage.setItem(key, raw);
      memoryOnly = false;
    } catch {
      memoryOnly = true;
    }
    window.dispatchEvent(new Event(key));
  }

  return function useSavedIds() {
    const { store, data } = useLearning();
    const guest = !store.account && !store.checking;
    const local = useSyncExternalStore(subscribe, guest ? snapshot : () => defaults, () => defaults);
    const save = (id: string, saved?: boolean) => store.toggle(list, id, saved);
    return [guest ? local : data[list], guest ? toggle : save] as const;
  };
}
