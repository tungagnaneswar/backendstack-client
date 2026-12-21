"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { LessonHeader } from "./lesson-header";
import { Button } from "@/shared/ui/button";
import {
  BookOpen,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Clipboard,
  Check,
  List,
  Zap,
  X,
} from "lucide-react";
import type { Course } from "@/data/content/courses";
import { StudyList } from "@/shared/components/layout/study-navigation";
import { LessonFeedback } from "./lesson-feedback";
import { useProgress } from "@/shared/hooks/useProgress";

import { getSectionIcon } from "./section-icon";
import { useReadingProgress } from "@/shared/hooks/useReadingProgress";
import { useScrollSpy } from "@/shared/hooks/useScrollSpy";

// Simple markdown-to-JSX renderer
function renderMarkdown(content: string) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Code blocks
    if (line.startsWith("```")) {
      const lang = line.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing ```
      elements.push(
        <div key={key++} className="my-6 min-w-0 group relative">
          {lang && (
            <div className="flex items-center justify-between px-4 py-2.5 bg-neutral-800 border border-neutral-700/50 rounded-t-xl">
              <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                {lang}
              </span>
              <CopyButton text={codeLines.join("\n")} />
            </div>
          )}
          <pre tabIndex={0}
            className={`bg-neutral-900 text-neutral-100 p-5 overflow-x-auto text-[13.5px] leading-relaxed font-mono ${lang
              ? "rounded-b-xl border border-t-0 border-neutral-700/50"
              : "rounded-xl border border-neutral-700/50"
              }`}
          >
            <code>{codeLines.join("\n")}</code>
          </pre>
        </div>
      );
      continue;
    }

    // Empty line
    if (line.trim() === "") {
      i++;
      continue;
    }

    // H3
    if (line.startsWith("### ")) {
      elements.push(
        <h3
          key={key++}
          className="text-[19px] font-bold text-neutral-900 dark:text-foreground mt-10 mb-4 tracking-tight"
        >
          {renderInline(line.slice(4))}
        </h3>
      );
      i++;
      continue;
    }

    // H4
    if (line.startsWith("#### ")) {
      elements.push(
        <h4
          key={key++}
          className="text-[16px] font-semibold text-neutral-800 dark:text-neutral-200 mt-8 mb-3"
        >
          {renderInline(line.slice(5))}
        </h4>
      );
      i++;
      continue;
    }

    // Blockquote
    if (line.startsWith("> ")) {
      const quoteLines: string[] = [line.slice(2)];
      i++;
      while (i < lines.length && lines[i].startsWith("> ")) {
        quoteLines.push(lines[i].slice(2));
        i++;
      }
      elements.push(
        <blockquote
          key={key++}
          className="my-6 border-l-[3px] border-primary dark:border-primary bg-neutral-50 dark:bg-card pl-5 pr-4 py-4 rounded-r-lg text-[15px] text-neutral-700 dark:text-neutral-300 leading-relaxed italic border-y border-r border-neutral-200/50 dark:border-border"
        >
          {renderInline(quoteLines.join(" "))}
        </blockquote>
      );
      continue;
    }

    // Table
    if (line.includes("|") && line.trim().startsWith("|")) {
      const tableLines: string[] = [line];
      i++;
      while (i < lines.length && lines[i].includes("|") && lines[i].trim().startsWith("|")) {
        tableLines.push(lines[i]);
        i++;
      }

      const rows = tableLines
        .filter((l) => !l.match(/^\|\s*[-:]+/)) // skip separator row
        .map((l) =>
          l
            .split("|")
            .filter((c) => c.trim() !== "")
            .map((c) => c.trim())
        );

      if (rows.length > 0) {
        const headerRow = rows[0];
        const bodyRows = rows.slice(1);
        elements.push(
          <div key={key++} className="my-6 overflow-x-auto rounded-xl border border-neutral-200/80 dark:border-border">
            <table className="w-full text-[14px]">
              <thead>
                <tr className="bg-neutral-50 dark:bg-muted/50">
                  {headerRow.map((cell, ci) => (
                    <th
                      key={ci}
                      className="px-4 py-3 text-left font-semibold text-neutral-700 dark:text-foreground border-b border-neutral-200/80 dark:border-border"
                    >
                      {renderInline(cell)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bodyRows.map((row, ri) => (
                  <tr
                    key={ri}
                    className="border-b border-neutral-100 dark:border-border/60 last:border-0 hover:bg-neutral-50/50 dark:hover:bg-muted/30 transition-colors"
                  >
                    {row.map((cell, ci) => (
                      <td
                        key={ci}
                        className="px-4 py-3 text-neutral-600 dark:text-neutral-300"
                      >
                        {renderInline(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        continue;
      }
    }

    // Unordered list
    if (line.startsWith("- ")) {
      const listItems: string[] = [line.slice(2)];
      i++;
      while (i < lines.length && lines[i].startsWith("- ")) {
        listItems.push(lines[i].slice(2));
        i++;
      }
      elements.push(
        <ul key={key++} className="my-4 space-y-2.5">
          {listItems.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-[15px] text-neutral-700 dark:text-neutral-300 leading-relaxed"
            >
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-neutral-400 dark:bg-neutral-500 shrink-0" />
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s/.test(line)) {
      const listItems: string[] = [line.replace(/^\d+\.\s/, "")];
      i++;
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        listItems.push(lines[i].replace(/^\d+\.\s/, ""));
        i++;
      }
      elements.push(
        <ol key={key++} className="my-4 space-y-2.5 counter-reset-list">
          {listItems.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-[15px] text-neutral-700 dark:text-neutral-300 leading-relaxed"
            >
              <span className="mt-0.5 w-6 h-6 rounded-full bg-neutral-100 dark:bg-muted flex items-center justify-center shrink-0 text-[12px] font-semibold text-muted-foreground">
                {idx + 1}
              </span>
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Regular paragraph
    elements.push(
      <p
        key={key++}
        className="text-[15.5px] text-neutral-700 dark:text-neutral-300 leading-[1.85] mb-4"
      >
        {renderInline(line)}
      </p>
    );
    i++;
  }

  return elements;
}

// Render inline markdown: bold, italic, code, links
function renderInline(text: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  let remaining = text;
  let key = 0;

  while (remaining.length > 0) {
    // Bold + italic
    const boldItalicMatch = remaining.match(/\*\*\*(.*?)\*\*\*/);
    // Bold
    const boldMatch = remaining.match(/\*\*(.*?)\*\*/);
    // Italic
    const italicMatch = remaining.match(/\*(.*?)\*/);
    // Inline code
    const codeMatch = remaining.match(/`(.*?)`/);
    // Markdown links [text](url)
    const linkMatch = remaining.match(/\[([^\]]+)\]\(([^)]+)\)/);

    // Find earliest match
    const matches = [
      boldItalicMatch ? { type: "bolditalic", match: boldItalicMatch } : null,
      boldMatch ? { type: "bold", match: boldMatch } : null,
      italicMatch ? { type: "italic", match: italicMatch } : null,
      codeMatch ? { type: "code", match: codeMatch } : null,
      linkMatch ? { type: "link", match: linkMatch } : null,
    ]
      .filter(Boolean)
      .sort((a, b) => a!.match.index! - b!.match.index!);

    if (matches.length === 0) {
      parts.push(remaining);
      break;
    }

    const earliest = matches[0]!;
    const idx = earliest.match.index!;

    // Add text before match
    if (idx > 0) {
      parts.push(remaining.slice(0, idx));
    }

    switch (earliest.type) {
      case "bolditalic":
        parts.push(
          <strong key={key++} className="font-bold italic text-neutral-900 dark:text-foreground">
            {earliest.match[1]}
          </strong>
        );
        break;
      case "bold":
        parts.push(
          <strong key={key++} className="font-semibold text-neutral-900 dark:text-foreground">
            {earliest.match[1]}
          </strong>
        );
        break;
      case "italic":
        parts.push(
          <em key={key++} className="italic text-neutral-600 dark:text-neutral-400">
            {earliest.match[1]}
          </em>
        );
        break;
      case "code":
        parts.push(
          <code
            key={key++}
            className="px-1.5 py-0.5 bg-neutral-100 dark:bg-muted text-neutral-800 dark:text-foreground rounded-md text-[13.5px] font-mono border border-neutral-200/60 dark:border-border"
          >
            {earliest.match[1]}
          </code>
        );
        break;
      case "link":
        parts.push(
          <a
            key={key++}
            href={earliest.match[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-violet-600 hover:text-violet-800 underline underline-offset-2 decoration-violet-300 hover:decoration-violet-500 transition-colors"
          >
            {earliest.match[1]}
          </a>
        );
        break;
    }

    remaining = remaining.slice(idx + earliest.match[0].length);
  }

  return parts;
}

// Copy button for code blocks
function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setFailed(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setFailed(true);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium text-neutral-300 hover:text-white hover:bg-neutral-700 transition-all duration-200"
    >
      {copied ? (
        <>
          <Check className="w-3 h-3" />
          Copied
        </>
      ) : (
        <>
          <Clipboard className="w-3 h-3" />
          {failed ? "Select and copy manually" : "Copy"}
        </>
      )}
    </button>
  );
}

type CourseRendererProps = {
  lesson: Course;
  courseLessons: Pick<Course, "title" | "slug">[];
  courseSlug: string;
  courseTitle: string;
  courseLevel: string;
};

export function CourseRenderer({ lesson, courseLessons, courseSlug, courseTitle, courseLevel }: CourseRendererProps) {
  const { completeLesson, isLessonCompleted } = useProgress();
  const [showTocMobile, setShowTocMobile] = useState(false);
  const sectionIds = useMemo(() => lesson.sections.map(section => section.id), [lesson.sections]);
  const { progress: readProgress, showScrollTop, scrollToTop } = useReadingProgress();
  const { activeSection, visitedSections, completionPercent, scrollToSection: goTo } = useScrollSpy(sectionIds);
  const scrollToSection = useCallback((id: string) => {
    setShowTocMobile(false);
    goTo(id);
  }, [goTo]);

  const isCompleted = isLessonCompleted(courseSlug, lesson.slug);

  // Next/Previous lesson navigation
  const currentIndex = useMemo(() => courseLessons.findIndex(a => a.slug === lesson.slug), [courseLessons, lesson.slug]);
  const courseHref = "/courses/" + courseSlug;
  const lessonLinks = courseLessons.map(item => ({
    href: courseHref + "/" + item.slug,
    title: item.title,
    completed: isLessonCompleted(courseSlug, item.slug),
  }));
  const prevLesson = lessonLinks[currentIndex - 1];
  const nextLesson = currentIndex >= 0 ? lessonLinks[currentIndex + 1] : undefined;

  // Keyboard navigation between sections
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || (e.target instanceof Element && e.target.closest("input, textarea, select, button, a, [contenteditable]"))) return;
      const currentIdx = lesson.sections.findIndex(s => s.id === activeSection);
      if (e.key === "ArrowDown" && currentIdx < lesson.sections.length - 1) {
        e.preventDefault();
        scrollToSection(lesson.sections[currentIdx + 1].id);
      } else if (e.key === "ArrowUp" && currentIdx > 0) {
        e.preventDefault();
        scrollToSection(lesson.sections[currentIdx - 1].id);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeSection, lesson.sections, scrollToSection]);

  return (
    <>
      {/* Reading progress bar */}
      <div className="fixed top-16 lg:top-[72px] left-[var(--rail,0px)] right-0 z-40 h-[3px] bg-transparent">
        <div
          className="h-full bg-primary"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <div className="pt-16 lg:pt-[72px]">
        <LessonHeader
          lesson={lesson}
          courseTitle={courseTitle}
          courseHref={courseHref}
          courseLevel={courseLevel}
          lessons={lessonLinks}
          current={currentIndex}
        />
      </div>

      {/* Content Area */}
      <section className="pt-6 pb-12 lg:pt-8 lg:pb-16">
        <div className="container-page">
          <div className="lesson-columns relative">
            <aside className="lesson-index hidden xl:block">
              <div className="sticky top-24 flex max-h-[calc(100dvh-8rem)] flex-col">
                <StudyList current={currentIndex} items={lessonLinks} label="Course lessons" />
              </div>
            </aside>

            {/* Mobile TOC toggle */}
            <button
              onClick={() => setShowTocMobile(!showTocMobile)}
              className="fixed bottom-20 right-4 z-40 lg:hidden w-12 h-12 rounded-full bg-neutral-900 text-white shadow-xl flex items-center justify-center hover:bg-neutral-800 transition-colors"
              aria-expanded={showTocMobile} aria-label="Table of contents"
            >
              <List className="w-5 h-5" />
            </button>

            {/* Mobile TOC overlay */}
            <AnimatePresence>
              {showTocMobile && (
                <div className="fixed inset-0 z-50 lg:hidden">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/30 backdrop-blur-sm"
                    onClick={() => setShowTocMobile(false)}
                  />
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    className="absolute bottom-0 left-0 right-0 bg-card border-t border-border rounded-t-2xl p-6 pb-10 max-h-[70vh] overflow-y-auto shadow-2xl"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest">
                        On this page
                      </p>
                      <button aria-label="Close table of contents" onClick={() => setShowTocMobile(false)} className="p-1 rounded-lg hover:bg-muted transition-colors">
                        <X className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </div>
                    <nav className="space-y-1">
                      {lesson.sections.map((section) => {
                        const Icon = getSectionIcon(section.title);
                        const isVisited = visitedSections.has(section.id);
                        return (
                          <button
                            key={section.id}
                            onClick={() => scrollToSection(section.id)}
                            className={`flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-lg text-[14px] transition-all duration-200 ${activeSection === section.id
                              ? "bg-primary/10 text-primary font-semibold"
                              : isVisited
                                ? "text-foreground hover:bg-muted"
                                : "text-muted-foreground hover:text-foreground hover:bg-muted"
                              }`}
                          >
                            <Icon className="w-4 h-4 shrink-0" />
                            <span className="flex-1">{section.title}</span>
                            {isVisited && activeSection !== section.id && (
                              <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </nav>
                    <div className="mt-4 pt-4 border-t border-border">
                      <div className="flex items-center justify-between text-[12px] text-muted-foreground">
                        <span>{visitedSections.size} of {lesson.sections.length} sections read</span>
                        <span className="font-semibold text-foreground">{completionPercent}%</span>
                      </div>
                      <div className="mt-2 w-full h-1.5 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${completionPercent}%` }} />
                      </div>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* Main lesson body */}
            <article className="min-w-0 [overflow-wrap:anywhere] [&_pre]:overflow-x-auto [&_p]:leading-[1.8]">
              {lesson.sections.map((section, idx) => {
                const SectionIcon = getSectionIcon(section.title);
                return (
                  <section key={section.id} id={section.id}
                    className={`${idx > 0 ? "mt-10 pt-10 border-t border-border" : ""}`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <span className="flex shrink-0 items-center justify-center w-9 h-9 rounded-xl bg-primary/10 text-primary">
                        <SectionIcon className="w-[18px] h-[18px]" />
                      </span>
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="shrink-0 text-[12px] font-semibold text-muted-foreground">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h2 className="text-xl sm:text-[26px] font-bold text-neutral-900 dark:text-foreground tracking-tight">
                          {section.title}
                        </h2>
                      </div>
                    </div>

                    <div className="lesson-content">
                      {renderMarkdown(section.content)}
                    </div>
                  </section>
                );
              })}

              <LessonFeedback key={courseSlug + "/" + lesson.slug} course={courseSlug} lesson={lesson.slug} />

              {/* End Card */}
              <div className="mt-20 p-10 rounded-[2.5rem] border border-border bg-gradient-to-br from-indigo-50/50 via-white to-white dark:from-card dark:via-card dark:to-card text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16" />

                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-2xl ${isCompleted ? 'bg-emerald-500' : 'bg-gradient-to-br from-teal-600 to-emerald-600'} flex items-center justify-center mx-auto mb-6 shadow-xl shadow-primary/25`}>
                    {isCompleted ? <Check className="w-8 h-8 text-white" /> : <BookOpen className="w-8 h-8 text-white" />}
                  </div>

                  <h3 className="text-2xl font-black text-slate-900 dark:text-foreground mb-3 tracking-tight">
                    {isCompleted ? "Lesson Mastered! 🏆" : "You made it to the end! 🎉"}
                  </h3>

                  <p className="text-[16px] text-slate-500 dark:text-muted-foreground max-w-md mx-auto leading-relaxed mb-8">
                    {isCompleted
                      ? "You've already earned 50 XP for this lesson. Great job staying consistent!"
                      : `Mark this lesson complete to save your progress and earn 50 XP.`}
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    {!isCompleted ? (
                      <Button
                        onClick={() => completeLesson(courseSlug, lesson.slug)}
                        className="w-full sm:w-auto px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl font-bold text-[15px] shadow-lg shadow-primary/25 transition-all hover:-translate-y-1"
                      >
                        <Zap className="w-4 h-4 mr-2 fill-current" />
                        Mark lesson complete
                      </Button>
                    ) : nextLesson ? (
                      <Link
                        href={nextLesson.href}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground text-[15px] font-bold rounded-2xl hover:bg-primary/90 transition-all duration-300 shadow-md hover:-translate-y-1"
                      >
                        Next Lesson: {nextLesson.title.split('–')[0]}
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    ) : (
                      <Link
                        href={courseHref}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground text-[15px] font-bold rounded-2xl hover:bg-primary/90 transition-all duration-300 shadow-md hover:-translate-y-1"
                      >
                        Back to course overview
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>

              {/* Next / Previous Lesson Navigation */}
              {(prevLesson || nextLesson) && (
                <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {prevLesson ? (
                    <Link
                      href={prevLesson.href}
                      className="group flex items-center gap-3 p-5 rounded-2xl border border-border bg-card hover:border-primary/40 transition-all duration-300"
                    >
                      <ChevronLeft className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">Previous</p>
                        <p className="text-[14px] font-semibold text-foreground group-hover:text-primary transition-colors">{prevLesson.title}</p>
                      </div>
                    </Link>
                  ) : <div className="hidden sm:block" />}
                  {nextLesson && (
                    <Link
                      href={nextLesson.href}
                      className="group flex items-center justify-end gap-3 p-5 rounded-2xl border border-border bg-card hover:border-primary/40 transition-all duration-300 text-right"
                    >
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">Next</p>
                        <p className="text-[14px] font-semibold text-foreground group-hover:text-primary transition-colors">{nextLesson.title}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                    </Link>
                  )}
                </div>
              )}
            </article>

            {/* Right Sidebar (TOC & Progress Desktop) */}
            <aside className="hidden lg:block">
              <div className="sticky top-24 max-h-[calc(100dvh-8rem)] overflow-y-auto [scrollbar-width:thin]">
                <div className="mb-8">
                  <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest mb-4">
                    On this page
                  </p>
                  <nav className="space-y-0.5">
                    {lesson.sections.map((section) => {
                      const Icon = getSectionIcon(section.title);
                      const isVisited = visitedSections.has(section.id);
                      return (
                        <button
                          key={section.id}
                          onClick={() => scrollToSection(section.id)}
                          className={`flex items-center gap-2.5 w-full text-left px-3 py-2 rounded-lg text-[13px] transition-all duration-200 group ${activeSection === section.id
                            ? "bg-primary/10 text-primary font-semibold"
                            : isVisited
                              ? "text-foreground hover:bg-muted"
                              : "text-muted-foreground hover:text-foreground hover:bg-muted"
                            }`}
                        >
                          <Icon className={`w-3.5 h-3.5 shrink-0 ${activeSection === section.id ? "text-primary" : ""}`} />
                          <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{section.title}</span>
                          {isVisited && activeSection !== section.id && (
                            <Check className="w-3 h-3 text-emerald-500 shrink-0 opacity-70" />
                          )}
                        </button>
                      );
                    })}
                  </nav>
                </div>

                <div className="pt-6 border-t border-border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                      Sections Read
                    </span>
                    <span className="text-[12px] font-semibold text-primary">
                      {completionPercent}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
                      style={{ width: `${completionPercent}%` }}
                    />
                  </div>
                  <p className="mt-2 text-[11px] text-muted-foreground">
                    {visitedSections.size} / {lesson.sections.length} sections
                  </p>
                </div>

                {/* Keyboard shortcut hint */}
                <div className="mt-6 pt-6 border-t border-border">
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    <span className="font-medium">Tip:</span> Use <kbd className="px-1.5 py-0.5 bg-muted rounded text-[10px] font-mono border border-border">↑</kbd> <kbd className="px-1.5 py-0.5 bg-muted rounded text-[10px] font-mono border border-border">↓</kbd> to navigate sections
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>


      {/* Scroll to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-4 lg:right-8 z-40 w-10 h-10 rounded-full bg-neutral-900/90 text-white shadow-lg flex items-center justify-center hover:bg-neutral-800 transition-all duration-300 backdrop-blur-sm hover:scale-110"
            aria-label="Scroll to top"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>


    </>
  );
}
