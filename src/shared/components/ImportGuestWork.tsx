"use client";

import { useState } from "react";
import { accountRequest, useLearning } from "@/shared/context/LearningContext";
import { browserKeys, readBrowserValue, type BrowserKey } from "@/shared/constants/storage";
import { readProgress } from "@/shared/lib/progress";

function ids(key: BrowserKey): string[] {
  const value = JSON.parse(readBrowserValue(key) ?? "[]");
  return Array.isArray(value) ? value.filter(id => typeof id === "string") : [];
}

export function ImportGuestWork() {
  const { store } = useLearning();
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function importGuest() {
    if (!store.account || busy) return;
    try {
      const data = {
        lessons: readProgress(readBrowserValue(browserKeys.progress)).completedLessons,
        jobs: ids(browserKeys.jobs),
        pins: ids(browserKeys.pins),
        solved: ids(browserKeys.solved),
      };
      const count = Object.values(data).reduce((sum, items) => sum + items.length, 0);
      if (!count) return setStatus("No guest work found on this browser.");
      if (!window.confirm("Import " + count + " saved items from this browser? Continue only if this is your own guest work.")) return;
      setBusy(true);
      const result = await accountRequest<{ added: number }>(store.account, "/import", "POST", data);
      store.refresh();
      setStatus(result.added + " new items imported. Duplicates and unavailable items were skipped.");
    } catch {
      setStatus("Import failed. The browser copy is unchanged. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="space-y-3 rounded-2xl border bg-card p-6 text-sm">
      <h2 className="font-bold">Guest progress</h2>
      <p>Copy completed lessons, solved problems, saved jobs and pins from this browser. New completions count toward today’s streak. Guest drafts can be imported separately in the editor.</p>
      <button className="rounded-lg border px-4 py-2 font-semibold" disabled={busy} onClick={importGuest}>
        {busy ? "Importing…" : "Import my browser progress"}
      </button>
      <p role="status">{status}</p>
    </section>
  );
}
