"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight, BookOpen, ChevronRight, Clock3, Cloud, Code2,
  Coffee, Compass, Database, DatabaseZap, Flame, Layers3, Leaf, Network, SlidersHorizontal, Workflow, Zap,
} from "lucide-react";
import { useProgress } from "@/shared/hooks/useProgress";
import { useAuth } from "@/shared/context/AuthContext";
import type { CourseTrack as Track } from "@/shared/api/catalog";
import { courseProgress } from "@/shared/lib/progress";
import { onboardingService, type OnboardingData } from "@/features/onboarding/services/onboardingService";
import { getStageOption, getTrackOption } from "@/features/onboarding/types";

const courseIcons = {
  java: Coffee, databases: Database, "system-design": Network,
  postgresql: DatabaseZap, mongodb: Leaf,
  javascript: Code2, react: Layers3, dsa: Workflow, devops: Cloud,
};

function StackArtwork() {
  return (
    <svg aria-hidden="true" viewBox="0 0 280 240" fill="none"
      className="pointer-events-none absolute right-0 top-1/2 hidden w-[35%] -translate-y-1/2 sm:block">
      <defs>
        <pattern id="stack-grid" width="64" height="32" patternUnits="userSpaceOnUse">
          <path d="M0 16 32 0 64 16 32 32Z" stroke="#68ebcf" strokeOpacity=".19" />
        </pattern>
        <linearGradient id="stack-face" x2="1" y2="1">
          <stop stopColor="#c1ffe8" />
          <stop offset="1" stopColor="#35d3b5" />
        </linearGradient>
      </defs>
      <rect width="280" height="240" fill="url(#stack-grid)" />
      <path d="M0 144 64 176 128 144M160 96 224 64 280 92M192 176 224 192 280 164" stroke="#58e4c4" />
      {[64, 32, 0].map(offset => (
        <g key={offset} transform={`translate(0 ${offset})`}>
          <path d="M48 80 128 120 208 80V94L128 134 48 94Z" fill="#09867b" stroke="#56e0bf" />
          <path d="M128 120 208 80V94L128 134Z" fill="#07545a" />
          <path d="M48 80 128 40 208 80 128 120Z" fill={offset ? "#0c514e" : "url(#stack-face)"} stroke="#8bf5d7" />
          <circle cx="185" cy="99" r="2" fill="#a8ffe2" />
          <circle cx="194" cy="94.5" r="2" fill="#a8ffe2" />
        </g>
      ))}
      <path d="m112 73-14 7 14 7m32-14 14 7-14 7m-9-20-14 26" stroke="#074746" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function DashboardPage({ tracks }: { tracks: Track[] }) {
  const router = useRouter();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const { progress, isLoaded } = useProgress();
  const [onboarding, setOnboarding] = useState<OnboardingData | null>(null);
  const needsOnboarding = !authLoading && isAuthenticated && user?.role === "user" && user.onboardingCompleted === false;

  useEffect(() => {
    if (needsOnboarding) {
      router.replace("/onboarding");
    }
  }, [needsOnboarding, router]);

  useEffect(() => {
    if (authLoading || !isAuthenticated || needsOnboarding) return;
    let active = true;
    onboardingService
      .getOnboarding()
      .then((data) => {
        if (active && data.completed) {
          setOnboarding(data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [authLoading, isAuthenticated, needsOnboarding]);

  const { completedLessons, streak, xp } = progress;
  const preferredTrack = onboarding?.primaryTrack ?? null;
  const courses = tracks.filter(track => track.lessons.length).map(track => ({
    ...track,
    ...courseProgress(track, completedLessons),
    last: completedLessons.findLastIndex(key => key.startsWith(track.slug + "/")),
  })).sort((a, b) => {
    if (b.last !== a.last) return b.last - a.last;
    if (preferredTrack) {
      if (a.slug === preferredTrack) return -1;
      if (b.slug === preferredTrack) return 1;
    }
    return 0;
  });
  const current = courses.find(course => course.count < course.total) ?? courses[0];
  const completed = courses.reduce((sum, course) => sum + course.count, 0);
  const total = courses.reduce((sum, course) => sum + course.total, 0);

  if (needsOnboarding) return <div role="status" className="mx-auto max-w-6xl px-5 pt-28 sm:px-8">Preparing your onboarding setup…</div>;
  if (!isLoaded) return <div role="status" className="mx-auto max-w-6xl px-5 pt-28 sm:px-8">Loading your progress…</div>;
  if (!current) return <div className="mx-auto max-w-6xl px-5 pt-28">No courses available yet.</div>;

  const review = current.count === current.total;
  const queue = current.lessons.filter(lesson => review || !completedLessons.includes(current.slug + "/" + lesson.slug));
  const [lesson, ...upcoming] = queue;
  const percent = Math.round(completed / total * 100);
  const stageMeta = getStageOption(onboarding?.experienceStage);
  const trackMeta = getTrackOption(onboarding?.primaryTrack);

  return (
    <div className="mx-auto max-w-6xl px-5 pb-16 pt-24 sm:px-8 lg:pt-28">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="break-words text-2xl font-bold tracking-tight sm:text-3xl">
            {completed ? "Welcome back" : "Welcome"}{user?.name && ", " + user.name.split(" ")[0]}
          </h1>
          {onboarding?.completed && (
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              {stageMeta && (
                <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-0.5 font-medium text-foreground">
                  <Compass className="size-3 text-primary" /> {stageMeta.label}
                </span>
              )}
              <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-0.5 font-medium text-foreground">
                Focus: {trackMeta.title}
              </span>
              {onboarding.dailyGoalMinutes && (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-medium text-emerald-700 dark:text-emerald-300">
                  <Clock3 className="size-3" /> {onboarding.dailyGoalMinutes} min/day goal
                </span>
              )}
            </div>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {onboarding?.primaryTrack === "practice" && (
            <Link
              href="/practice/java"
              className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
            >
              Open Practice Lab <ArrowRight className="size-3.5" />
            </Link>
          )}
          <Link
            href="/onboarding"
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-medium text-muted-foreground hover:border-primary/40 hover:text-foreground"
          >
            <SlidersHorizontal className="size-3.5" />
            {onboarding?.completed ? "Adjust setup" : "Personalize"}
          </Link>
        </div>
      </header>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.8fr)_minmax(320px,1fr)]">
        <section className="relative isolate flex flex-col items-start justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#092c36] to-[#064a45] p-6 text-white sm:p-8">
          <StackArtwork />
          <div className="relative sm:w-[66%]">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#84efd0]">
              <BookOpen size={16} /> {current.title}
            </p>
            <h2 className="mt-4 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">{lesson.title}</h2>
            <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-white/80">
              Lesson {current.lessons.indexOf(lesson) + 1} of {current.total}
              <span aria-hidden="true">·</span><Clock3 size={14} /> {lesson.readTime}
            </p>
            <Link href={current.href} className="mt-6 inline-flex items-center gap-3 rounded-xl bg-[#86efd0] px-5 py-3 text-sm font-bold text-[#092c36] transition-colors hover:bg-white">
              {review ? "Review course" : current.count ? "Resume learning" : "Start course"} <ArrowRight size={17} />
            </Link>
          </div>
        </section>

        <section className="flex flex-col justify-between gap-4 rounded-2xl border bg-card p-6">
          <h2 className="text-lg font-bold tracking-tight">Learning progress</h2>
          <div className="flex items-center gap-5">
            <div className="relative grid size-24 shrink-0 place-items-center">
              <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute size-full -rotate-90" fill="none" strokeWidth="9">
                <circle cx="50" cy="50" r="44" className="stroke-muted" />
                <circle cx="50" cy="50" r="44" pathLength="100" strokeDasharray={`${percent} 100`} className="stroke-primary" />
              </svg>
              <span className="text-xl font-bold">{percent}%</span>
            </div>
            <div>
              <p className="text-2xl font-bold tabular-nums">{completed} <span className="text-base font-medium text-muted-foreground">/ {total}</span></p>
              <p className="text-sm">Lessons completed</p>
              <p className="mt-1 text-xs text-muted-foreground">Account progress</p>
            </div>
          </div>
          <div className="flex flex-wrap justify-between gap-3 border-t pt-4 text-sm font-semibold">
            <span className="flex items-center gap-2"><Flame className="text-orange-500" size={19} />{streak} day streak</span>
            <span className="flex items-center gap-2"><Zap className="text-amber-500" size={19} />{xp} XP</span>
          </div>
        </section>

        <section className="rounded-2xl border bg-card">
          <div className="flex items-center justify-between gap-3 px-5 py-5 sm:px-6">
            <h2 className="text-lg font-bold tracking-tight">Your courses</h2>
            <Link href="/courses" className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline">Browse all <ArrowRight size={15} /></Link>
          </div>
          {courses.map(course => {
            const Icon = courseIcons[course.slug as keyof typeof courseIcons] ?? BookOpen;
            return (
              <Link key={course.slug} href={course.href} className="group flex items-center gap-4 border-t px-5 py-4 transition-colors last:rounded-b-2xl hover:bg-muted/60 sm:px-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><Icon size={22} /></span>
                <div className="min-w-0 flex-1 sm:grid sm:grid-cols-[1.3fr_1fr] sm:items-center sm:gap-5">
                  <div>
                    <h3 className="font-semibold group-hover:text-primary">{course.title}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{course.count} of {course.total} lessons complete</p>
                  </div>
                  <div className="mt-2 flex items-center gap-3 sm:mt-0">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                      <div className="h-full rounded-full bg-primary" style={{ width: course.percent + "%" }} />
                    </div>
                    <span className="w-10 text-right text-xs font-semibold tabular-nums">{course.percent}%</span>
                  </div>
                </div>
                <ChevronRight size={18} className="shrink-0 text-muted-foreground group-hover:text-primary" />
              </Link>
            );
          })}
        </section>

        <aside className="self-start rounded-2xl border bg-card p-6">
          <h2 className="text-lg font-bold tracking-tight">{review ? "Review lessons" : "Up next"}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{current.title}</p>
          <ol className="my-5 divide-y border-y">
            {upcoming.slice(0, 4).map(item => (
              <li key={item.slug}>
                <Link href={`/courses/${current.slug}/${item.slug}`} className="group flex items-center gap-4 py-4">
                  <span className="font-mono text-sm text-primary">{String(current.lessons.indexOf(item) + 1).padStart(2, "0")}</span>
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold group-hover:text-primary">{item.title}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{item.readTime}</p>
                  </div>
                  <ChevronRight size={16} className="text-muted-foreground" />
                </Link>
              </li>
            ))}
            {!upcoming.length && <li className="py-5 text-sm">{review ? "All lessons complete." : "One more lesson to finish this course."}</li>}
          </ol>
          <Link href={"/courses/" + current.slug} className="flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            View course outline <ArrowRight size={16} />
          </Link>
        </aside>
      </div>
    </div>
  );
}
