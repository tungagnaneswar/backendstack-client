"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronRight, CircleCheck, Clock3, CodeXml, RotateCcw, Route, SlidersHorizontal } from "lucide-react";
import type { CourseTrack } from "@/shared/api/catalog";
import { useLearning } from "@/shared/context/LearningContext";
import { useProgress } from "@/shared/hooks/useProgress";
import { usePracticeHistory } from "@/shared/hooks/usePracticeHistory";
import { useReadingBookmark } from "@/shared/hooks/useReadingBookmark";
import { onboardingService, type OnboardingData } from "@/features/onboarding/services/onboardingService";
import { problemPath, type ProblemSummary } from "@/features/practice/catalog";
import { CourseSketch } from "@/features/home/components/course-sketch";
import brand from "@/shared/components/layout/brand.module.css";
import { StudySketch } from "../components/StudySketch";
import { planCourses, practiceQueue } from "../plan";
import css from "./dashboard.module.css";

type Props = { tracks: CourseTrack[]; problems: ProblemSummary[] | null };
type Plan = ReturnType<typeof planCourses>;
type Course = Plan["courses"][number];
const views = ["Up next", "Practice", "Recently read"] as const;

function MyCourses({ courses }: { courses: Course[] }) {
  const [expanded, expand] = useState(false);
  return (
    <aside className={css.shelf}>
      <div className={css.heading}>
        <h2>My courses</h2>
        <Link href="/courses">Browse all <ArrowRight size={15} /></Link>
      </div>
      {courses.slice(0, expanded ? courses.length : 4).map(course => (
        <Link className={css.course} key={course.slug} href={course.path} prefetch={false}>
          <span className={css.icon}><CourseSketch slug={course.slug} /></span>
          <div>
            <h3>{course.title}</h3>
            <div className={css.meter}>
              <div aria-hidden><span style={{ width: course.count / course.total * 100 + "%" }} /></div>
              <span>{course.count}/{course.total}<span className="sr-only"> lessons read</span></span>
            </div>
          </div>
          {course.finished ? <CircleCheck size={17} aria-label="Complete" /> : <ChevronRight size={17} />}
        </Link>
      ))}
      {courses.length > 4 && <button className={css.more} onClick={() => expand(!expanded)} aria-expanded={expanded}>
        {expanded ? "Show fewer courses" : "Show all " + courses.length + " courses"}
      </button>}
      <Link className={css.map} href="/roadmap">
        <Route size={20} /> Java backend roadmap <ArrowRight size={17} />
      </Link>
    </aside>
  );
}

function readingDate(at: string) {
  const date = new Date(at);
  return Number.isFinite(date.valueOf()) ? date.toLocaleDateString(undefined, {
    day: "numeric", month: "short", year: date.getFullYear() === new Date().getFullYear() ? undefined : "numeric",
  }) : "";
}

function StudyList({ current, history, problems, retries, featuredProblem }: {
  current: Course; history: Plan["history"]; problems: ProblemSummary[] | null;
  retries: number; featuredProblem?: ProblemSummary;
}) {
  const [view, setView] = useState<typeof views[number]>("Up next");
  const [count, setCount] = useState(5);
  const retryCount = Math.max(0, retries - (featuredProblem ? 1 : 0));
  const queue = current.queue.slice(featuredProblem ? 0 : 1);
  const practice = problems?.slice(featuredProblem ? 1 : 0);
  const rows = view === "Recently read" ? history.map(item => ({
    href: item.href, title: item.title, sub: item.course, meta: readingDate(item.at),
    icon: <CircleCheck size={18} />,
  })) : view === "Practice" ? (practice ?? []).map((item, index) => ({
    href: problemPath(item), title: item.title, sub: item.topics.join(" · "), meta: index < retryCount ? "Retry" : item.difficulty,
    icon: index < retryCount ? <RotateCcw size={17} /> : <CodeXml size={18} />,
  })) : queue.map(item => ({
    href: item.href, title: item.title, sub: featuredProblem ? current.title : "", meta: item.readTime,
    icon: String(item.number).padStart(2, "0"),
  }));
  return (
    <section aria-label="Study list">
      <div className={css.tabs} role="group" aria-label="Study list view">
        {views.map(name => <button key={name} aria-pressed={view === name}
          onClick={() => { setView(name); setCount(5); }}>
          {name === "Up next" && current.finished ? "Review" : name}
          {name === "Practice" && retryCount > 0 && <span aria-label={retryCount + " to retry"}>{retryCount}</span>}
        </button>)}
      </div>
      <ul>
        {rows.slice(0, count).map(item => (
          <li key={item.href}>
            <Link className={css.row} href={item.href} prefetch={false}>
              <span className={css.number} aria-hidden>{item.icon}</span>
              <div><h3>{item.title}</h3>{item.sub && <p>{item.sub}</p>}</div>
              <span className={css.meta}>{item.meta}</span>
              <ChevronRight size={16} aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
      {!rows.length && <p className={css.empty}>
        {view === "Recently read" ? "Lessons you mark as read will appear here."
          : view === "Practice" ? problems ? "No more problems in your queue." : "Practice suggestions are unavailable right now."
          : current.finished ? "You’ve read every lesson in this course." : "One lesson left in this course."}
      </p>}
      {view === "Practice" ? <Link className={css.more} href="/practice">
          All practice problems <ArrowRight size={16} />
        </Link> : rows.length > count && <button className={css.more} onClick={() => setCount(value => value + 5)}>
          Show more lessons
        </button>}
    </section>
  );
}

function LearningHome({ tracks, problems }: Props) {
  const { data, store, loaded, error } = useLearning();
  const { progress } = useProgress();
  const { history: results } = usePracticeHistory("submissions");
  const bookmark = useReadingBookmark(store.account);
  const [preferences, setPreferences] = useState<OnboardingData | null>();
  useEffect(() => {
    let active = true;
    onboardingService.getOnboarding().then(value => {
      if (active) setPreferences(value?.completed ? value : null);
    }).catch(() => { if (active) setPreferences(null); });
    return () => { active = false; };
  }, []);

  if (!loaded && error) return <div role="status" className={css.empty}>Your study list is unavailable. Refresh your account data to try again.</div>;
  if (!loaded || preferences === undefined) return <div role="status" className={css.empty}>Loading your study list…</div>;

  const preference = preferences?.primaryTrack ?? null;
  const { current, courses, history } = planCourses(tracks, data.lessons, preference, bookmark);
  if (!current) return <div className={css.empty}>No courses available yet. <Link href="/practice">Open practice</Link></div>;

  const lesson = current.queue[0];
  const practice = problems && practiceQueue(problems, results, data.solved, current.slug, progress.completedLessons);
  const retries = practice?.filter(p => results[p.id] === "retry").length ?? 0;
  const problem = preference === "practice" && !current.resume ? practice?.[0] : undefined;
  const startLabel = current.finished ? "Review lesson" : current.resume ? "Resume lesson" : current.count ? "Continue course" : "Start lesson";
  const minutes = preferences?.dailyGoalMinutes;

  return (
    <>
      <header className={css.heading}>
        <div>
          <h1>My learning</h1>
          {history.length > 0 && <p className={css.summary}>
            <span>{history.length} {history.length === 1 ? "lesson" : "lessons"} read</span>
            {progress.streak > 0 && <span>{progress.streak} day streak</span>}
            <span>{progress.xp.toLocaleString()} XP</span>
          </p>}
        </div>
        <Link href="/onboarding" className={css.settings}>
          <SlidersHorizontal size={16} /> {minutes ? minutes + " min daily goal" : "Study preferences"}
        </Link>
      </header>
      <section aria-label="Continue learning" className={css.feature}>
        <div className={css.copy}>
          <div className={css.line}>
            {problem ? <><CodeXml size={17} /> Coding practice <span>·</span> {problem.difficulty}</>
              : <><Link href={current.path}><BookOpen size={16} /> {current.title}</Link>
                <span>·</span> Lesson {lesson.number} of {current.total}
                <span className={css.time}><Clock3 size={14} /> {lesson.readTime}</span></>}
          </div>
          <h2>{problem?.title ?? lesson.title}</h2>
          <p>{problem ? problem.topics.join(" · ") : lesson.description}</p>
          <div className={css.actions}>
            <Link href={problem ? problemPath(problem) : lesson.href} className={css.primary}>
              {problem ? retries ? "Retry problem" : "Start problem" : startLabel} <ArrowRight size={17} />
            </Link>
            <Link href={problem ? "/practice" : current.path}>{problem ? "All problems" : "Course outline"}</Link>
          </div>
        </div>
        <StudySketch slug={problem ? "dsa" : current.slug} />
      </section>
      <div className={css.layout}>
        <StudyList current={current} history={history} problems={practice} retries={retries} featuredProblem={problem} />
        <MyCourses courses={courses} />
      </div>
    </>
  );
}

export function DashboardPage(props: Props) {
  const { store } = useLearning();
  return <div className={brand.brand}>
    <div className={css.page}>
      <LearningHome key={store.account} {...props} />
    </div>
  </div>;
}
