"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, Compass, Download, Route, Search } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/shared/ui/sheet";
import { useProgress } from "@/shared/hooks/useProgress";
import { courseProgress } from "@/shared/lib/progress";
import type { CourseTrack } from "@/shared/api/catalog";
import brand from "@/shared/components/layout/brand.module.css";
import { CourseCard } from "../components/course-card";
import { CourseModel } from "../components/course-model";
import { category, collections, goals, matchingLesson, pathFor } from "../study";
import css from "../courses.module.css";

function PathPicker({ courses, read }: { courses: CourseTrack[]; read: string[] }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const goal = goals[index];
  const lessons = pathFor(courses, goal);
  const next = lessons.find(lesson => !read.includes(lesson.key));
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="inline-flex items-center gap-2 hover:underline"><Compass size={18} aria-hidden /> Find my path</SheetTrigger>
      <SheetContent className={brand.brand + " " + css.panel}>
        <SheetTitle className="pr-8 text-2xl font-bold tracking-tight">What’s your goal?</SheetTitle>
        <SheetDescription>Pick a project and follow the steps. Lessons you’ve read are checked off.</SheetDescription>
        <div className={css.filters}>
          {goals.map((item, i) => <button key={item.title} aria-pressed={index === i}
            onClick={() => setIndex(i)}>{item.title}</button>)}
        </div>
        <p>{goal.description}</p>
        <ol className={css.path}>
          {lessons.map((lesson, i) => <li key={lesson.key}>
            <Link href={lesson.href} onClick={() => setOpen(false)}>
              <span>{read.includes(lesson.key) ? <Check size={16} aria-label="Read" /> : i + 1}</span>
              <div>{lesson.title}<small>{lesson.readTime}</small></div>
            </Link>
          </li>)}
          <li><Link href={goal.href} onClick={() => setOpen(false)}>
            <span><ArrowRight size={16} /></span>{goal.task}
          </Link></li>
        </ol>
        <Link className={css.cta} href={next?.href ?? goal.href} onClick={() => setOpen(false)}>
          {next ? "Start next lesson" : goal.task} <ArrowRight size={17} aria-hidden />
        </Link>
      </SheetContent>
    </Sheet>
  );
}

const priority = ["java", "databases", "spring-boot"];
const rank = (slug: string) => priority.includes(slug) ? priority.indexOf(slug) : priority.length;

export function CoursesPage({ courses }: { courses: CourseTrack[] }) {
  const { progress } = useProgress();
  const read = progress.completedLessons;
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("");
  const [group, setGroup] = useState("All");
  const ordered = [...courses].sort((a, b) => rank(a.slug) - rank(b.slug));
  const recent = read.map(key => key.split("/")[0]).reverse();
  const resume = recent.map(slug => ordered.find(item => item.slug === slug))
    .find(item => item && courseProgress(item, read).percent < 100);
  const featured = resume ?? ordered[0];
  const needle = query.toLowerCase().trim();
  const categories = ["All", ...Object.keys(collections), "More"].filter(name =>
    name === "All" || courses.some(item => category(item.slug) === name));
  const filtered = ordered.filter(course => {
    const text = [course.title, course.description, course.slug, ...course.topics].join(" ").toLowerCase();
    return (group === "All" || category(course.slug) === group) && course.level.includes(level) &&
      (text.includes(needle) || matchingLesson(course, needle));
  });
  function reset() { setQuery(""); setLevel(""); setGroup("All"); }

  return (
    <div className={brand.brand}>
      <div className={css.page}>
        <header className={css.hero}>
          <div className={css.copy}>
            <h1>Course <em>library</em></h1>
            <p>Build a Java service, follow a request into PostgreSQL and debug it when things go wrong.</p>
            <div className={css.actions}>
              {featured && <Link className={css.cta} href={courseProgress(featured, read).href}>
                {resume ? "Resume " + resume.title : "Start " + featured.title} <ArrowRight size={18} aria-hidden />
              </Link>}
              <Link href="/roadmap" className={css.alt}><Route size={18} aria-hidden /> Java roadmap</Link>
            </div>
          </div>
          <CourseModel />
        </header>

        <div className={css.tools}>
          <h2>Explore courses <span aria-live="polite">({filtered.length})</span></h2>
          <div className={css.searchBar}>
            <label className={css.search}>
              <Search size={18} aria-hidden />
              <input type="search" value={query} aria-label="Search courses and lessons" placeholder="Find a topic"
                onChange={e => setQuery(e.target.value)} />
            </label>
            <select aria-label="Difficulty" value={level} onChange={e => setLevel(e.target.value)}>
              <option value="">All levels</option>
              {["Beginner", "Intermediate", "Advanced"].map(l => <option key={l}>{l}</option>)}
            </select>
          </div>
        </div>
        <div className={css.filters} role="group" aria-label="Course topics">
          {categories.map(name => <button key={name} aria-pressed={group === name}
            onClick={() => setGroup(name)}>{name}</button>)}
          {(needle || level || group !== "All") && <button className={css.clear} onClick={reset}>Clear filters</button>}
        </div>
        <div className={css.cards}>
          {filtered.map(course => <CourseCard key={course.slug} course={course} match={matchingLesson(course, needle)}
            progress={courseProgress(course, read)} />)}
        </div>
        {!filtered.length && <p className={css.empty} role="status">No matches. Try a different keyword or clear the filters.</p>}
        <nav className={css.resources} aria-label="Practice and projects">
          <PathPicker courses={courses} read={read} />
          <Link href="/project">Reservation project</Link>
          <Link href="/debugging">Debugging lab</Link>
          <Link href="/articles">Incident library</Link>
          <a href="/labs/reservation-lab.zip" download><Download size={16} aria-hidden /> Lab ZIP</a>
        </nav>
      </div>
    </div>
  );
}
