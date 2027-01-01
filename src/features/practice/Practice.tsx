"use client";

import Link from "next/link";
import { useLearning } from "@/shared/context/LearningContext";
import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, Circle, CircleCheck, RotateCcw, Search, X } from "lucide-react";
import { usePracticeHistory } from "@/shared/hooks/usePracticeHistory";
import { colors, useSolved } from "./progress";
import { levels, matches, needsReview, problemProgress, type Progress, problemPath, type ProblemSummary, type PracticeTrack } from "./catalog";

const columns = "lg:grid lg:grid-cols-[minmax(0,2.3fr)_6rem_6rem_minmax(0,1.5fr)_5rem] lg:items-center lg:gap-3";

function Filter({ label, options, value, change }: {
  label: string; options: readonly string[]; value: string; change: (value: string) => void;
}) {
  return (
    <select aria-label={label} value={value} onChange={event => change(event.target.value)}
      className="h-11 min-w-0 truncate rounded-xl border bg-card pl-2 text-sm font-medium">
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
  const [solved] = useSolved();
  const { history } = usePracticeHistory("submissions");
  const [group, setGroup] = useState<"All" | Progress>("All");
  const { store, pending, loaded } = useLearning();
  const list = useMemo(() => {
    const marked = new Set(solved);
    return problems.filter(p => !track || p.track === track)
      .map(p => ({ ...p, ...problemProgress(p, history[p.id], marked.has(p.id)) }));
  }, [problems, track, history, solved]);
  const counts = { All: list.length, "To do": 0, Retry: 0, Done: 0 };
  for (const item of list) counts[item.group]++;
  const visible = list.filter(p => (group === "All" || p.group === group) && matches(p, query, difficulty, company, topic));
  const next = visible.find(p => p.group === "Retry") ?? visible.find(p => p.group === "To do");
  const filtered = group !== "All" || query || topic || company || difficulty;
  const done = counts.Done;
  const selected = tracks.find(t => t.slug === track);
  const tabs = [{ slug: "", label: "All problems" }, ...tracks];

  function reset() {
    setGroup("All");
    setQuery("");
    setDifficulty("");
    setCompany("");
    setTopic("");
  }

  return (
    <div className="mx-auto max-w-[76rem] px-4 pb-16 pt-20 sm:px-7 lg:pt-24">
      <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center sm:gap-5">
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{selected ? selected.label + " practice" : "Practice problems"}</h1>
          <p className="mt-2 hidden text-sm leading-6 text-muted-foreground sm:block">{track && needsReview(track)
            ? "Write a Java snippet and use the checklist to review your approach."
            : track ? "Run the examples, then submit your solution to check every case." : "Run Java, DSA and SQL test cases or review your Spring Boot and Hibernate solutions."}</p>
        </div>
        <div className="shrink-0 sm:w-56">
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2 font-semibold"><CircleCheck size={17} className="text-primary" /> Progress</span>
            <span className="font-bold tabular-nums">{done} / {list.length} done</span>
          </div>
          <div className="my-2 h-1.5 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: (list.length ? done / list.length * 100 : 0) + "%" }} />
          </div>
          <p className="text-xs text-muted-foreground">{!loaded ? "Loading…" : pending ? "Syncing…" : store.account ? "Account marks and local results" : "Saved on this browser"}</p>
        </div>
      </header>

      <nav aria-label="Practice tracks" className="practice-tracks my-3 flex flex-wrap gap-1.5 sm:my-6 sm:gap-2">
        {tabs.map(tab => {
          const active = tab.slug === (track ?? "");
          return (
            <Link prefetch={false} key={tab.slug} href={tab.slug ? "/practice/" + tab.slug : "/practice"}
              aria-current={active ? "page" : undefined}
              className={"rounded-full border px-3 py-2 text-xs font-semibold transition-colors sm:px-4 sm:text-sm " +
                (active ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary")}>
              {tab.label}
            </Link>
          );
        })}
      </nav>

      <div className="practice-filters grid grid-cols-3 gap-2 lg:grid-cols-[minmax(0,1fr)_9rem_10rem_12rem]">
        <label className="col-span-full flex h-11 items-center gap-2 rounded-xl border bg-card px-3 focus-within:ring-2 focus-within:ring-primary lg:col-span-1">
          <Search size={17} className="shrink-0 text-muted-foreground" />
          <input type="search" aria-label="Search problems" placeholder="Search by problem, topic or company" value={query}
            onChange={event => setQuery(event.target.value)} className="w-full min-w-0 bg-transparent text-sm outline-none" />
        </label>
        <Filter label="Difficulty" options={levels} value={difficulty} change={setDifficulty} />
        <Filter label="Company" options={[...new Set(list.map(p => p.company))].sort()} value={company} change={setCompany} />
        <Filter label="Topic" options={[...new Set(list.flatMap(p => p.topics))].sort()} value={topic} change={setTopic} />
      </div>

      <div className="my-3 flex flex-wrap items-center justify-between gap-2 sm:my-4 sm:gap-3">
        <div role="group" aria-label="Filter by progress" className="flex w-full justify-between rounded-xl border bg-muted/60 p-1 sm:w-auto">
          {(["All", "To do", "Retry", "Done"] as const).map(item => (
            <button key={item} aria-pressed={group === item} onClick={() => setGroup(item)}
              className="rounded-lg px-1.5 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground aria-pressed:bg-card aria-pressed:text-primary aria-pressed:shadow-sm sm:px-4 sm:text-sm">
              {item} <span className="ml-0.5 tabular-nums opacity-80">{counts[item]}</span>
            </button>
          ))}
        </div>
        {filtered && <div className="flex items-center gap-3 text-xs">
          <span aria-live="polite">{visible.length} {visible.length === 1 ? "match" : "matches"}</span>
          <button onClick={reset} className="flex items-center gap-1 font-semibold text-primary hover:underline"><X size={14} /> Clear filters</button>
        </div>}
        {next && <Link href={problemPath(next)} prefetch={false} title={next.title}
          className="inline-flex w-full min-w-0 items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:brightness-110 sm:w-auto">
          <span className="shrink-0">{next.group === "Retry" ? "Retry problem" : done ? "Continue practice" : "Start practice"}</span>
          <span aria-hidden className="ml-auto truncate text-xs font-normal sm:hidden">{next.title}</span>
          <ArrowRight className="shrink-0" size={16} />
        </Link>}
      </div>

      <div className="overflow-hidden rounded-2xl border bg-card">
        <div aria-hidden="true" className={columns + " hidden bg-muted/70 px-5 py-3 text-xs font-semibold text-muted-foreground"}>
          <span>Problem</span><span>Difficulty</span><span>Company</span><span>Topics</span><span>Resource</span>
        </div>
        {visible.map(p => {
          const Icon = p.group === "Done" ? CircleCheck : p.group === "Retry" ? RotateCcw : Circle;
          return (
            <article key={p.id} className="group relative border-t first-of-type:border-t-0 lg:first-of-type:border-t">
              <div className={columns + " flex flex-wrap items-center gap-3 px-4 py-4 hover:bg-primary/[.035] focus-within:bg-primary/[.035] sm:px-5"}>
                <h2 className="min-w-0 basis-full">
                  <Link href={problemPath(p)} prefetch={false}
                    className="flex items-center gap-3 text-[15px] font-semibold leading-5 after:absolute after:inset-0 group-hover:text-primary">
                    <Icon size={18} aria-hidden className={"shrink-0 " + (p.group === "Done" ? "text-primary" :
                      p.group === "Retry" ? "text-amber-600 dark:text-amber-300" : "text-muted-foreground/40")} />
                    <span>{p.title}<span className="mt-1 block text-xs font-normal text-muted-foreground">
                      {!track && tracks.find(t => t.slug === p.track)?.label + " · "}{p.label}
                    </span></span>
                  </Link>
                </h2>
                <span className={"w-fit rounded-full px-2.5 py-1 text-xs font-semibold " + colors[p.difficulty]}>{p.difficulty}</span>
                <span className="text-sm">{p.company}</span>
                <div className="flex flex-wrap gap-1.5">
                  {p.topics.map(item => <button key={item} aria-pressed={topic === item}
                    onClick={() => setTopic(topic === item ? "" : item)}
                    className="relative rounded-md bg-muted px-2 py-1 text-xs hover:text-primary aria-pressed:bg-primary/10 aria-pressed:text-primary">{item}</button>)}
                </div>
                <a href={p.resource} target="_blank" rel="noopener noreferrer" aria-label={"Study resource for " + p.title}
                  className="relative inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                  <BookOpen size={15} /> Study
                </a>
              </div>
            </article>
          );
        })}
        {!visible.length && <div className="px-5 py-14 text-center">
          <p className="font-semibold">{group === "Retry" && !counts.Retry ? "No failed submissions to retry on this browser." : "No matching problems"}</p>
          <button onClick={reset} className="mt-3 text-sm font-semibold text-primary hover:underline">Show all problems in this track</button>
        </div>}
      </div>
      <p className="mt-4 text-xs leading-5 text-muted-foreground">Company tags refer to public engineering articles. Interview use is unverified.</p>
    </div>
  );
}
