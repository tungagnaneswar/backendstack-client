"use client";

import { useState } from "react";
import { ArrowRight, Bookmark, Check, ChevronDown, ChevronLeft, ChevronRight, Eye, PencilLine, RotateCcw } from "lucide-react";
import type { Mark, Question, Rating } from "../bank";
import css from "./bank.module.css";

export function Flashcards() {
  return (
    <svg aria-hidden viewBox="0 0 96 86" fill="none" stroke="#15392d" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="17" width="49" height="58" rx="7" transform="rotate(-13 30 46)" fill="#8dd5b6" />
      <rect x="19" y="10" width="50" height="62" rx="7" fill="#fff8de" />
      <g transform="rotate(10 56 45)">
        <rect x="30" y="14" width="52" height="64" rx="8" fill="#10382f" />
        <rect x="30" y="11" width="52" height="64" rx="8" fill="#ffce75" />
        <path d="M46 35c0-14 22-14 20 0-1 7-11 6-11 15" strokeWidth="4.7" />
        <circle cx="55" cy="59" r="2" fill="#15392d" />
      </g>
      <path d="m75 8 1-5m9 11 6-3m-5 52h8m-4-4v8M6 8l4 4" />
    </svg>
  );
}

type Props = {
  item: Question;
  index: number;
  total: number;
  mark?: Mark;
  update: (patch: Mark) => void;
  navigate?: (index: number) => void;
  advance?: (rating: Rating) => void;
};

export function QuestionCard({ item, index, total, mark, update, navigate, advance }: Props) {
  const [revealed, reveal] = useState(false);
  const [writing, write] = useState(false);
  const [draft, setDraft] = useState("");
  const last = index + 1 === total;
  function rate(rating: Rating) {
    if (advance) {
      update({ rating });
      advance(rating);
    } else {
      update({ rating: mark?.rating === rating ? undefined : rating });
    }
  }

  return (
    <article className={css.card}>
      <div className={css.context}>
        <strong>{item.topic}</strong>
        <span>{index + 1} / {total}</span>
        <button className={css.bookmark} aria-pressed={!!mark?.saved}
          title={mark?.saved ? "Remove from saved" : "Save question"} aria-label="Save question"
          onClick={() => update({ saved: !mark?.saved })}>
          <Bookmark size={20} fill={mark?.saved ? "currentColor" : "none"} />
        </button>
      </div>
      <h2 className={css.prompt} data-long={item.q.length > 125}>{item.q}</h2>
      {item.code && <pre className={css.code}><code>{item.code}</code></pre>}
      {writing && <label className={css.draft}>
        Your answer
        <textarea autoFocus rows={4} maxLength={4000} placeholder="Explain the decision and give an example…"
          value={draft} onChange={event => setDraft(event.target.value)} />
        <small>This draft clears when you switch questions.</small>
      </label>}
      {!revealed ? (
        <div className={css.try}>
          <button className={css.primary} onClick={() => reveal(true)}><Eye size={17} /> Reveal answer</button>
          <button className={css.text} onClick={() => write(!writing)} aria-expanded={writing}>
            <PencilLine size={17} /> {writing ? "Hide draft" : draft ? "Show draft" : "Draft an answer"}
          </button>
        </div>
      ) : (
        <div className={css.solution}>
          <h3>Suggested answer</h3>
          <p>{item.a}</p>
          {item.example && <div className={css.example}>
            <h3>Worked example</h3>
            <p>{item.example}</p>
          </div>}
          <button className={css.text} onClick={() => reveal(false)}>Hide answer <ChevronDown className="rotate-180" size={15} /></button>
          <div className={css.rating}>
            <strong>{advance ? "Rate yourself to continue" : "How did you do?"}</strong>
            <div>
              <button onClick={() => rate("revisit")} aria-pressed={!advance && mark?.rating === "revisit"}>
                <RotateCcw size={16} /> Revisit
              </button>
              <button onClick={() => rate("ready")} aria-pressed={!advance && mark?.rating === "ready"}>
                <Check size={17} /> Got it
              </button>
            </div>
          </div>
        </div>
      )}
      {navigate && <footer className={css.pager}>
        <button disabled={!index} onClick={() => navigate(index - 1)}><ChevronLeft size={18} /> Previous</button>
        <button disabled={last} onClick={() => navigate(index + 1)}>Next <ChevronRight size={18} /></button>
      </footer>}
    </article>
  );
}

export function PracticeRound({ items, marks, change, close, restart }: {
  items: Question[]; marks: Record<string, Mark>; change: (key: string, patch: Mark) => void;
  close: () => void; restart: (items: Question[]) => void;
}) {
  const [ratings, setRatings] = useState<Rating[]>([]);
  const current = items[ratings.length];
  const revisit = items.filter((_, index) => ratings[index] === "revisit");
  const ready = items.length - revisit.length;
  return (
    <>
      <div className={css.steps} aria-label="Round progress">
        {items.map((item, i) => <span key={item.key} data-result={ratings[i] ?? (i === ratings.length ? "current" : "")} />)}
      </div>
      {current ? <QuestionCard key={current.key} item={current} index={ratings.length} total={items.length}
        mark={marks[current.key]} update={patch => change(current.key, patch)}
        advance={rating => {
          setRatings([...ratings, rating]);
          document.getElementById("question-sheet")?.scrollTo(0, 0);
        }} />
        : <div className={css.summary}>
          <h2>Round complete</h2>
          <p>You marked {ready} of {items.length} {items.length === 1 ? "question" : "questions"} as “Got it”.</p>
          {revisit.length > 0 && <>
            <h3>Worth another try</h3>
            <ul>{revisit.map(item => <li key={item.key}>{item.q}</li>)}</ul>
          </>}
          <div className={css.try}>
            {revisit.length > 0 && <button className={css.primary} onClick={() => {
              setRatings([]);
              restart(revisit);
              document.getElementById("question-sheet")?.scrollTo(0, 0);
            }}>
              Retry {revisit.length} <ArrowRight size={17} />
            </button>}
            <button className={css.text} onClick={close}>Back to bank</button>
          </div>
        </div>}
    </>
  );
}
