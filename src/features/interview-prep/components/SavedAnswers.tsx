"use client";

import { useEffect, useState } from "react";
import { accountRequest, useLearning } from "@/shared/context/LearningContext";

type Props = { questionId: string; answer: string };
type Saved = { question: string; answer: string; savedAt: string };

export function SavedAnswers(props: Props) {
  const { store } = useLearning();
  return store.account ? <Answers key={store.account} account={store.account} {...props} /> : null;
}

function Answers({ account, questionId, answer }: Props & { account: string }) {
  const [history, setHistory] = useState<Saved[]>([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    let active = true;
    accountRequest<Saved[]>(account, "/interviews")
      .then(rows => { if (active) setHistory(rows); })
      .catch(() => { if (active) setMessage("Unable to load saved answers."); });
    return () => { active = false; };
  }, [account, revision]);

  async function save() {
    setBusy(true);
    try {
      await accountRequest(account, "/interviews", "POST", { questionId, answer });
      setMessage("Transcript saved.");
      setRevision(n => n + 1);
    } catch {
      setMessage("Unable to save the transcript. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-2 text-sm">
      <button onClick={save} disabled={busy || !answer.trim() || answer.length > 12000}
        className="rounded-lg border px-3 py-2 font-semibold disabled:opacity-50">
        {busy ? "Saving…" : "Save transcript to my account"}
      </button>
      <p className="text-xs text-muted-foreground">Saving is optional. Only the question and text are stored. Audio stays out of your account.</p>
      <p role="status">{message}</p>
      {!!history.length && <details>
        <summary className="cursor-pointer font-semibold">Recent saved answers</summary>
        {history.map(item => <article key={item.savedAt} className="mt-3 border-t pt-3">
          <strong>{item.question}</strong>
          <p className="whitespace-pre-wrap break-words">{item.answer}</p>
        </article>)}
      </details>}
    </div>
  );
}
