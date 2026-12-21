"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpenCheck, ChevronRight } from "lucide-react";
import { accountRequest, useLearning } from "@/shared/context/LearningContext";

type Quiz = { id: string; Course: string; Questions: string; "Completed attempts": string };
type Prompt = { position: number; prompt: string; options: string[] };
type Score = { score: number; review: { position: number; correct: number; explanation: string }[] };

export default function QuizzesPage() {
  const { store } = useLearning();
  return <main className="mx-auto max-w-5xl px-5 pb-16 pt-28">
    {store.account && <QuizLibrary key={store.account} account={store.account} />}
  </main>;
}

function QuizLibrary({ account }: { account: string }) {
  const [quizzes,setQuizzes] = useState<Quiz[]>();
  const [selected,setSelected] = useState<Quiz>();
  const [retry,setRetry] = useState(0);
  const [failed,setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    accountRequest<Quiz[]>(account,"/quizzes")
      .then(list => { if (live) setQuizzes(list); })
      .catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [account,retry]);

  if (selected) return <TakeQuiz quiz={selected} account={account} back={() => {
    setSelected(undefined); setQuizzes(undefined); setRetry(r=>r+1); window.scrollTo(0,0);
  }} />;
  return <>
    <h1 className="text-3xl font-bold tracking-tight">Check your understanding</h1>
    <p className="mb-7 mt-2 text-muted-foreground">Choose a module. Submit your answers to see the reasoning behind each decision.</p>
    {failed ? <p role="alert">Couldn’t load quizzes. <button className="underline" onClick={() => {
      setFailed(false); setRetry(r=>r+1);
    }}>Retry</button></p> : !quizzes ? <p role="status">Loading quizzes…</p> :
    !quizzes.length ? <p>No published quizzes yet.</p> :
    <div className="grid gap-4 md:grid-cols-2">
      {quizzes.map(quiz => <button key={quiz.id} onClick={() => { setSelected(quiz); window.scrollTo(0,0); }}
        className="flex items-center gap-4 rounded-2xl border bg-card p-5 text-left hover:border-primary">
        <BookOpenCheck className="shrink-0 text-primary" />
        <span className="flex-1 font-semibold">{quiz.Course}
          <span className="mt-1 block text-sm font-normal text-muted-foreground">{quiz.Questions} questions · {quiz["Completed attempts"]} completed</span>
        </span>
        <ChevronRight size={18} />
      </button>)}
    </div>}
  </>;
}

function TakeQuiz({ quiz, account, back }: { quiz: Quiz; account: string; back: () => void }) {
  const [items,setItems] = useState<Prompt[]>();
  const [answers,setAnswers] = useState<Record<number,number>>({});
  const [result,setResult] = useState<Score>();
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState("");
  const path = "/quizzes/"+quiz.id;
  useEffect(() => {
    let live = true;
    accountRequest<Prompt[]>(account,path).then(data=>{ if(live) setItems(data); })
      .catch(()=>{ if(live) setError("Couldn’t load these questions. Return to the quiz list and try again."); });
    return () => { live=false; };
  },[account,path]);

  async function submit() {
    if (!items || busy || result) return;
    setBusy(true);
    setError("");
    try {
      const choices = items.map(item=>answers[item.position]);
      setResult(await accountRequest<Score>(account,path,"POST",{ choices }));
      window.scrollTo(0,0);
    } catch { setError("Unable to save this attempt. Check your connection and try again."); }
    finally { setBusy(false); }
  }

  return <div className="mx-auto max-w-3xl space-y-5">
    <button onClick={back} disabled={busy} className="text-sm font-semibold hover:underline">← All quizzes</button>
    <h1 className="text-3xl font-bold">{quiz.Course}</h1>
    {result && <p className="rounded-xl bg-primary/10 p-4 font-semibold" role="status">{result.score} of {items?.length} correct. Review the explanations below.</p>}
    {!items && !error && <p role="status">Loading questions…</p>}
    {items?.map(({ prompt, options, position },index) => {
      const review=result?.review[index];
      return <fieldset key={position} disabled={busy || !!result} className="space-y-3 rounded-2xl border bg-card p-5">
        <legend className="sr-only">Question {position}</legend>
        <p className="font-medium leading-relaxed">{position}. {prompt}</p>
        {options.map((option,i) => <label key={i} className="flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 has-checked:border-primary has-checked:bg-primary/5">
          <input className="mt-1" type="radio" name={"choice"+position} checked={answers[position]===i}
            onChange={()=>setAnswers({...answers,[position]:i})} /> {option}
        </label>)}
        {review && <div className="space-y-2 border-t pt-3 text-sm leading-relaxed">
          <p className="font-semibold">{review.correct===answers[position] ? "Correct" : "Correct answer — "+options[review.correct]}</p>
          <p>{review.explanation}</p>
        </div>}
      </fieldset>;
    })}
    {error && <p role="alert" className="text-destructive">{error}</p>}
    {items && <div className="flex items-center gap-5">
      {result ? <button onClick={()=>{setAnswers({}); setResult(undefined); window.scrollTo(0,0);}} className="rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground">Try again</button> :
        <button onClick={submit} disabled={busy || Object.keys(answers).length!==items.length}
          className="rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground disabled:opacity-50">
          {busy ? "Saving…" : "Submit answers ("+Object.keys(answers).length+"/"+items.length+")"}
        </button>}
      <Link className="text-sm underline" href="/courses">Review lessons</Link>
    </div>}
  </div>;
}
