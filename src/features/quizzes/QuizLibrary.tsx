"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, BookOpen, Check, CircleCheck, ListChecks, RotateCcw, Search, X } from "lucide-react";
import { accountRequest, useLearning } from "@/shared/context/LearningContext";
import { CourseSketch } from "@/features/home/components/course-sketch";
import brand from "@/shared/components/layout/brand.module.css";
import { Attempt } from "./Attempt";
import { QuizArt } from "./QuizArt";
import { makeQuiz, nextQuiz, readDrafts, storeDrafts, type Course, type Draft, type Quiz, type QuizRow } from "./quiz";
import css from "./quiz.module.css";

export function QuizLibrary({ courses }: { courses: Course[] }) {
  const { store } = useLearning();
  return <div className={brand.brand + " " + css.surface}>
    {store.account && <Library key={store.account} account={store.account} courses={courses} />}
  </div>;
}

const filters = ["All quizzes", "Not started", "In progress", "Completed"] as const;
type Filter = typeof filters[number];

function Library({ account, courses }: {account: string; courses: Course[]}) {
  const params = useSearchParams();
  const id = params.get("quiz");
  const [rows, setRows] = useState<QuizRow[]>();
  const [drafts, setDrafts] = useState(() => readDrafts(account));
  const latestDrafts = useRef(drafts);
  const [stored, setStored] = useState(true);
  const [retry, setRetry] = useState(0);
  const [failed, setFailed] = useState(false);
  const [filter, setFilter] = useState<Filter>("All quizzes");
  const [search, setSearch] = useState("");

  useEffect(() => {
    let live = true;
    accountRequest<QuizRow[]>(account, "/quizzes")
      .then(data => { if (live) setRows(data); })
      .catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [account, retry]);

  function open(quiz: Quiz) {
    window.history.pushState({ fromQuizLibrary: true }, "", "/quizzes?quiz=" + encodeURIComponent(quiz.id));
    window.scrollTo({top: 0, behavior: "instant"});
  }

  function back() {
    if (window.history.state?.fromQuizLibrary) window.history.back();
    else {
      window.history.replaceState(null, "", "/quizzes");
      window.scrollTo({top: 0, behavior: "instant"});
    }
  }

  function save(quizId: string, draft?: Omit<Draft, "updated">) {
    // A submission may finish after the learner has moved to another quiz.
    const next = { ...latestDrafts.current };
    if (draft) {
      // Only relative order within this tab matters, even if its clock changes.
      const newest = Object.values(next).reduce((n, item) => Math.max(n, item.updated), 0);
      next[quizId] = { ...draft, updated: newest + 1 };
    } else delete next[quizId];
    latestDrafts.current = next;
    setDrafts(next);
    setStored(storeDrafts(account, next));
  }

  function completed(quizId: string) {
    save(quizId);
    setRows(current => current?.map(row => row.id === quizId
      ? { ...row, "Completed attempts": Number(row["Completed attempts"]) + 1 } : row));
    setFilter("All quizzes");
  }

  if (!rows) return <div className={css.wrap}>
    <h1>Quizzes</h1>
    {failed ? <div role="alert" className={css.notice}>
      <p>We couldn’t load your quizzes.</p>
      <button className={css.secondary} onClick={() => { setFailed(false); setRetry(v => v + 1); }}>Try again</button>
    </div> : <div role="status" className={css.loading}><span className="sr-only">Loading quizzes</span></div>}
  </div>;

  const quizzes = rows.map(row => makeQuiz(row, courses, drafts[row.id])).filter(quiz => quiz.count > 0);
  const selected = quizzes.find(quiz => quiz.id === id);

  if (selected) return <Attempt key={selected.id} account={account} quiz={selected} back={back} stored={stored}
    update={draft => save(selected.id, draft)} completed={() => completed(selected.id)} />;

  const featured = nextQuiz(quizzes);
  const done = quizzes.filter(quiz => quiz.attempts > 0).length;
  const term = search.trim().toLowerCase();
  const visible = quizzes.filter(quiz => {
    if (filter === "Completed" && !quiz.attempts) return false;
    if (filter === "In progress" && !quiz.draft) return false;
    if (filter === "Not started" && (quiz.attempts || quiz.draft)) return false;
    return (quiz.title + " " + quiz.course).toLowerCase().includes(term);
  });
  const hasDrafts = quizzes.some(quiz => quiz.draft);
  const action = featured?.draft ? "Resume quiz" : featured?.attempts ? "Retake quiz" : "Start quiz";

  return <div className={css.wrap}>
    <header className={css.pageTitle}>
      <h1>Quizzes</h1>
      {featured && <div className={css.overall}>
        <span><CircleCheck size={17} />{done} of {quizzes.length} completed</span>
        <progress value={done} max={quizzes.length} aria-label="Quizzes completed" />
      </div>}
    </header>
    {id && <div role="alert" className={css.notice}>
      This quiz is no longer available. <button className={css.link} onClick={back}>Dismiss</button>
    </div>}
    <section className={css.feature}>
      {featured ? <div className={css.featureCopy}>
        <p className={css.eyebrow}>{featured.draft ? "Pick up where you left off" : featured.attempts ? "Practice again" : "Up next"}</p>
        <h2>{featured.title}</h2>
        <div className={css.facts}>
          {featured.title !== featured.course && <span><BookOpen size={17} />{featured.course}</span>}
          <span><ListChecks size={18} />{featured.draft
            ? Object.keys(featured.draft.answers).length + " of " + featured.count + " answered"
            : questionCount(featured.count)}</span>
        </div>
        <button className={css.primary} onClick={() => open(featured)}>{action}<ArrowRight size={18} /></button>
      </div> : <div className={css.featureCopy}>
        <h2>No quizzes published yet</h2>
        <p>Explore a lesson while you wait for the first quiz.</p>
        <Link href="/courses" className={css.primary}>Courses <ArrowRight size={18} /></Link>
      </div>}
      <QuizArt />
    </section>
    {featured && <>
      <div className={css.toolbar}>
        <div role="group" aria-label="Filter quizzes" className={css.tabs}>
          {filters.map(label => label === "In progress" && !hasDrafts && filter !== label ? null :
            <button key={label} onClick={() => setFilter(label)} aria-pressed={filter === label}>
              {label}{label === "All quizzes" && <span>{quizzes.length}</span>}
            </button>)}
        </div>
        <div className={css.search}>
          <Search size={17} aria-hidden />
          <input type="search" aria-label="Search quizzes or courses" placeholder="Search quizzes or courses" value={search}
            onChange={event => setSearch(event.target.value)} />
          {search && <button aria-label="Clear search" onClick={() => setSearch("")}><X size={16} /></button>}
        </div>
      </div>
      <span role="status" className="sr-only">{visible.length} quizzes shown</span>
      {visible.length ? <ul className={css.list}>
        {visible.map(quiz => <li key={quiz.id}>
          <button className={css.row} onClick={() => open(quiz)}>
            <span className={css.sketch}><CourseSketch slug={quiz.slug ?? fallbackSketch(quiz.course)} /></span>
            <span className={css.name}>
              <strong>{quiz.title}</strong>
              <span>{quiz.title !== quiz.course && quiz.course + " · "}{questionCount(quiz.count)}</span>
            </span>
            <span className={css.status} data-active={Boolean(quiz.draft || quiz.attempts)}>
              {quiz.draft ? <>{Object.keys(quiz.draft.answers).length}/{quiz.count} answered</>
                : quiz.attempts ? <><Check size={16} />{quiz.attempts === 1 ? "Completed" : quiz.attempts + " attempts"}</> : "Not started"}
            </span>
            <span className={css.go}>
              {quiz.draft ? "Resume" : quiz.attempts ? "Retake" : "Start"}
              {quiz.attempts && !quiz.draft ? <RotateCcw size={15} /> : <ArrowRight size={16} />}
            </span>
          </button>
        </li>)}
      </ul> : <div className={css.notice}>
        <p>{term ? "No quizzes match your search." : filter === "Completed" ? "Finish a quiz to see it here." : "No quizzes in this group."}</p>
        <button className={css.link} onClick={() => { setFilter("All quizzes"); setSearch(""); }}>Show all quizzes</button>
      </div>}
    </>}
  </div>;
}

function questionCount(count: number) {
  return count + (count === 1 ? " question" : " questions");
}

function fallbackSketch(course: string) {
  if (/spring boot/i.test(course)) return "spring-boot";
  if (/database|sql/i.test(course)) return "databases";
  if (/\bjava\b/i.test(course)) return "java";
  return course.toLowerCase().replaceAll(" ", "-");
}
