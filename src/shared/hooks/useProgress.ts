"use client";

import { useSyncExternalStore } from "react";
import { browserKeys, readBrowserValue } from "../constants/storage";
import { useLearning } from "../context/LearningContext";
import { accountProgress, markComplete, readProgress } from "../lib/progress";
export type { UserProgress } from "../lib/progress";

const key = browserKeys.progress;
const event = "lesson-progress";
const initial = readProgress(null);
let cached = initial;
let raw: string | null = null;
let memoryOnly = false;

function snapshot() {
  if (memoryOnly) return cached;
  try {
    const value = readBrowserValue(key);
    if (value !== raw) {
      raw = value;
      cached = readProgress(value);
    }
  } catch {
    memoryOnly = true;
  }
  return cached;
}

function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(event, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(event, notify);
  };
}

function completeLesson(course: string, lesson: string) {
  const previous = snapshot();
  const next = markComplete(previous, course + "/" + lesson);
  if (next === previous) return;
  cached = next;
  raw = JSON.stringify(next);
  try {
    localStorage.setItem(key, raw);
    memoryOnly = false;
  } catch {
    memoryOnly = true;
  }
  window.dispatchEvent(new Event(event));
}

export function useProgress() {
  const { store, data, loaded } = useLearning();
  const guest = !store.account && !store.checking;
  const local = useSyncExternalStore(subscribe, guest ? snapshot : () => initial, () => initial);
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const progress = guest ? local : accountProgress(data.lessons, data.badges);
  return {
    progress, completeLesson: guest ? completeLesson : store.complete,
    isLoaded: guest ? hydrated : loaded,
    isLessonCompleted: (course: string, lesson: string) =>
      progress.completedLessons.includes(course + "/" + lesson),
  };
}
