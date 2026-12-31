"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, BookOpen, Check, ChevronDown, ChevronLeft, ChevronRight, Clock3, CodeXml, Search } from "lucide-react";
import type { CourseTrack } from "@/shared/api/catalog";
import { courseProgress } from "@/shared/lib/progress";
import { useProgress } from "@/shared/hooks/useProgress";
import brand from "@/shared/components/layout/brand.module.css";
import { CourseModel } from "../components/course-model";
import { chapters, readingTime } from "../study";
import css from "../courses.module.css";

export function CourseOverviewPage({ track, practice }: { track: CourseTrack; practice: string[] }) {
  const { progress, isLessonCompleted } = useProgress();
  const { count, total, percent, href } = courseProgress(track, progress.completedLessons);
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState("All");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const time = readingTime(track);
  const groups = chapters(track);
  const link = (slug: string) => "/courses/" + track.slug + "/" + slug;
  const filtered = groups.flatMap(group => {
    const lessons = group.lessons.map((lesson, i) => ({
      ...lesson, number: group.start + i + 1, done: isLessonCompleted(track.slug, lesson.slug),
      practice: practice.includes(link(lesson.slug)),
    })).filter(item => (mode === "All" || (mode === "Unread" ? !item.done : item.practice)) &&
      (item.title + " " + group.name).toLowerCase().includes(query.toLowerCase().trim()));
    return lessons.length ? [{ ...group, visible: lessons }] : [];
  });
  const focus = filtered.find(group => group.visible.some(item => link(item.slug) === href)) ?? filtered[0];
  const searching = !!query.trim() || mode !== "All";
  return (
    <div className={brand.brand}>
      <article className={css.page}>
        <Link href="/courses" className={css.back}><ChevronLeft size={17} aria-hidden /> Course library</Link>
        <header className={css.hero}>
          <div className={css.copy}>
            <div className={css.facts}>
              <span>{track.level}</span><span><BookOpen size={16} />{total} {total === 1 ? "lesson" : "lessons"}</span>
              {time && <span><Clock3 size={16} />{time}</span>}
            </div>
            <h1>{track.title}</h1>
            <p>{track.description}</p>
            {total > 0 && <div className={css.actions}>
              <Link href={href} className={css.cta}>
                {count === total ? "Review course" : count ? "Resume learning" : "Start learning"}
                <ArrowRight size={17} aria-hidden />
              </Link>
              <div className={css.meter}>
                {count} of {total} read
                <div><span style={{ width: percent + "%" }} /></div>
              </div>
            </div>}
          </div>
          <CourseModel slug={track.slug} title={track.title} />
        </header>

        {total > 0 ? <>
          <div className={css.tools}>
            <h2>Curriculum {groups.length > 1 && <span>· {groups.length} modules</span>}</h2>
            <label className={css.search}><Search size={17} />
              <input type="search" value={query} onChange={event => setQuery(event.target.value)}
                placeholder="Find a lesson" aria-label="Find a lesson" />
            </label>
          </div>
          <div className={css.filters}>
            {["All", "Unread", ...(practice.length ? ["With practice"] : [])].map(item =>
              <button key={item} aria-pressed={mode === item} onClick={() => setMode(item)}>{item}</button>)}
            {searching && <button className={css.clear} onClick={() => { setQuery(""); setMode("All"); }}>Clear filters</button>}
          </div>
          {!filtered.length && <p role="status" className={css.empty}>No lessons match this view.</p>}
          {filtered.map(group => {
            const open = searching || (expanded[group.name] ?? group === focus);
            const numbered = groups.length > 1;
            return (
              <section key={group.name} className={css.module}>
                {numbered && <h3>
                  <button aria-expanded={open} disabled={searching} onClick={() => setExpanded({ ...expanded, [group.name]: !open })}>
                    {group.name}
                    <small>{group.visible.length} {group.visible.length === 1 ? "lesson" : "lessons"}</small>
                    {!searching && <ChevronDown size={18} aria-hidden className={open ? "rotate-180" : ""} />}
                  </button>
                </h3>}
                {(open || !numbered) && <ol>
                  {group.visible.map(item => <li key={item.slug}>
                    <Link prefetch={false} href={link(item.slug)} className={css.lesson} data-next={href === link(item.slug) && !item.done}>
                      <span className={css.number}>{item.done ? <Check aria-label="Read" size={17} /> : String(item.number).padStart(2,"0")}</span>
                      <div>
                        {item.title}
                        <small>{item.readTime} {item.practice && <span><CodeXml size={15} aria-hidden /> Practice</span>}</small>
                      </div>
                      <ChevronRight size={17} aria-hidden />
                    </Link>
                  </li>)}
                </ol>}
              </section>
            );
          })}
          <p className={css.note}>Read for free. Open a lesson for study help, examples and a quick check. Sign in to sync reading progress.</p>
        </> : <p className={css.empty}>No lessons have been published for this course yet.</p>}
      </article>
    </div>
  );
}
