"use client";

import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Bookmark, CircleCheck, Mic, RotateCcw, Search, Shuffle } from "lucide-react";
import { useLearning } from "@/shared/context/LearningContext";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/shared/ui/sheet";
import brand from "@/shared/components/layout/brand.module.css";
import { buildBank, filters, matchesFilter, parseMarks, practiceSet, searchBank,
  type Catalog, type Filter, type Mark, type Marks, type Question } from "../bank";
import { Flashcards, PracticeRound, QuestionCard } from "./QuestionCard";
import css from "./bank.module.css";

const event = "backendstack:question-marks";

function subscribe(update: () => void) {
  window.addEventListener(event, update);
  window.addEventListener("storage", update);
  return () => {
    window.removeEventListener(event, update);
    window.removeEventListener("storage", update);
  };
}

function read(key: string) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function useMarks(key: string) {
  const raw = useSyncExternalStore(subscribe, () => read(key), () => null);
  const [memory, setMemory] = useState<Marks>();
  const marks = useMemo(() => memory ?? parseMarks(raw), [memory, raw]);

  function change(id: string, patch: Mark) {
    const updated = memory ? { ...memory } : parseMarks(read(key));
    const mark = { ...updated[id], ...patch };
    if (!mark.saved && !mark.rating) delete updated[id];
    else updated[id] = mark;
    try {
      localStorage.setItem(key, JSON.stringify(updated));
      setMemory(undefined);
      window.dispatchEvent(new Event(event));
    } catch { setMemory(updated); }
  }
  return { marks, change, temporary: !!memory };
}

function Bank({ questions, account }: { questions: Catalog; account: string }) {
  const bank = useMemo(() => buildBank(questions), [questions]);
  const { marks, change, temporary } = useMarks("backendstack.questions." + account);
  const [topic, setTopic] = useState("");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, select] = useState("");
  const [mobile, setMobile] = useState(false);
  const [round, setRound] = useState<Question[] | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const topics = [...new Set(bank.map(item => item.topic))];
  const matches = searchBank(bank, topic, query);
  const visible = matches.filter(item => matchesFilter(marks[item.key], filter));
  const totals = new Map<string, number>();
  for (const item of visible) totals.set(item.topic, (totals.get(item.topic) ?? 0) + 1);
  const index = Math.max(0, visible.findIndex(item => item.key === selected));
  const current = visible[index];
  const size = Math.min(5, visible.length);
  const notice = temporary ? "Browser storage is unavailable. Changes will last until you leave." :
    "Saved questions and ratings stay in this browser.";

  function resetPosition() {
    select("");
    list.current?.scrollTo(0, 0);
  }
  function clear() {
    setFilter("all");
    setTopic("");
    setQuery("");
    resetPosition();
  }
  function focusQuestion(item: Question) {
    select(item.key);
    if (mobile) {
      document.getElementById("question-sheet")?.scrollTo(0, 0);
    } else {
      requestAnimationFrame(() => {
        const reader = document.getElementById("bank-reader");
        if (reader && reader.getBoundingClientRect().top < 74) reader.scrollIntoView({ block: "start" });
        list.current?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: "nearest" });
      });
    }
  }
  function update(patch: Mark) {
    const next = { ...marks[current.key], ...patch };
    if (!matchesFilter(next, filter)) {
      const replacement = visible[index + 1] ?? visible[index - 1];
      if (replacement) focusQuestion(replacement);
      else { select(""); setMobile(false); }
    }
    change(current.key, patch);
  }
  const card = current && <QuestionCard key={current.key} item={current} index={index}
    total={visible.length} mark={marks[current.key]} navigate={i => focusQuestion(visible[i])} update={update} />;

  return (
    <div className={brand.brand}>
      <div className={css.page}>
        <header className={css.header}>
          <div className={css.title}>
            <Flashcards />
            <div>
              <h1>Question <em>bank</em></h1>
              <p>{bank.length} questions across {topics.length} topics</p>
            </div>
          </div>
          <div className={css.tools}>
            <Link href="/interview-prep/voice" className={css.voice}><Mic size={17} /> Voice interview</Link>
            <button className={css.primary} disabled={!size} onClick={() => setRound(practiceSet(visible, marks))}>
              <Shuffle size={17} /> {size ? "Practice " + size : "Practice"}
              {size > 0 && <span className="sr-only">{size === 1 ? "question" : "questions"}</span>}
            </button>
          </div>
        </header>

        {!!bank.length && <div className={css.toolbar}>
          <label className={css.search}>
            <Search size={18} aria-hidden />
            <input type="search" placeholder="Search the bank" aria-label="Search questions, code or answers"
              value={query} onChange={e => { setQuery(e.target.value); resetPosition(); }} />
          </label>
          <select aria-label="Topic" value={topic} onChange={e => { setTopic(e.target.value); resetPosition(); }}>
            <option value="">All topics</option>
            {topics.map(name => <option key={name} value={name}>{name}</option>)}
          </select>
          <div className={css.filters} role="group" aria-label="Question filters">
            {(Object.keys(filters) as Filter[]).map(key => (
              <button key={key} aria-pressed={filter === key} onClick={() => { setFilter(key); resetPosition(); }}>
                {filters[key]} <span>{matches.filter(item => matchesFilter(marks[item.key], key)).length}</span>
              </button>
            ))}
          </div>
        </div>}

        {!bank.length ? <p className={css.empty}>There are no published questions yet.</p> :
          !current ? <div className={css.empty} role="status">
            <h2>{query || topic ? "No questions match these filters" :
              filter === "saved" ? "No saved questions yet" : "No questions marked “" + filters[filter] + "” yet"}</h2>
            <p>{query || topic ? "Try a shorter search or a different topic." : filter === "saved"
              ? "Use the bookmark on a question to save it here." : "Reveal an answer and rate yourself to build this list."}</p>
            <button className={css.text} onClick={clear}>Show all questions</button>
          </div> : (
            <div className={css.workspace}>
              <section className={css.library} aria-label="Questions">
                <div className={css.list} ref={list}>
                  {visible.map((item, i) => {
                    const mark = marks[item.key];
                    return (
                      <div key={item.key}>
                        {visible[i - 1]?.topic !== item.topic &&
                          <h2 className={css.group}>{item.topic} <span>{totals.get(item.topic)}</span></h2>}
                        <button className={css.row} aria-current={index === i ? "true" : undefined}
                          onClick={() => {
                            if (window.matchMedia("(width < 900px)").matches) {
                              select(item.key);
                              setMobile(true);
                            } else focusQuestion(item);
                          }}>
                          <span className={css.number}>{String(i + 1).padStart(2, "0")}</span>
                          <span className={css.preview}>{item.q}</span>
                          <span className={css.rowLabel}>
                            {mark?.rating === "ready" && <CircleCheck size={16} aria-label="Got it" />}
                            {mark?.rating === "revisit" && <RotateCcw size={15} aria-label="Revisit" />}
                            {mark?.saved && <Bookmark size={14} fill="currentColor" aria-label="Saved" />}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
              <div id="bank-reader" className={css.reader} key={current.key}>
                <div className={css.stack}>{!mobile && card}</div>
              </div>
            </div>
          )}
        <p className={css.notice}>{notice}</p>

        <Sheet open={!!round || (mobile && !!current)} onOpenChange={open => {
          if (!open) { setMobile(false); setRound(null); }
        }}>
          <SheetContent id="question-sheet" className={brand.brand + " " + css.sheet}>
            <SheetTitle className={css.sheetTitle}>{round ? "Practice round" : "Question bank"}</SheetTitle>
            <SheetDescription className="sr-only">Try the question, reveal the answer and rate yourself.</SheetDescription>
            {round ? <PracticeRound items={round} marks={marks} change={change} close={() => setRound(null)} restart={setRound} /> : mobile && card}
            <p className={css.notice}>{notice}</p>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}

export function InterviewPrepReader({ questions }: { questions: Catalog }) {
  const { store } = useLearning();
  return store.account && <Bank key={store.account} account={store.account} questions={questions} />;
}
