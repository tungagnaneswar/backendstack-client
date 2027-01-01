import { useCallback, useRef, useState } from "react";
import { Check, Code2, Copy, RotateCcw } from "lucide-react";
import { CodeEditor } from "./CodeEditor";
import { ReviewChecks } from "./Checks";
import { TestRunner, type RunnerControls } from "./TestRunner";
import type { Exercise } from "./exercises";

import { useLearning } from "@/shared/context/LearningContext";
import { useDraft } from "./useDraft";

type Props = { id: string; exercise: Exercise; problemRevision: number; next?: { href: string; title: string } };

export default function Workbench(props: Props) {
  const { store } = useLearning();
  if (store.checking) return <p role="status">Checking session…</p>;
  return <DraftLoader key={store.account ?? "guest"} {...props} account={store.account} />;
}

function DraftLoader(props: Props & { account: string | null }) {
  const { ready, message, retry } = useDraft(props.account, props.id, props.exercise.starter);
  if (!ready) return (
    <p role="status" className="p-5">{message} {message.startsWith("Unable") &&
      <button className="underline" onClick={retry}>Retry</button>}</p>
  );
  return <Editor {...props} draft={ready} message={message} />;
}

type Draft = NonNullable<ReturnType<typeof useDraft>["ready"]>;

function Editor({ id, exercise, problemRevision, draft, message, next }: Props & { draft: Draft; message: string }) {
  const runner = useRef<RunnerControls>(null);
  const [initial, setInitial] = useState(draft.initial);
  const [code, setCode] = useState(initial);
  const [revision, setRevision] = useState(0);
  const [edited, setEdited] = useState(false);
  const [copyLabel, setCopyLabel] = useState("Copy");
  const isSql = exercise.kind === "sql";

  const save = useCallback((text: string) => {
    setCode(text);
    setCopyLabel("Copy");
    setEdited(true);
    draft.save(text);
  }, [draft]);

  function useGuestDraft() {
    if (draft.guest === null || !window.confirm("Save the guest code from this browser to your account?")) return;
    setInitial(draft.guest);
    save(draft.guest);
    setRevision(value => value + 1);
  }

  function reset() {
    if (!window.confirm("Replace this draft with the starter code?")) return;
    setInitial(exercise.starter);
    save(exercise.starter);
    setRevision(value => value + 1);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Select code to copy");
    }
  }

  return (
    <section aria-label="Practice editor" className={"min-w-0 overflow-hidden rounded-2xl border bg-card " +
      (exercise.kind === "review" ? "" : "flex h-full flex-col")}
      onKeyDownCapture={event => {
        if (!runner.current || event.nativeEvent.isComposing || event.altKey ||
          !(event.ctrlKey || event.metaKey) || event.key !== "Enter") return;
        event.preventDefault();
        event.stopPropagation();
        if (!event.repeat) runner.current.start(event.shiftKey ? "submit" : "run");
      }}>
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#192d3b] dark:bg-muted px-4 py-3 text-sm text-white">
        <h2 className="flex items-center gap-2 font-semibold">
          <Code2 size={18} className="text-[#86efd0] dark:text-foreground" /> {isSql ? "PostgreSQL" : exercise.kind === "review" ? "Java snippet" : "Java 17+"}
        </h2>
        <div className="flex items-center gap-4 text-xs font-medium text-slate-200">
          <button onClick={copy} className="flex items-center gap-1.5 py-1 hover:text-white">
            {copyLabel === "Copied" ? <Check size={15} /> : <Copy size={15} />}{copyLabel}
          </button>
          <button onClick={reset} disabled={code === exercise.starter}
            className="flex items-center gap-1.5 py-1 hover:text-white disabled:opacity-40">
            <RotateCcw size={15} /> Reset
          </button>
        </div>
      </div>
      <CodeEditor key={"editor-" + revision} initial={initial} isSql={isSql} onChange={save} />
      <div className="flex justify-between gap-2 bg-[#192d3b] dark:bg-muted px-4 py-2 text-xs text-slate-200">
        <span role="status">{message} {!edited && draft.guest !== null && (
          <button className="underline" onClick={useGuestDraft}>Import guest draft</button>
        )}</span>
        <span className="shrink-0 tabular-nums">{code.includes("\n") ? code.split("\n").length + " lines" : "1 line"}</span>
      </div>
      {exercise.kind === "review"
        ? <div className="p-3.5 sm:p-4">
          <ReviewChecks key={revision} id={id} exercise={exercise} />
          <p className="mt-4 text-sm text-muted-foreground">These prompts use self-review. For executable Hibernate and Spring Boot examples, run the integration tests in the{" "}
            <a className="font-semibold underline" href="/labs/reservation-lab.zip" download>reservation lab</a>.
          </p>
        </div>
        : <TestRunner ref={runner} key={revision} id={id} revision={problemRevision} code={code} exercise={exercise} next={next} />}
    </section>
  );
}
