"use client";

import { createContext, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import { apiClient } from "../api/client";
import { useAuth } from "./AuthContext";

export type List = "pins" | "solved";
export type Lesson = { key: string; at: string; xp: number };
type Data = Record<List, string[]> & { joined: string | null; lessons: Lesson[]; badges: string[]; darkMode: boolean | null };
type Snapshot = { data: Data; loaded: boolean; pending: boolean; error: string };
const empty: Data = { joined: null, pins: [], solved: [], lessons: [], badges: [], darkMode: null };

export async function accountRequest<T>(account: string, path: string, method = "GET", data?: unknown) {
  const response = await apiClient.request<{ data: T }>({
    url: "/learning" + path, method, data, headers: { "X-Account-Id": account },
  });
  return response.data.data;
}

// A store belongs to a single session. Responses from a previous user cannot
// replace the current user's state, even if logout happens during a save.
function createStore(account: string | null, checking: boolean) {
  const listeners = new Set<() => void>();
  let snapshot: Snapshot = { data: empty, loaded: !account && !checking, pending: false, error: "" };
  let queue = Promise.resolve();
  let outstanding = 0;

  function update(patch: Partial<Snapshot>) {
    snapshot = { ...snapshot, ...patch };
    listeners.forEach(listener => listener());
  }

  // Serialize changes so rapid toggles observe the previous committed state.
  function sync(change?: (data: Data) => Promise<unknown>, refresh = true) {
    if (!account) return;
    const id = account;
    outstanding++;
    update({ pending: true });
    queue = queue.then(async () => {
      try {
        if (change) await change(snapshot.data);
        if (!refresh && snapshot.loaded && !snapshot.error) return;
        const data = await accountRequest<Data>(id, "");
        update({ data, loaded: true, error: "" });
      } catch {
        update({ error: change
          ? "Could not confirm your changes. Refresh your account data and try again."
          : "Could not load your account data." });
      } finally {
        outstanding--;
        update({ pending: outstanding > 0 });
      }
    });
  }

  return {
    account, checking,
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
    snapshot: () => snapshot,
    refresh: () => sync(),
    complete(course: string, lesson: string) {
      if (account) sync(() => accountRequest(account, "/lessons", "PUT", { course, lesson }));
    },
    toggle(list: List, id: string, value?: boolean) {
      if (account) sync(data => accountRequest(account, "/lists/" + list + "/" + encodeURIComponent(id),
        "PUT", { saved: value ?? !data[list].includes(id) }));
    },
    attempt(problem: string, report: { requestId: string; revision: number; mode: "run" | "submit";
      duration: number; statuses: string[]; interruption?: string }) {
      // Only a passing submission can add a solve. Other attempts are write-only.
      const canSolve = report.mode === "submit" && !report.interruption && report.statuses.length > 0
        && report.statuses.every(status => status === "passed");
      if (account) sync(() => accountRequest(account, "/attempts/" + encodeURIComponent(problem), "POST", report), canSolve);
    },
    theme(darkMode: boolean) {
      if (account) sync(() => accountRequest(account, "/theme", "PUT", { darkMode }));
    },
  };
}

const LearningContext = createContext<ReturnType<typeof createStore> | null>(null);

export function LearningProvider({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  const account = user ? String(user.id) : null;
  const store = useMemo(() => createStore(account, isLoading), [account, isLoading]);
  const state = useSyncExternalStore(store.subscribe, store.snapshot, store.snapshot);

  useEffect(() => {
    if (!account) return;
    store.refresh();
    const refresh = () => { if (!store.snapshot().pending) store.refresh(); };
    window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, [store, account]);

  return (
    <LearningContext.Provider value={store}>
      {children}
      {state.error && (
        <div role="alert" className="fixed inset-x-4 bottom-5 z-[100] mx-auto max-w-lg rounded-xl border bg-card p-4 text-sm shadow-lg">
          {state.error} <button disabled={state.pending} className="font-bold underline" onClick={store.refresh}>Refresh</button>
        </div>
      )}
    </LearningContext.Provider>
  );
}

export function useLearning() {
  const store = useContext(LearningContext);
  if (!store) throw new Error("LearningProvider missing");
  const state = useSyncExternalStore(store.subscribe, store.snapshot, store.snapshot);
  return { ...state, store };
}
