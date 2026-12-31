"use client";

import { useEffect, useState } from "react";
import { accountRequest, useLearning } from "@/shared/context/LearningContext";

type Props = {
  saved?: boolean;
  questionId: string;
  answer: string;
  sessionId?: string | null;
  personalityId?: string;
  score?: number | null;
  feedback?: string | null;
};

type Saved = {
  question: string;
  answer: string;
  score?: number | null;
  personalityId?: string;
  personalityName?: string;
  savedAt: string;
};

export function SavedAnswers(props: Props) {
  const { store } = useLearning();
  return store.account ? <Answers key={store.account} account={store.account} {...props} /> : null;
}

function Answers({
  account,
  saved,
  questionId,
  answer,
  sessionId,
  personalityId,
  score,
  feedback,
}: Props & { account: string }) {
  const [history, setHistory] = useState<Saved[]>([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    let active = true;
    accountRequest<Saved[]>(account, "/interviews")
      .then((rows) => {
        if (active) setHistory(rows);
      })
      .catch(() => {
        if (active) setMessage("Unable to load saved answers.");
      });
    return () => {
      active = false;
    };
  }, [account, revision]);

  async function save() {
    setBusy(true);
    try {
      await accountRequest(account, "/interviews", "POST", {
        questionId,
        answer,
        sessionId: sessionId || undefined,
        personalityId: personalityId || undefined,
        score: score ?? undefined,
        feedback: feedback || undefined,
      });
      setMessage("Transcript & session personality saved.");
      setRevision((n) => n + 1);
    } catch {
      setMessage("Unable to save the transcript. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-2 text-sm">
      {saved ? <p>Round saved to your account.</p> : <><button
        onClick={save}
        disabled={busy || !answer.trim() || answer.length > 12000}
        className="rounded-lg border px-3 py-2 font-semibold disabled:opacity-50"
      >
        {busy ? "Saving…" : "Save transcript to my account"}
      </button>
      <p className="text-xs text-muted-foreground">
        Save this answer for review. Grading may already have stored the transcript and feedback in your interview history.
      </p>
      </>}
      <p role="status">{message}</p>
      {!!history.length && (
        <details>
          <summary className="cursor-pointer font-semibold">Recent saved answers</summary>
          {history.map((item, idx) => (
            <article key={`${item.savedAt}-${idx}`} className="mt-3 border-t pt-3 space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <strong>{item.question}</strong>
                <div className="flex items-center gap-1.5 text-[11px]">
                  {item.personalityName && (
                    <span className="px-2 py-0.5 rounded-full bg-muted border border-border text-muted-foreground">
                      {item.personalityName}
                    </span>
                  )}
                  {typeof item.score === "number" && (
                    <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary font-semibold">
                      {item.score}/100
                    </span>
                  )}
                </div>
              </div>
              <p className="whitespace-pre-wrap break-words text-muted-foreground">{item.answer}</p>
            </article>
          ))}
        </details>
      )}
    </div>
  );
}
