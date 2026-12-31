import { useEffect, useRef, useState } from "react";
import { Check, LoaderCircle, Play, Send, Square, X } from "lucide-react";
import { DownloadJava } from "./Checks";
import { useLearning } from "@/shared/context/LearningContext";
import { usePracticeHistory } from "@/shared/hooks/usePracticeHistory";
import { useSolved } from "./progress";
import { execute } from "./runner/execute";
import { passed, preview, testsFor, type CaseResult, type Mode, type Report, type Runnable } from "./runner/results";

type Attempt = { code: string; mode: Mode; report: Report };
type Props = { revision: number; id: string; code: string; exercise: Runnable };

export function TestRunner({ id, code, exercise, revision }: Props) {
  const { store } = useLearning();
  const submissions = usePracticeHistory("submissions");
  const [, setSolved] = useSolved();
  const controller = useRef<AbortController | null>(null);
  const [busy, setBusy] = useState<Mode>();
  const [attempt, setAttempt] = useState<Attempt>();
  const samples = testsFor(exercise, "run");
  const total = exercise.kind === "java" ? exercise.tests.length : exercise.cases.length;

  // An edit, reset or route change invalidates an in-flight attempt.
  useEffect(() => () => controller.current?.abort(), [code]);

  async function start(mode: Mode) {
    if (controller.current) return;
    const request = new AbortController();
    const started = performance.now();
    function record(report: Report, interruption?: string) {
      if (!store.account) return;
      store.attempt(id, {
        requestId: crypto.randomUUID(), revision, mode,
        duration: Math.round(performance.now() - started),
        statuses: interruption ? [] : report.cases.map(test => test.status),
        interruption,
      });
    }
    controller.current = request;
    setBusy(mode);
    setAttempt(undefined);
    try {
      const report = await execute(testsFor(exercise, mode), code, request.signal);
      if (request.signal.aborted) return;
      setAttempt({ mode, report, code });
      record(report, report.error ? "error" : undefined);
      if (mode === "submit") {
        submissions.record(id, passed(report) ? "passed" : "retry");
        if (!store.account && passed(report)) setSolved(id, true);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Could not finish this attempt.";
      const report = { cases: [], error: message };
      record(report, request.signal.aborted ? "stopped" : message.startsWith("Time limit") ? "timeout" : "error");
      if (!request.signal.aborted) setAttempt({ mode, code, report });
    } finally {
      controller.current = null;
      setBusy(undefined);
    }
  }

  const current = attempt?.code === code ? attempt : undefined;
  const report = current?.report;
  const count = report?.cases.filter(test => test.status === "passed").length;
  const summary = current?.mode === "submit" ? "Accepted" : "Examples passed";
  const failed = report?.cases.some(test => test.status === "error") ? "Runtime error" : "Wrong answer";

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-semibold">Test cases</h2>
        <div className="flex items-center gap-2 text-sm font-semibold">
          {busy ? (
            <button onClick={() => controller.current?.abort()} className="flex items-center gap-2 rounded-lg border px-4 py-2 hover:bg-muted">
              <Square size={14} /> Stop
            </button>
          ) : <>
            <button onClick={() => start("run")} disabled={!code.trim()}
              className="flex items-center gap-2 rounded-lg border px-4 py-2 hover:bg-muted disabled:opacity-50">
              <Play size={15} /> Run
            </button>
            <button onClick={() => start("submit")} disabled={!code.trim()}
              className="flex items-center gap-2 rounded-lg border border-primary bg-primary px-4 py-2 text-primary-foreground hover:brightness-110 disabled:opacity-50">
              <Send size={15} /> Submit
            </button>
          </>}
        </div>
      </div>

      <div role="status" className="text-sm">
        {busy ? (
          <p className="flex items-center gap-2 text-primary"><LoaderCircle className="animate-spin" size={16} />
            {busy === "run" ? "Running examples…" : "Checking all cases…"} First runs load the compiler or database.
          </p>
        ) : report?.error ? (
          <pre className="max-h-48 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-muted p-3 text-sm">{report.error}</pre>
        ) : report ? (
          <p className={"rounded-lg px-3 py-2 font-semibold " + (passed(report)
            ? "bg-primary/10 text-primary" : "bg-rose-500/10 text-rose-700 dark:text-rose-300")}>
            {passed(report) ? summary : failed} · {count} of {report.cases.length} passed
          </p>
        ) : (
          <p className="leading-6 text-muted-foreground">
            {attempt && "Draft changed. "}Run checks two examples. Submit checks all {total} cases and records your result.
          </p>
        )}
      </div>

      {current?.mode === "submit" && report && !report.error && (
        <p className="text-sm leading-6 text-muted-foreground">
          {passed(report)
            ? "Explain your solution aloud. Which edge case would break a simpler approach?"
            : "Compare the first failing case with your output, then submit again. Find this problem under Retry on this browser."}
        </p>
      )}
      {report?.console && <details>
        <summary className="cursor-pointer text-sm font-semibold">Console output</summary>
        <pre className="max-h-32 overflow-auto p-2 text-xs">{report.console}</pre>
      </details>}
      <CaseList key={current?.mode ?? "examples"} cases={report?.cases.length ? report.cases : preview(samples)} />
      {exercise.kind === "java" && <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-3 text-xs text-muted-foreground">
        <span>{id === "stock-race" ? "Use a local JDK to test real parallel execution." : "Browser Java supports a subset of JDK APIs."}</span>
        <DownloadJava exercise={exercise} code={code} />
      </div>}
    </div>
  );
}

function CaseList({ cases }: { cases: CaseResult[] }) {
  const [selected, setSelected] = useState(() => Math.max(0, cases.findIndex(test =>
    test.status === "failed" || test.status === "error")));
  const active = cases[selected] ?? cases[0];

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
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Value label="Expected" value={active.expected} />
        {active.actual !== undefined && <Value label="Your output" value={active.actual} />}
      </div>
    </div>
  );
}

function Value({ label, value }: { label: string; value: string }) {
  return <div className="min-w-0">
    <p className="mb-1 text-xs font-medium text-muted-foreground">{label}</p>
    <pre className="max-h-44 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-muted p-3 text-xs leading-5">{value}</pre>
  </div>;
}
