import Link from "next/link";
import { useEffect, useImperativeHandle, useMemo, useRef, useState, type Ref } from "react";
import { ArrowRight, Check, ChevronUp, CircleCheck, CircleX, LoaderCircle, Play, Send, Square, X } from "lucide-react";
import { DownloadJava } from "./Checks";
import { useLearning } from "@/shared/context/LearningContext";
import { usePracticeHistory } from "@/shared/hooks/usePracticeHistory";
import { useSolved } from "./progress";
import { execute } from "./runner/execute";
import { passed, preview, testsFor, type CaseResult, type Mode, type Report, type Runnable } from "./runner/results";

type Attempt = { code: string; mode: Mode; report: Report; duration: number };
export type RunnerControls = { start: (mode: Mode) => void };
type Props = { revision: number; id: string; code: string; exercise: Runnable; ref: Ref<RunnerControls>; next?: { href: string; title: string } };

export function TestRunner({ id, code, exercise, revision, ref, next }: Props) {
  const { store } = useLearning();
  const submissions = usePracticeHistory("submissions");
  const [, setSolved] = useSolved();
  const controller = useRef<AbortController | null>(null);
  const [busy, setBusy] = useState<Mode>();
  const [attempt, setAttempt] = useState<Attempt>();
  const samples = useMemo(() => preview(testsFor(exercise, "run")), [exercise]);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const total = exercise.kind === "java" ? exercise.tests.length : exercise.cases.length;

  // An edit, reset or route change invalidates an in-flight attempt.
  useEffect(() => () => controller.current?.abort(), [code]);
  useImperativeHandle(ref, () => ({ start }));

  async function start(mode: Mode) {
    if (controller.current || !code.trim()) return;
    const request = new AbortController();
    const started = performance.now();
    function finish(report: Report, interruption?: string) {
      const duration = Math.round(performance.now() - started);
      if (!request.signal.aborted) setAttempt({ mode, report, code, duration });
      if (!store.account) return;
      store.attempt(id, {
        requestId: crypto.randomUUID(), revision, mode, duration,
        statuses: interruption ? [] : report.cases.map(test => test.status),
        interruption,
      });
    }
    controller.current = request;
    setOpen(true);
    setBusy(mode);
    setAttempt(undefined);
    try {
      const report = await execute(testsFor(exercise, mode), code, request.signal);
      if (request.signal.aborted) return;
      finish(report, report.error ? "error" : undefined);
      if (mode === "submit") {
        submissions.record(id, passed(report) ? "passed" : "retry");
        if (!store.account && passed(report)) setSolved(id, true);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Could not finish this attempt.";
      const report = { cases: [], error: message };
      finish(report, request.signal.aborted ? "stopped" : message.startsWith("Time limit") ? "timeout" : "error");
    } finally {
      controller.current = null;
      setBusy(undefined);
    }
  }

  const current = attempt?.code === code ? attempt : undefined;
  useEffect(() => {
    if (results.current) results.current.scrollTop = 0;
  }, [busy, current]);
  const report = current?.report;
  const count = report?.cases.filter(test => test.status === "passed").length;
  const summary = current?.mode === "submit" ? "Accepted" : "Examples passed";
  const failed = report?.cases.some(test => test.status === "error") ? "Runtime error" : "Wrong answer";

  return (
    <>
      <div className={"flex shrink-0 items-center justify-between gap-1 border-t py-2.5 pl-2 sm:pl-4 " +
        // Leave room for the Next.js development indicator in the bottom corner.
        (process.env.NODE_ENV === "development" && !open ? "pr-12" : "pr-2 sm:pr-4")}>
        <button ref={toggle} type="button" aria-expanded={open} aria-controls="practice-results"
          onClick={() => setOpen(!open)}
          className="flex items-center gap-1 rounded-lg px-1 py-2 text-sm font-semibold hover:bg-muted sm:gap-2 sm:px-2">
          <ChevronUp size={17} className={"shrink-0 transition-transform " + (open ? "rotate-180" : "")} />
          <span className="max-[22rem]:sr-only">Test cases</span>
          {!open && report && (passed(report)
            ? <CircleCheck aria-label="Passed" size={16} className="text-primary" />
            : <CircleX aria-label="Failed" size={16} className="text-rose-500" />)}
        </button>
        <div className="flex items-center gap-1.5 text-sm font-semibold sm:gap-2">
          {busy ? (
            <button onClick={() => controller.current?.abort()} className="flex items-center gap-2 rounded-lg border px-2.5 py-2 hover:bg-muted sm:px-4">
              <Square size={14} /> Stop
            </button>
          ) : <>
            <button onClick={() => start("run")} disabled={!code.trim()}
              aria-keyshortcuts="Control+Enter Meta+Enter" title="Run examples (Ctrl or ⌘ + Enter)"
              className="flex items-center gap-2 rounded-lg border px-2.5 py-2 hover:bg-muted sm:px-4 disabled:opacity-50">
              <Play size={15} /> Run
            </button>
            <button onClick={() => start("submit")} disabled={!code.trim()}
              aria-keyshortcuts="Control+Shift+Enter Meta+Shift+Enter" title="Submit all cases (Ctrl or ⌘ + Shift + Enter)"
              className="flex items-center gap-2 rounded-lg border border-primary bg-primary px-2.5 py-2 text-primary-foreground sm:px-4 hover:brightness-110 disabled:opacity-50">
              <Send size={15} /> Submit
            </button>
          </>}
        </div>
      </div>

      <div id="practice-results" inert={!open} role="region" aria-label="Test results"
        onKeyDown={event => {
          if (event.key === "Escape") {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
        className={"shrink-0 overflow-hidden transition-[height] duration-200 ease-out " +
          (open ? "h-[min(47%,26rem)]" : "h-0")}>
        <div ref={results} className="h-full space-y-3 overflow-y-auto overscroll-contain px-3 pb-4 sm:px-4">
          <div role="status" className="text-sm">
            {busy ? (
              <p className="flex items-center gap-2 text-primary"><LoaderCircle className="animate-spin" size={16} />
                {busy === "run" ? "Running examples…" : "Checking all cases…"} The first run loads {exercise.kind === "sql" ? "PostgreSQL" : "Java"}.
              </p>
            ) : report?.error ? (
              <pre className="max-h-48 overflow-auto whitespace-pre-wrap break-words rounded-lg border border-rose-500/30 bg-rose-500/5 p-3 text-sm">{report.error}</pre>
            ) : report ? (
              <p className={"flex flex-wrap items-center gap-2 rounded-lg px-3 py-2 font-semibold " + (passed(report)
                ? "bg-primary/10 text-primary" : "bg-rose-500/10 text-rose-700 dark:text-rose-300")}>
                {passed(report) ? <CircleCheck size={17} /> : <CircleX size={17} />}
                {passed(report) ? summary : failed} · {count} of {report.cases.length} passed
                <span title="Total time including runtime startup" className="ml-auto text-xs tabular-nums">{(current.duration / 1000).toFixed(2)} s</span>
              </p>
            ) : (
              <p className="text-xs leading-5 text-muted-foreground">
                {attempt && "Draft changed. "}Run checks {samples.length} examples. Submit checks all {total} cases and saves your result.
                <span className="hidden xl:inline"> Run with <kbd className="rounded border px-1">Ctrl / ⌘ + Enter</kbd></span>
              </p>
            )}
          </div>

          {current?.mode === "submit" && report && passed(report) && (
            <Link href={next?.href ?? "/practice"} className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              {next ? "Next · " + next.title : "Back to all problems"} <ArrowRight size={15} />
            </Link>
          )}
          {report?.console && <details>
            <summary className="cursor-pointer text-sm font-semibold">Console output</summary>
            <pre className="max-h-32 overflow-auto p-2 text-xs">{report.console}</pre>
          </details>}
          <CaseList key={current?.mode ?? "examples"} cases={report?.cases.length ? report.cases : samples} />
          {exercise.kind === "java" && <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-3 text-xs text-muted-foreground">
            <span>{id === "stock-race" ? "Use a local JDK to test real parallel execution." : "Browser Java supports a subset of JDK APIs."}</span>
            <DownloadJava exercise={exercise} code={code} />
          </div>}
        </div>
      </div>
    </>
  );
}

function CaseList({ cases }: { cases: CaseResult[] }) {
  const [selected, setSelected] = useState(() => Math.max(0, cases.findIndex(test =>
    test.status === "failed" || test.status === "error")));
  const active = cases[selected] ?? cases[0];
  if (!active) return <p className="text-sm text-muted-foreground">No test cases available.</p>;

  return (
    <div>
      <div role="group" aria-label="Select test case" className="flex flex-wrap gap-2">
        {cases.map((test, index) => (
          <button key={test.name} onClick={() => setSelected(index)} aria-pressed={active === test}
            aria-label={`Case ${index + 1}, ${test.name}, ${test.status}`}
            className={"flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold " +
              (active === test ? "border-primary/40 bg-primary/10 text-primary" : "hover:bg-muted")}>
            {test.status === "passed" && <Check size={14} className="text-primary" />}
            {(test.status === "failed" || test.status === "error") && <X size={14} className="text-rose-500" />}
            Case {index + 1}
          </button>
        ))}
      </div>
      <h3 className="mb-2 mt-4 text-sm font-semibold">{active.name}</h3>
      <Value label="Input" value={active.input} />
      <div className={"mt-3 grid gap-3 " + (active.actual !== undefined ? "sm:grid-cols-2" : "")}>
        <Value label="Expected" value={active.expected} />
        {active.actual !== undefined && <Value label="Your output" value={active.actual} mismatch={active.status !== "passed"} />}
      </div>
    </div>
  );
}

function Value({ label, value, mismatch }: { label: string; value: string; mismatch?: boolean }) {
  return <div className="min-w-0">
    <p className="mb-1 text-xs font-medium text-muted-foreground">{label}</p>
    <pre className={"max-h-44 overflow-auto whitespace-pre-wrap break-words rounded-lg p-3 text-xs leading-5 " +
      (mismatch ? "bg-rose-500/10 text-rose-800 dark:text-rose-200" : "bg-muted")}>{value || "(empty)"}</pre>
  </div>;
}
