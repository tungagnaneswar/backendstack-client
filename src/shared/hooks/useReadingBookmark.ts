"use client";

import { useSyncExternalStore } from "react";

const event = "backendstack:reading-bookmark";
const key = (account: string) => "backendstack.reading." + account;

export function rememberLesson(account: string, course: string, lesson: string) {
  try {
    localStorage.setItem(key(account), course + "/" + lesson);
    window.dispatchEvent(new Event(event));
  } catch { /* Completion history still works when browser storage is blocked. */ }
}

function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener(event, update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener(event, update);
  };
}

export function useReadingBookmark(account: string | null) {
  return useSyncExternalStore(subscribe, () => {
    try { return account ? localStorage.getItem(key(account)) : null; }
    catch { return null; }
  }, () => null);
}
