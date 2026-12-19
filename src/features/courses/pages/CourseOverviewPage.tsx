"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import type { CourseTrack as Track } from "@/shared/api/catalog";
import { courseProgress } from "@/shared/lib/progress";
import { useProgress } from "@/shared/hooks/useProgress";

export function CourseOverviewPage({ track }: { track: Track }) {
  const { progress, isLessonCompleted } = useProgress();
  const { count, total, percent, href } = courseProgress(track, progress.completedLessons);
  const minutes = track.lessons.reduce((sum, lesson) => sum + (parseInt(lesson.readTime, 10) || 0), 0);

  return (
    <article className="mx-auto max-w-4xl px-5 pb-16 pt-28 sm:pt-32">
      <Link href="/courses" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
        <ChevronLeft size={16} /> All courses
      </Link>
      <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">{track.title}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{track.description}</p>
      {total ? (
        <>
          <p className="mt-4 text-sm">{track.level} · {total} lessons · {minutes} min read</p>
          <div className="my-8 flex flex-wrap items-center gap-6">
            <Link href={href} className="learning-action">
              {count === total ? "Review course" : count ? "Resume learning" : "Start learning"}
              <ArrowRight size={18} />
            </Link>
            <div className="min-w-48 text-sm text-muted-foreground">
              {count} of {total} complete
              <progress className="mt-2 block h-1.5 w-full accent-primary" aria-label="Course progress" max={100} value={percent} />
            </div>
          </div>
          <h2 className="mb-4 mt-12 text-2xl font-bold">Curriculum</h2>
          <ol className="divide-y rounded-2xl border bg-card">
            {track.lessons.map((lesson, i) => {
              const done = isLessonCompleted(track.slug, lesson.slug);
              return (
                <li key={lesson.slug}>
                  <Link prefetch={false} className="flex items-center gap-3 px-4 py-5 hover:text-primary sm:gap-5 sm:px-6" href={"/courses/" + track.slug + "/" + lesson.slug}>
                    {done ? <CheckCircle2 className="shrink-0 text-primary" aria-label="Completed" size={20} /> :
                      <span className="w-5 font-mono text-sm text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>}
                    <span className="flex flex-1 flex-col justify-between gap-1 sm:flex-row sm:items-center">
                      <span className="font-medium">{lesson.title}</span>
                      <span className="shrink-0 text-sm text-muted-foreground">{lesson.readTime}</span>
                    </span>
                    <ChevronRight size={16} aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ol>
          <h2 className="mb-3 mt-12 text-2xl font-bold">Common questions</h2>
          <details className="border-b py-4">
            <summary className="cursor-pointer font-semibold">Do I need an account?</summary>
            <p className="mt-3 text-muted-foreground">You can read every lesson for free without signing in.</p>
          </details>
          <details className="border-b py-4">
            <summary className="cursor-pointer font-semibold">Where is my progress saved?</summary>
            <p className="mt-3 text-muted-foreground">Mark a lesson complete to save your place. Sign in to sync progress across devices.</p>
          </details>
        </>
      ) : <p className="mt-8">No lessons have been published for this course yet.</p>}
    </article>
  );
}
