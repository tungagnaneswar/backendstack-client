"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, BookOpen, ChevronLeft, ChevronRight, Code2, Columns2, Maximize2 } from "lucide-react";
import type { ProblemDetails } from "./catalog";
import { StudyDrawer } from "@/shared/components/layout/study-navigation";
import { solutionParts } from "./solution";
import { ProblemDescription } from "./ProblemDescription";
import { usePracticeHistory } from "@/shared/hooks/usePracticeHistory";
import { colors, useSolved } from "./progress";
import type { Exercise } from "./exercises";

const Workbench = dynamic(() => import("./Workbench"), {
  ssr: false,
  loading: () => <div className="min-h-96 rounded-2xl bg-[#12212c] dark:bg-muted p-6 text-slate-200" role="status">Loading editor…</div>,
});

type Props = {
  problem: ProblemDetails;
  exercise: Exercise;
  index: number;
  links: { id: string; href: string; title: string }[];
};

const tabs = ["Problem", "Solution"] as const;

export function ProblemPage({ problem, exercise, index, links }: Props) {
  const [tab, setTab] = useState<typeof tabs[number]>("Problem");
  const [coding, setCoding] = useState(false);
  const instructionsY = useRef(0);
  const [expanded, setExpanded] = useState(false);
  const [solved] = useSolved();
  const { explanation, code } = solutionParts(problem.solution, exercise);
  const { history } = usePracticeHistory("submissions");
  const done = solved.includes(problem.id);
  const result = history[problem.id];
  const previous = links[index - 1];
  const next = links[index + 1];
  const runnable = exercise.kind !== "review";

  return (
    <div className={"mx-auto max-w-[92rem] px-3 pt-[4.5rem] sm:px-6 lg:pt-20 " +
      (runnable ? "flex flex-col pb-3 lg:h-dvh lg:min-h-[34rem] lg:pb-4 " + (coding ? "h-dvh min-h-[38rem]" : "") : "pb-12")}>
      <nav aria-label="Problem navigation" className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm font-medium">
        <div className="flex items-center gap-4">
          <Link className="hidden items-center gap-2 hover:text-primary sm:inline-flex" href={"/practice/" + problem.track}>
            <ArrowLeft size={17} /> {problem.trackLabel} problems
          </Link>
          <StudyDrawer title={problem.trackLabel + " problems"} label="Problem list"
            href={"/practice/" + problem.track} current={index}
            items={links.map(link => ({ ...link, completed: solved.includes(link.id) }))} />
        </div>
        <div className="flex items-center gap-2">
          <button aria-pressed={expanded} onClick={() => setExpanded(!expanded)}
            className="mr-2 hidden items-center gap-2 rounded-lg border bg-card px-3 py-2 text-sm font-semibold hover:border-primary lg:flex">
            {expanded ? <><Columns2 size={16} /> Split view</> : <><Maximize2 size={16} /> Expand editor</>}
          </button>
          {previous && <Link href={previous.href} aria-label={"Previous problem: " + previous.title}
            className="rounded-lg border bg-card p-2 hover:border-primary"><ChevronLeft size={16} /></Link>}
          <span className="tabular-nums text-muted-foreground">{index + 1} of {links.length}</span>
          {next && <Link href={next.href} aria-label={"Next problem: " + next.title}
            className="rounded-lg border bg-card p-2 hover:border-primary"><ChevronRight size={16} /></Link>}
        </div>
      </nav>

      <div role="group" aria-label="Workspace view" className="sticky top-14 z-20 flex gap-1 bg-background py-2 lg:hidden">
        {[false, true].map(editor => (
          <button key={String(editor)} aria-pressed={coding === editor}
            onClick={() => {
              if (coding === editor) return;
              if (editor) instructionsY.current = window.scrollY;
              setCoding(editor);
              requestAnimationFrame(() => window.scrollTo({ top: editor ? 0 : instructionsY.current, behavior: "instant" }));
            }}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border bg-card py-2.5 text-sm font-semibold aria-pressed:bg-primary aria-pressed:text-primary-foreground">
            {editor ? <><Code2 size={16} /> {exercise.kind === "review" ? "Code & review" : "Code & tests"}</> :
              <><BookOpen size={16} /> Instructions</>}
          </button>
        ))}
      </div>
      <p className={"mb-3 truncate text-sm font-semibold " + (coding ? "block" : "hidden") + (expanded ? " lg:block" : " lg:hidden")}>{problem.title}</p>
      <div className={"grid gap-4 " + (expanded ? "" : "lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] ") +
        (runnable ? "min-h-[23rem] flex-1 grid-rows-[minmax(0,1fr)]" : "items-start")}>
        <section className={"min-w-0 rounded-2xl border bg-card " + (coding ? "hidden" : "block") + (expanded ? " lg:hidden" : " lg:block") +
          (runnable ? " lg:overflow-y-auto" : "")}>
          <div className={"flex items-center gap-5 border-b bg-card px-5 sm:px-6 " + (runnable ? "lg:sticky lg:top-0 lg:z-10" : "")} role="group" aria-label="Problem information">
            {tabs.map(item => (
              <button key={item} onClick={() => setTab(item)} aria-pressed={tab === item}
                className={"border-b-2 py-4 text-sm font-semibold " + (tab === item
                  ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground")}>
                {item}
              </button>
            ))}
            {tab === "Problem" && (
              <a href="#problem-hints" className="ml-auto text-sm font-medium text-primary hover:underline">Hints</a>
            )}
          </div>
          <div className="space-y-5 p-5 sm:p-6">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className={"rounded-full px-2.5 py-1 " + colors[problem.difficulty]}>{problem.difficulty}</span>
                {problem.topics.map(topic => <span key={topic} className="rounded-md bg-muted px-2 py-1">{topic}</span>)}
              </div>
              <h1 className="text-2xl font-bold tracking-tight sm:text-[1.7rem]">{problem.title}</h1>
            </div>
            <div hidden={tab !== "Problem"}>
              <ProblemDescription problem={problem} />
            </div>
            {tab === "Solution" && (
              <>
                {explanation && <p className="whitespace-pre-line leading-7">{explanation}</p>}
                {code && (
                  <pre className="overflow-auto rounded-xl bg-neutral-900 p-4 text-sm leading-6 text-white">
                    <code>{code}</code>
                  </pre>
                )}
              </>
            )}
            <div className="flex flex-wrap gap-x-5 gap-y-3 border-t pt-4 text-sm font-medium text-muted-foreground">
              <a className="flex items-center gap-1.5 hover:text-primary" href={problem.resource} target="_blank" rel="noreferrer">
                <BookOpen size={16} /> Study resource <ArrowUpRight size={14} />
              </a>
              {problem.companyUrl !== problem.resource && (
                <a className="flex items-center gap-1 hover:underline" href={problem.companyUrl} target="_blank" rel="noreferrer">
                  Inspired by {problem.company} <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t px-5 py-4 sm:px-6">
            <span className="text-sm text-muted-foreground">
              {exercise.kind === "review" ? (done ? "Self-reviewed" : "Use the review checklist") :
                result === "passed" ? "Tests passed on this browser" : result === "retry" ? "Retry this problem" :
                done ? "Previously marked complete" : "Submit to check your solution"}
            </span>
            <Link className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
              href={next?.href ?? "/practice"}>{next ? "Next problem" : "All problems"} <ChevronRight size={16} /></Link>
          </div>
        </section>
        <div id="practice-editor" className={"min-w-0 lg:block lg:rounded-2xl " + (coding ? "block " : "hidden ") +
          (runnable ? "min-h-0 [--editor-height:100%]" : expanded ? "lg:[--editor-height:55dvh]" : "lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto")}>
          <Workbench key={problem.id} id={problem.id} problemRevision={problem.revision} exercise={exercise} next={next} />
        </div>
      </div>
    </div>
  );
}
