"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { usePracticeHistory } from "@/shared/hooks/usePracticeHistory";
import { needsReview, problemPath, type ProblemDetails, type ProblemSummary } from "@/features/practice/catalog";
import { ProblemDescription } from "@/features/practice/ProblemDescription";
import type { Exercise } from "@/features/practice/exercises";

const Workbench = dynamic(() => import("@/features/practice/Workbench"), {
  ssr: false, loading: () => <p role="status">Loading editor…</p>,
});

type Task = { problem: ProblemDetails; exercise: Exercise };

function InlineTask({ path }: { path: string }) {
  const [task, setTask] = useState<Task>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("/api/catalog" + path, { signal: controller.signal });
        const result = await response.json();
        if (!response.ok || !result.success || !result.data?.exercise) throw new Error();
        setTask(result.data);
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    }
    void load();
    return () => controller.abort();
  }, [path]);

  if (failed) return <p role="alert">Couldn’t load the editor. Open the full problem to try again.</p>;
  if (!task) return <p role="status">Loading problem…</p>;
  return (
    <div className="space-y-5">
      <ProblemDescription problem={task.problem} />
      <Workbench id={task.problem.id} problemRevision={task.problem.revision} exercise={task.exercise} />
    </div>
  );
}

export function LessonPractice({ problems, open, setOpen }: {
  problems: ProblemSummary[];
  open?: string;
  setOpen: (id?: string) => void;
}) {
  const { history } = usePracticeHistory("submissions");
  if (!problems.length) return null;
  return (
    <section id="lesson-practice" className="mt-12 scroll-mt-24 border-t pt-7" aria-labelledby="related-practice">
      <h2 id="related-practice" className="text-2xl font-bold tracking-tight">Practice this lesson</h2>
      <ul className="mt-4 space-y-3">
        {problems.map(problem => {
          const path = problemPath(problem);
          const active = open === problem.id;
          const result = history[problem.id];
          const status = result === "passed" ? "Tests passed" : result === "retry" ? "Retry" : "Run in this lesson";
          return (
            <li key={problem.id} className="min-w-0 rounded-xl border bg-card">
              <button type="button" id={"exercise-" + problem.id} aria-expanded={active} onClick={() => setOpen(active ? undefined : problem.id)}
                className="flex w-full items-center justify-between gap-3 rounded-xl p-4 text-left hover:bg-muted">
                <span>
                  <span className="block text-sm font-medium text-primary">
                    {problem.difficulty} · {needsReview(problem.track) ? "Self-review" : status}
                  </span>
                  <span className="font-semibold">{problem.title}</span>
                </span>
                <ChevronDown size={20} className={active ? "rotate-180" : ""} aria-hidden />
              </button>
              {active && <div className="space-y-4 border-t p-3 sm:p-5">
                <Link className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                  href={path}>Open full problem <ArrowUpRight size={16} aria-hidden /></Link>
                <InlineTask path={path} />
                <button type="button" className="text-sm font-semibold text-primary underline" onClick={() => {
                  setOpen(undefined);
                  const toggle = document.getElementById("exercise-" + problem.id);
                  toggle?.focus();
                  toggle?.scrollIntoView({ block: "center" });
                }}>Close exercise</button>
              </div>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
