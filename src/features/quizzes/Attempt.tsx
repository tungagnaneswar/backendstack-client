import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, ChevronRight, Flag, RotateCcw, X } from "lucide-react";
import { accountRequest } from "@/shared/context/LearningContext";
import { choicesFor, sameQuestions, type Draft, type Question, type Quiz, type Result } from "./quiz";
import css from "./quiz.module.css";

type Props = {
  account: string;
  stored: boolean;
  quiz: Quiz;
  update: (draft: Omit<Draft, "updated">) => void;
  completed: () => void;
  back: () => void;
};

export function Attempt(props: Props) {
  const { account, quiz, back } = props;
  const [items, setItems] = useState<Question[]>();
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  const path = "/quizzes/" + encodeURIComponent(quiz.id);

  useEffect(() => {
    let active = true;
    accountRequest<Question[]>(account, path).then(data => {
      if (!active) return;
      if (!data.length) setFailed(true);
      else setItems(data);
    }).catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [account, path, retry]);

  if (items) return <Session {...props} items={items} path={path} />;
  return <div className={css.wrap}>
    <button className={css.back} onClick={back}><ArrowLeft size={16} /> All quizzes</button>
    <h1>{quiz.title}</h1>
    {failed ? <div className={css.notice} role="alert">Couldn’t load the questions.
      <button className={css.secondary} onClick={() => { setFailed(false); setRetry(r => r + 1); }}>Try again</button>
    </div> : <div className={css.loading} role="status"><span className="sr-only">Loading questions</span></div>}
  </div>;
}

function Session({ account, quiz, items, path, stored, update, completed, back }: Props & { items: Question[]; path: string }) {
  const [saved] = useState(() => quiz.draft && sameQuestions(quiz.draft.questions, items) ? quiz.draft : undefined);
  const [progress, setProgress] = useState<Pick<Draft, "index" | "answers" | "flagged">>(
    saved ?? { index: 0, answers: {}, flagged: [] }
  );
  const { index, answers, flagged } = progress;
  const [expanded, setExpanded] = useState(false);
  const [result, setResult] = useState<Result>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const paper = useRef<HTMLElement>(null);
  const answered = Object.keys(answers).length;
  const question = items[index];
  const flaggedHere = question && flagged.includes(question.position);
  const checking = index === items.length;
  const last = index === items.length - 1;
  const missing = items.findIndex(item => answers[item.position] === undefined);
  const outdated = quiz.draft && !saved && !sameQuestions(quiz.draft.questions, items);

  useEffect(() => {
    // Skip the numbered navigator when tabbing through successive questions.
    (paper.current ?? heading.current)?.focus({ preventScroll: true });
    window.scrollTo({top: 0, behavior: "instant"});
  }, [index, result]);

  function change(patch: Partial<typeof progress>) {
    const next = { ...progress, ...patch };
    setProgress(next);
    update({ ...next, questions: items });
    setError("");
    if (patch.index !== undefined) setExpanded(false);
  }

  async function submit() {
    const choices = choicesFor(items, answers);
    if (busy || result || !choices) return;
    setBusy(true);
    setError("");
    try {
      const score = await accountRequest<Result>(account, path, "POST", { choices });
      setResult(score);
      completed();
    } catch {
      setError("We couldn’t confirm your submission. Your answers are still here. Check your connection and try again.");
    } finally { setBusy(false); }
  }

  function retry() {
    setProgress({ index: 0, answers: {}, flagged: [] });
    setResult(undefined);
    setExpanded(false);
  }

  return <div className={css.wrap}>
    <div className={css.sessionNav}>
      <button className={css.back} disabled={busy} onClick={back}><ArrowLeft size={16} />All quizzes</button>
      {quiz.draft && !outdated && !result && <span role="status">
        {stored ? <><Check size={15} />Saved in this tab</> : "Refresh will clear your answers"}
      </span>}
    </div>
    <header className={css.attemptTitle}>
      <h1 ref={heading} tabIndex={-1}>{quiz.title}
        <span className="sr-only">{result ? " results" : checking ? " review" : " question " + (index + 1)}</span>
      </h1>
      {quiz.course !== quiz.title && <p>{quiz.course}</p>}
    </header>
    {result ? <Results quiz={quiz} items={items} answers={answers} result={result} retry={retry} /> :
      <div className={css.session}>
        <aside className={css.map} data-open={expanded} aria-label="Quiz progress">
          <div className={css.mapTitle}>
            <strong>{answered} of {items.length} answered</strong>
            <button aria-controls="question-map" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
              Questions <ChevronDown size={16} />
            </button>
          </div>
          <progress value={answered} max={items.length} aria-label="Questions answered" />
          <div id="question-map" className={css.mapBody}>
            <div className={css.numbers}>
              {items.map(({position}, i) => {
                const marked = flagged.includes(position);
                const chosen = answers[position] !== undefined;
                return <button key={position} disabled={busy} aria-current={i === index ? "step" : undefined}
                  data-done={chosen} onClick={() => change({ index: i })}
                  aria-label={"Question " + (i+1) + (chosen ? ", answered" : ", unanswered") + (marked ? ", flagged" : "")}>
                  {i+1}{marked && <Flag size={13} fill="currentColor" />}
                </button>;
              })}
            </div>
            <div className={css.mapFoot}>
              <span><Flag size={15} />{flagged.length} flagged</span>
              {!checking && <button className={css.link} onClick={() => change({ index: items.length })}>Review answers</button>}
            </div>
          </div>
        </aside>
        <section className={css.paper} ref={paper} tabIndex={-1}
          aria-label={checking ? "Review your answers" : "Question " + (index + 1) + " of " + items.length}>
          {outdated &&
            <p role="status" className={css.warning}>The quiz has changed. We’ve started a new attempt so your answers match the current questions.</p>}
          {checking ? <>
            <h2>Review your answers</h2>
            <p className={css.hint}>{missing >= 0 ? "Answer every question before submitting." : "Select a question to change your answer before submitting."}</p>
            <ol className={css.summary}>
              {items.map((item, i) => <li key={item.position}>
                <button onClick={() => change({index:i})} disabled={busy}>
                  <span>{i+1}.</span>
                  <span><strong>{item.prompt.replace(/```[\w+-]*\r?\n/g, " ").replaceAll("`", "")}</strong>
                    {answers[item.position] === undefined ? <b>Unanswered</b> : <span>{item.options[answers[item.position]]}</span>}
                  </span>
                  {flagged.includes(item.position) && <Flag aria-label="Flagged" size={17} fill="#ffca65" />}
                  <ChevronRight size={17} />
                </button>
              </li>)}
            </ol>
            {error && <p className={css.warning} role="alert">{error}</p>}
            <footer className={css.actions}>
              <button className={css.back} disabled={busy} onClick={() => change({index: items.length - 1})}>
                <ArrowLeft size={16} />Back
              </button>
              {missing >= 0 ? <button className={css.primary} onClick={() => change({index:missing})}>
                Answer question {missing+1} <ArrowRight size={17} />
              </button> : <button className={css.primary} onClick={submit} disabled={busy}>
                {busy ? "Submitting…" : "Submit answers"}<Check size={17} />
              </button>}
            </footer>
          </> : <>
            <div className={css.questionHead}>
              <span className={css.eyebrow}>Question {index + 1} of {items.length}</span>
              <button className={css.flag} aria-pressed={flaggedHere}
                onClick={() => change({flagged: flaggedHere ? flagged.filter(p => p !== question.position) : [...flagged, question.position]})}>
                <Flag size={16} fill={flaggedHere ? "#ffca65" : "none"} />{flaggedHere ? "Flagged" : "Flag for review"}
              </button>
            </div>
            <fieldset key={question.position} className={css.options}>
              <legend><Prompt text={question.prompt} /></legend>
              {question.options.map((option, i) => <label key={i}>
                <input type="radio" name={"answer-" + question.position} checked={answers[question.position] === i}
                  onChange={() => change({answers:{...answers,[question.position]:i}})} />
                <span aria-hidden className={css.letter}>{letter(i)}</span>
                <span><Prompt text={option} /></span>
                <span aria-hidden className={css.radio} />
              </label>)}
            </fieldset>
            <footer className={css.actions}>
              <button className={css.back} disabled={index === 0} onClick={() => change({index:index-1})}>
                <ArrowLeft size={16} />Previous
              </button>
              <button className={css.primary} onClick={() => change({index: last || missing === -1 ? items.length : index+1})}>
                {last || missing === -1 ? "Review answers" : answers[question.position] === undefined ? "Skip" : "Next question"}
                <ArrowRight size={17} />
              </button>
            </footer>
          </>}
        </section>
      </div>}
  </div>;
}

function Prompt({text}: {text: string}) {
  return <>{text.split(/(```[\s\S]*?```|`[^`\n]+`)/g).map((part, i) =>
    part.startsWith("```") && part.endsWith("```") ? <code key={i} className={css.block}>{part.slice(3,-3).replace(/^[\w+-]*\n/,"")}</code>
      : i % 2 ? <code key={i}>{part.slice(1,-1)}</code> : part)}</>;
}

function letter(i: number) {
  return i < 26 ? String.fromCharCode(65+i) : String(i+1);
}

function Results({quiz, items, answers, result, retry}: {
  quiz: Quiz; items: Question[]; answers: Draft["answers"]; result: Result; retry: () => void;
}) {
  const [missedOnly, setMissedOnly] = useState(false);
  const missed = items.length - result.score;
  const review = new Map(result.review.map(row => [row.position, row]));
  return <div className={css.results}>
    <div className={css.score}>
      <div role="status">
        <p className={css.eyebrow}>Quiz complete</p>
        <h2>{result.score} of {items.length} correct</h2>
      </div>
      <div>
        <button className={css.primary} onClick={retry}><RotateCcw size={16} />Try again</button>
        <Link className={css.link} href={quiz.slug ? "/courses/" + quiz.slug : "/courses"}><BookOpen size={16} />Review lessons</Link>
      </div>
    </div>
    <div className={css.tabs} role="group" aria-label="Review filter">
      <button aria-pressed={!missedOnly} onClick={() => setMissedOnly(false)}>All answers <span>{items.length}</span></button>
      {missed > 0 && <button aria-pressed={missedOnly} onClick={() => setMissedOnly(true)}>Missed <span>{missed}</span></button>}
    </div>
    {items.map((item, i) => {
      const feedback = review.get(item.position);
      const selected = answers[item.position];
      const right = feedback?.correct === selected;
      if (missedOnly && right) return null;
      return <article className={css.review} key={item.position}>
        <p className={css.verdict} data-right={right}>
          {right ? <Check size={17} /> : <X size={17} />}Question {i+1} · {right ? "Correct" : "Incorrect"}
        </p>
        <h3><Prompt text={item.prompt} /></h3>
        {!right && <p><strong>Your answer</strong> <Prompt text={item.options[selected]} /></p>}
        {feedback && <p><strong>Correct answer</strong> <Prompt text={item.options[feedback.correct]} /></p>}
        {feedback?.explanation && <div className={css.explanation}><Prompt text={feedback.explanation} /></div>}
        <details>
          <summary>All choices</summary>
          {item.options.map((option, j) => <p key={j}>{letter(j)}. <Prompt text={option} />{j === selected ? " (your answer)" : ""}</p>)}
        </details>
      </article>;
    })}
  </div>;
}
