"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import type { CourseTrack as Track } from "@/shared/api/catalog";
import { courseProgress } from "@/shared/lib/progress";
import { useProgress } from "@/shared/hooks/useProgress";
import { OrbParticleCanvas } from "@/features/onboarding/components/OrbParticleCanvas";
import type { OrbShape } from "@/features/onboarding/types";

const TRACK_SHAPES: Record<string, OrbShape> = {
  java: "javaCup",
  "advanced-java": "javaCup",
  "spring-boot": "springHex",
  "spring-core": "springHex",
  "spring-security": "springHex",
  kafka: "orbit",
  databases: "rings",
  jdbc: "rings",
  hibernate: "rings",
  "system-design": "globe",
  microservices: "lattice",
  rest: "lattice",
  concurrency: "helix",
  jvm: "helix",
  dsa: "nebula",
};

export function CourseOverviewPage({ track }: { track: Track }) {
  const { progress, isLessonCompleted } = useProgress();
  const { count, total, percent, href } = courseProgress(track, progress.completedLessons);
  const minutes = track.lessons.reduce((sum, lesson) => sum + (parseInt(lesson.readTime, 10) || 0), 0);
  const orbShape: OrbShape = TRACK_SHAPES[track.slug] ?? "nebula";

  return (
    <article className="mx-auto max-w-5xl px-5 pb-16 pt-28 sm:pt-32">
      <Link href="/courses" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
        <ChevronLeft size={16} /> All courses
      </Link>

      {/* Cosmic 3D Particle Showcase Hero */}
      <div className="mt-5 rounded-3xl border border-zinc-800/80 bg-[#08090d] text-white p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center overflow-hidden shadow-xl">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-wider text-zinc-200">
            {track.level} · {total} {total === 1 ? "lesson" : "lessons"}{minutes > 0 ? ` · ${minutes} min` : ""}
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl text-white">{track.title}</h1>
          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-zinc-300">{track.description}</p>

          {total > 0 && (
            <div className="pt-2 flex flex-wrap items-center gap-6">
              <Link
                href={href}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#5465ff] hover:bg-[#4656ee] text-white font-bold text-sm shadow-[0_0_24px_rgba(84,101,255,0.4)] transition-all hover:scale-[1.02]"
              >
                {count === total ? "Review course" : count ? "Resume learning" : "Start learning"}
                <ArrowRight size={17} />
              </Link>
              <div className="min-w-44 text-sm text-zinc-400">
                {count} of {total} complete
                <div className="mt-2 h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
                  <div className="h-full bg-[#5465ff] rounded-full transition-all" style={{ width: `${percent}%` }} />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="w-full h-[250px] sm:h-[290px]">
            <OrbParticleCanvas shape={orbShape} compact />
          </div>
          <span className="text-[11px] text-zinc-500">Hover particles to interact</span>
        </div>
      </div>

      {total ? (
        <>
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
