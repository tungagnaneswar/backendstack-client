"use client";

import { useEffect, useState } from "react";
import { accountRequest, useLearning } from "@/shared/context/LearningContext";
import { apiClient } from "@/shared/api/client";

export function LessonFeedback({ course, lesson }: { course: string; lesson: string }) {
  const { store } = useLearning();
  const account = store.account;
  const [feedback, setFeedback] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "failed">("idle");

  useEffect(() => {
    if (!account) return;
    // A visit is an engagement signal. It never marks a lesson complete.
    let timer: number | undefined;
    const schedule = () => {
      window.clearTimeout(timer);
      if (document.visibilityState !== "visible") return;
      timer = window.setTimeout(() => {
        document.removeEventListener("visibilitychange", schedule);
        void accountRequest(account, "/lessons/visit", "POST", { course, lesson }).catch(() => {});
      }, 5000);
    };
    document.addEventListener("visibilitychange", schedule);
    schedule();
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [account, course, lesson]);

  async function submit() {
    if (feedback.trim().length < 5 || status === "saving") return;
    setStatus("saving");
    try {
      await apiClient.post("/support/feedback", {
        category: "lesson", feedback: "[" + course + "/" + lesson + "] " + feedback.trim(),
      });
      setStatus("done");
    } catch { setStatus("failed"); }
  }

  return <details className="my-7 rounded-xl border bg-card p-4 text-sm">
    <summary className="cursor-pointer font-semibold">Suggest a correction or tell us what was unclear</summary>
    {status === "done" ? <p role="status" className="mt-3">Thanks for helping improve this lesson.</p> :
      <form className="mt-4 space-y-3" onSubmit={event => { event.preventDefault(); void submit(); }}>
        <label className="block">Which example or explanation should we improve?
          <textarea required minLength={5} maxLength={1200} rows={3} value={feedback}
            onChange={event => setFeedback(event.target.value)} className="mt-2 block w-full rounded-lg border bg-background p-3" />
        </label>
        <p className="text-muted-foreground">We include the lesson name. Leave out passwords, private code and personal information.</p>
        {status === "failed" && <p role="alert">Unable to send feedback. Please try again.</p>}
        <button disabled={status === "saving" || feedback.trim().length < 5} className="rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground disabled:opacity-50">
          {status === "saving" ? "Sending…" : "Send feedback"}
        </button>
      </form>}
  </details>;
}
