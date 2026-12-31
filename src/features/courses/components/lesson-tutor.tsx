"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { isAxiosError } from "axios";
import { ArrowUpRight, MessagesSquare } from "lucide-react";
import type { Course } from "@/data/content/courses";
import { accountRequest, useLearning } from "@/shared/context/LearningContext";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/shared/ui/sheet";
import brand from "@/shared/components/layout/brand.module.css";
import { lessonCheck, passages, sameOutput } from "../lesson-help";
import css from "../courses.module.css";

export type TutorStart = { section: string; check?: boolean };
type Props = {
  course: string;
  lesson: Course;
  start: TutorStart;
  close: () => void;
  jump: (id: string) => void;
};
type Reply = { explanation: string; check: string; section: string };
const tools = ["Ask AI", "Find in lesson", "Quick check"] as const;
const prompts = [
  ["Explain simply", "Explain the main idea to someone new to this topic."],
  ["Give an example", "Show a small backend example of this idea and walk me through it."],
  ["Give a hint", "Give me a hint for this exercise without revealing the answer."],
];
const input = "w-full rounded-xl border bg-card p-3 text-base";
const action = "rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-50";
const sourceLink = "inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline";

function Ask({ course, lesson, section, account, visit }: {
  course: string; lesson: string; section: string; account: string; visit: () => void;
}) {
  const field = useRef<HTMLTextAreaElement>(null);
  const [question, setQuestion] = useState("");
  const [reply, setReply] = useState<Reply>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function send(event: FormEvent) {
    event.preventDefault();
    if (!question.trim() || busy) return;
    setBusy(true);
    setError("");
    setReply(undefined);
    try {
      const result = await accountRequest<Reply>(account, "/tutor", "POST",
        { course, lesson, section, question: question.trim() });
      if (result.section !== section || !result.explanation || !result.check) throw new Error();
      setReply(result);
    } catch (reason) {
      setError(isAxiosError(reason) && reason.response?.status === 429
        ? "Please wait a minute before asking again."
        : "AI help is unavailable right now. Try Find in lesson or Quick check.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={send} className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {prompts.map(([label, prompt]) => <button type="button" key={label} disabled={busy}
          className="rounded-full border bg-card px-3 py-2 text-sm hover:border-primary"
          onClick={() => setQuestion(prompt)}>{label}</button>)}
      </div>
      <textarea ref={field} className={input} rows={4} value={question} disabled={busy} maxLength={800}
        aria-label="Ask about this section" placeholder="Which part is confusing? Include your reasoning for feedback."
        onChange={e => setQuestion(e.target.value)} />
      <p className="text-sm text-muted-foreground">Your question and a lesson excerpt go to OpenAI. Leave out secrets and personal data.</p>
      <button className={action} disabled={busy || !question.trim()}>{busy ? "Reading the section…" : "Ask AI"}</button>
      {error && <p role="alert">{error}</p>}
      {reply && <div aria-live="polite" className="space-y-3 rounded-xl bg-muted p-4">
        <p className="whitespace-pre-wrap">{reply.explanation}</p>
        <button type="button" onClick={visit} className={sourceLink}>Read the source <ArrowUpRight size={16} /></button>
        <p className="border-t pt-3 font-semibold">{reply.check}</p>
        <button type="button" className={sourceLink} onClick={() => {
          setQuestion("Check my reasoning for this question — " + reply.check + "\nMy answer — ");
          field.current?.focus();
        }}>Try answering</button>
        <p className="text-xs text-muted-foreground">AI can make mistakes. Check the example in the lesson.</p>
      </div>}
    </form>
  );
}

function QuickCheck({ task, visit }: { task: ReturnType<typeof lessonCheck>; visit: Props["jump"] }) {
  const [prediction, setPrediction] = useState("");
  const [shown, reveal] = useState(false);
  return (
    <div className="space-y-3">
      <p className="whitespace-pre-wrap font-semibold">{task.prompt}</p>
      {task.program && <pre className="max-h-80 overflow-auto whitespace-pre-wrap rounded-xl bg-[#10382f] p-4 text-[13px] leading-relaxed text-[#fffbed]">{task.program}</pre>}
      <textarea className={input} rows={3} value={prediction} aria-label="Your answer"
        placeholder={task.expected ? "Type the exact output…" : "Write your answer…"}
        onChange={e => { setPrediction(e.target.value); reveal(false); }} />
      <p className="text-sm text-muted-foreground">Your answer stays on this device.</p>
      {shown ? <div role="status" className="space-y-3 rounded-xl bg-muted p-4">
        <strong>{task.expected ? sameOutput(prediction, task.expected)
          ? "Your output matches." : "Compare your prediction with the output below."
          : "Compare your reasoning with the lesson"}</strong>
        {task.expected && <pre className="overflow-auto">{task.expected}</pre>}
        <p className="whitespace-pre-wrap">{task.notes}</p>
        <button onClick={() => visit(task.source)} className={sourceLink}>Read in context <ArrowUpRight size={16} /></button>
      </div> : <button className={action} disabled={!prediction.trim()} onClick={() => reveal(true)}>
        {task.expected ? "Check output" : "Compare with lesson"}
      </button>}
    </div>
  );
}

export function LessonTutor({ course, lesson, start, close, jump }: Props) {
  const { store } = useLearning();
  const [tool, setTool] = useState<typeof tools[number]>(start.check ? "Quick check" : "Ask AI");
  const [section, setSection] = useState(start.section);
  const [query, setQuery] = useState("");
  const current = lesson.sections.find(s => s.id === section) ?? lesson.sections[0];
  const results = passages(lesson.sections, query);
  const task = lessonCheck(lesson.sections, current);

  function visit(id: string) {
    close();
    requestAnimationFrame(() => jump(id));
  }

  return (
    <Sheet open onOpenChange={open => { if (!open) close(); }}>
      <SheetContent className={brand.brand + " " + css.panel + " [overflow-wrap:anywhere]"}>
        <SheetTitle className="flex items-center gap-2 pr-8 text-2xl font-bold tracking-tight">
          <MessagesSquare aria-hidden /> Lesson tutor
        </SheetTitle>
        <SheetDescription>{lesson.title}</SheetDescription>
        <div className="flex border-b text-sm font-semibold">
          {tools.map(name => <button key={name} aria-pressed={tool === name}
            className="flex-1 border-b-2 border-transparent py-3 aria-pressed:border-primary aria-pressed:text-primary"
            onClick={() => setTool(name)}>{name}</button>)}
        </div>
        {(tool === "Ask AI" || (tool === "Quick check" && !task.expected && task.source !== "review")) &&
          <label className="grid gap-2 text-sm font-semibold">Lesson section
            <select className="w-full min-w-0" value={current.id} onChange={e => setSection(e.target.value)}>
              {lesson.sections.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
            </select>
          </label>}
        <div hidden={tool !== "Ask AI"}>
          {store.account ? <Ask key={store.account + current.id} course={course} lesson={lesson.slug}
            section={current.id} account={store.account} visit={() => visit(current.id)} />
          : store.checking ? <p>Checking sign-in…</p> : <div className="space-y-4">
            <div className="space-y-3 rounded-xl bg-muted p-4">
              <strong>From this section</strong>
              <p className="whitespace-pre-wrap text-sm leading-relaxed">{passages([current], "")[0]?.text}</p>
              <button className={sourceLink} onClick={() => visit(current.id)}>Read in context <ArrowUpRight size={16} /></button>
            </div>
            <p>Log in to ask AI for an explanation or a hint. Search and quick checks work without an account.</p>
            <Link className={action + " inline-block"} href={"/login?redirect=" + encodeURIComponent("/courses/" + course + "/" + lesson.slug)}>Log in to ask AI</Link>
          </div>}
        </div>
        {tool === "Find in lesson" && <div className="space-y-3">
          <input type="search" className={input} placeholder="Search for a term or line of code"
            aria-label="Find a passage" value={query} onChange={e => setQuery(e.target.value)} />
          {!results.length && <p>No matching sections. Try a shorter term.</p>}
          {results.map(result => <button key={result.id} onClick={() => visit(result.id)}
            className="block w-full space-y-2 border-b py-3 text-left hover:text-primary">
            <span className={sourceLink}>{result.title} <ArrowUpRight size={16} /></span>
            <span className="block whitespace-pre-wrap text-sm leading-relaxed">{result.text}</span>
          </button>)}
        </div>}
        <div hidden={tool !== "Quick check"}>
          <QuickCheck key={task.source} task={task} visit={visit} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
