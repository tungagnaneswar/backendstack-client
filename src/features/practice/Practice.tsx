"use client";

import Link from "next/link";
import { useLearning } from "@/shared/context/LearningContext";
import { useState } from "react";
import { ArrowUpRight, BookOpen, ChevronRight, CircleCheck, Search, X } from "lucide-react";
import { colors, useSolved } from "./progress";
import { levels, matches, problemPath, type ProblemSummary, type PracticeTrack } from "./catalog";

const columns = "lg:grid lg:grid-cols-[2.5rem_minmax(0,2fr)_7rem_8rem_minmax(0,1.4fr)_7rem] lg:items-center lg:gap-3";

function Filter({ label, options, value, change }: {
  label: string; options: readonly string[]; value: string; change: (value: string) => void;
}) {
  return (
    <select aria-label={label} value={value} onChange={event => change(event.target.value)}
      className="h-10 min-w-0 rounded-lg border bg-card px-2 text-sm font-medium">
      <option value="">{label}</option>
      {options.map(option => <option key={option}>{option}</option>)}
    </select>
  );
}

type Props = { track?: string; problems: ProblemSummary[]; tracks: PracticeTrack[] };

export function Practice({ track, problems, tracks }: Props) {
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [topic, setTopic] = useState("");
  const [company, setCompany] = useState("");
  const [solved, toggle] = useSolved();
  const { store, pending, loaded } = useLearning();
  const list = problems.filter(p => !track || p.track === track);
  const visible = list.filter(p => matches(p, query, difficulty, company, topic));
  const done = list.filter(p => solved.includes(p.id)).length;
  const selected = tracks.find(t => t.slug === track);
  const tabs = [{ slug: "", label: "All problems" }, ...tracks];

  function reset() {
    setQuery("");
    setDifficulty("");
    setCompany("");
    setTopic("");
  }

  return (
    <div className="mx-auto max-w-6xl px-5 pb-20 pt-24 sm:px-8 lg:pt-28">
      <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{selected ? selected.label + " practice" : "Practice problems"}</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{track === "java" ? "Choose a problem, write your solution, then run the tests before submitting." : "Run Java, DSA and SQL test cases or review your Spring Boot and Hibernate solutions."}</p>
        </div>
        <div className="w-full shrink-0 rounded-2xl border bg-card px-5 py-4 sm:w-64">
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2 font-semibold"><CircleCheck size={17} className="text-primary" /> Solved</span>
            <span className="font-bold tabular-nums">{done} / {list.length}</span>
          </div>
          <div className="my-2 h-1.5 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-linear-to-r from-teal-600 to-blue-600 dark:from-cyan-300 dark:to-indigo-300 transition-all" style={{ width: (list.length ? done / list.length * 100 : 0) + "%" }} />
          </div>
          <p className="text-xs text-muted-foreground">{!loaded ? "Loading…" : pending ? "Syncing…" : store.account ? "Account progress" : "Saved on this browser"}</p>
        </div>
      </header>

      <nav aria-label="Practice tracks" className="practice-tracks my-6 flex flex-wrap gap-2">
        {tabs.map(tab => {
          const active = tab.slug === (track ?? "");
          return (
            <Link key={tab.slug} href={tab.slug ? "/practice/" + tab.slug : "/practice"}
              aria-current={active ? "page" : undefined}
              className={"rounded-full border px-4 py-2 text-sm font-semibold transition-colors " +
                (active ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary")}>
              {tab.label}
            </Link>
          );
        })}
      </nav>

      <div className="practice-filters grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-[1fr_10rem_11rem_13rem]">
        <label className="col-span-full flex h-10 items-center gap-2 rounded-lg border bg-card px-3 focus-within:ring-2 focus-within:ring-primary lg:col-span-1">
          <Search size={17} className="shrink-0 text-muted-foreground" />
          <input type="search" aria-label="Search problems" placeholder="Search problems or topics" value={query}
            onChange={event => setQuery(event.target.value)} className="w-full min-w-0 bg-transparent text-sm outline-none" />
        </label>
        <Filter label="Difficulty" options={levels} value={difficulty} change={setDifficulty} />
        <Filter label="Companies" options={[...new Set(list.map(p => p.company))].sort()} value={company} change={setCompany} />
        <Filter label="Topics" options={[...new Set(list.flatMap(p => p.topics))].sort()} value={topic} change={setTopic} />
      </div>

      <div className="my-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
        <span aria-live="polite" className="font-semibold">{visible.length} {visible.length === 1 ? "problem" : "problems"}</span>
        {(query || topic || company || difficulty) && <button onClick={reset} className="flex items-center gap-1 font-semibold text-primary"><X size={14} /> Clear filters</button>}
        <span className="lg:ml-auto">Company tags link original exercises to public engineering articles. Interview use is unverified.</span>
      </div>

      <div className="overflow-hidden rounded-2xl border bg-card">
        <div aria-hidden="true" className={columns + " hidden bg-muted/70 px-5 py-3 text-xs font-semibold text-muted-foreground"}>
          <span>Done</span><span>Problem</span><span>Difficulty</span><span>Company</span><span>Topics</span><span>Resources</span>
        </div>
        {visible.map(p => {
          const checked = solved.includes(p.id);
          return (
            <article key={p.id} className="border-t first-of-type:border-t-0 lg:first-of-type:border-t">
              <div className={columns + " flex flex-wrap items-center gap-3 px-4 py-4 hover:bg-muted/30 sm:px-5"}>
                <input type="checkbox" checked={checked} onChange={() => toggle(p.id)} aria-label={"Solved: " + p.title}
                  className="size-5 cursor-pointer accent-primary" />
                <h2 className="min-w-0 basis-[calc(100%-2.25rem)]">
                  <Link href={problemPath(p)} prefetch={false}
                    className="group flex w-full items-center gap-2 text-left text-sm font-semibold leading-5 hover:text-primary">
                    <ChevronRight size={16} className="shrink-0 text-muted-foreground group-hover:text-primary" />
                    <span>{p.title}{!track && <span className="mt-1 block text-xs font-normal text-muted-foreground">{tracks.find(t => t.slug === p.track)?.label}</span>}</span>
                  </Link>
                </h2>
                <span className={"w-fit rounded-full px-2.5 py-1 text-xs font-semibold " + colors[p.difficulty]}>{p.difficulty}</span>
                <span className="text-sm">{p.company}</span>
                <div className="flex flex-wrap gap-1.5">
                  {p.topics.map(item => <span key={item} className="rounded-md bg-muted px-2 py-1 text-xs">{item}</span>)}
                </div>
                <a href={p.resource} target="_blank" rel="noopener noreferrer" aria-label={"Study resource for " + p.title}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                  <BookOpen size={15} /> Study <ArrowUpRight size={13} />
                </a>
              </div>
            </article>
          );
        })}
        {!visible.length && <div className="px-5 py-14 text-center">
          <p className="font-semibold">No matching problems</p>
          <button onClick={reset} className="mt-3 text-sm font-semibold text-primary hover:underline">Show all problems in this track</button>
        </div>}
      </div>
    </div>
  );
}
