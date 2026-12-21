"use client";

import Link from "next/link";
import { useState } from "react";
import { Search } from "lucide-react";
import { CourseCard } from "../components/course-card";
import { useProgress } from "@/shared/hooks/useProgress";
import { courseProgress } from "@/shared/lib/progress";
import type { CourseTrack as Track } from "@/shared/api/catalog";

export function CoursesPage({ courses }: { courses: Track[] }) {
  const { progress } = useProgress();
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("");
  const filtered = courses.filter(course => {
    const search = [course.title, course.description, ...course.topics].join(" ").toLowerCase();
    return search.includes(query.trim().toLowerCase()) && course.level.includes(level);
  });
  return (
    <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-24 sm:px-8 lg:pt-28">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Courses</h1>
      <p className="mt-2 max-w-2xl text-base text-muted-foreground">
        Follow one reservation from a Java method to a database transaction. Start at the beginning or pick a problem you face at work.
      </p>
      <nav aria-label="Study routes" className="mt-5 flex flex-wrap gap-3 text-sm font-medium">
        <Link className="rounded-xl border bg-card px-4 py-3 hover:border-primary" href="/courses/java/first-java-program">New to Java</Link>
        <Link className="rounded-xl border bg-card px-4 py-3 hover:border-primary" href="/courses/spring-boot/start-lab">Build the service</Link>
        <Link className="rounded-xl border bg-card px-4 py-3 hover:border-primary" href="/courses/production/latency">Debug a slow API</Link>
        <Link className="rounded-xl border bg-card px-4 py-3 hover:border-primary" href="/articles">Incident library</Link>
        <a className="rounded-xl bg-primary px-4 py-3 text-primary-foreground" href="/labs/reservation-lab.zip" download>Download lab (.zip)</a>
      </nav>
      <div className="my-6 flex flex-col gap-3 sm:flex-row">
        <label className="flex items-center gap-3 rounded-lg border bg-card px-4 focus-within:ring-2 focus-within:ring-primary sm:flex-1">
          <Search size={18} aria-hidden />
          <input type="search" value={query} aria-label="Search courses" placeholder="Search courses and topics"
            onChange={e => setQuery(e.target.value)} className="h-12 min-w-0 flex-1 bg-transparent outline-none" />
        </label>
        <select aria-label="Difficulty" value={level} onChange={e => setLevel(e.target.value)}
          className="h-12 rounded-lg border bg-card px-4">
          <option value="">All levels</option>
          {["Beginner", "Intermediate", "Advanced"].map(l => <option key={l}>{l}</option>)}
        </select>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map(course => (
          <CourseCard key={course.slug} course={course} progress={courseProgress(course, progress.completedLessons)} />
        ))}
      </div>
      {!filtered.length && (
        <div className="rounded-2xl border bg-card px-5 py-12 text-center">
          <p role="status" className="font-semibold">No courses match these filters.</p>
          <button type="button" onClick={() => { setQuery(""); setLevel(""); }}
            className="mt-3 rounded-lg px-4 py-2 text-sm font-semibold text-primary underline underline-offset-4 hover:bg-muted">
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
