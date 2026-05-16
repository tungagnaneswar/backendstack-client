"use client";

import { useState, useEffect, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronUp } from "lucide-react";
import { useScrollSpy } from "@/shared/hooks/useScrollSpy";
import { useReadingProgress } from "@/shared/hooks/useReadingProgress";
import { ReadingProgress } from "./reading-progress";
import { CourseHero } from "./course-hero";
import { LessonSidebar } from "./lesson-sidebar";
import { SectionToc } from "./section-toc";
import { MobileToc } from "./mobile-toc";
import { CourseNavigation } from "./course-navigation";
import { CourseCompletion } from "./course-completion";
import { getCourseBySlug } from "@/data/content/courses/course-catalog";
import type { ContentMeta, ContentHeading, LessonListItem } from "@/shared/types/content";

interface CourseLayoutProps {
  /** Server-compiled MDX content */
  children: React.ReactNode;
  /** Lesson metadata from frontmatter */
  meta: ContentMeta;
  /** Extracted h2/h3 headings for TOC */
  headings: ContentHeading[];
  /** All lessons in this course (for sidebar + navigation) */
  courseLessons: LessonListItem[];
  /** Course slug for URL construction */
  courseSlug: string;
}

/**
 * Main layout wrapper for lesson pages.
 * Manages scroll spy, reading progress, and keyboard navigation.
 * Composes all modular course components.
 */
export function CourseLayout({
  children,
  meta,
  headings,
  courseLessons,
  courseSlug,
}: CourseLayoutProps) {
  const [showTocMobile, setShowTocMobile] = useState(false);

  // Resolve course title for breadcrumb
  const courseData = courseSlug ? getCourseBySlug(courseSlug) : null;
  const courseTitle = courseData?.title || courseSlug;

  // Section IDs from h2 headings
  const sectionIds = useMemo(
    () => headings.filter((h) => h.level === 2).map((h) => h.id),
    [headings]
  );

  // Hooks
  const {
    activeSection,
    visitedSections,
    scrollToSection,
    completionPercent,
  } = useScrollSpy(sectionIds);
  const { progress, showScrollTop, scrollToTop } = useReadingProgress();

  // Lesson navigation
  const currentIndex = useMemo(
    () => courseLessons.findIndex((l) => l.slug === meta.slug),
    [courseLessons, meta.slug]
  );
  const prevLesson = currentIndex > 0 ? courseLessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex < courseLessons.length - 1
      ? courseLessons[currentIndex + 1]
      : null;

  // Keyboard navigation between sections
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      )
        return;
      const currentIdx = sectionIds.indexOf(activeSection);
      if (e.key === "ArrowDown" && currentIdx < sectionIds.length - 1) {
        e.preventDefault();
        scrollToSection(sectionIds[currentIdx + 1]);
      } else if (e.key === "ArrowUp" && currentIdx > 0) {
        e.preventDefault();
        scrollToSection(sectionIds[currentIdx - 1]);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeSection, sectionIds, scrollToSection]);

  const handleSectionClick = (id: string) => {
    scrollToSection(id);
    setShowTocMobile(false);
  };

  return (
    <>
      <ReadingProgress progress={progress} />

      <CourseHero
        meta={meta}
        courseSlug={courseSlug}
        courseTitle={courseTitle}
        sectionCount={sectionIds.length}
        currentIndex={currentIndex}
        totalLessons={courseLessons.length}
      />

      <section className="py-12 lg:py-16">
        <div className="container-page">
          <div className="flex gap-12 relative">
            {/* Left sidebar — lesson list */}
            <LessonSidebar
              lessons={courseLessons}
              currentSlug={meta.slug}
              courseSlug={courseSlug}
            />

            {/* Mobile TOC */}
            <MobileToc
              headings={headings}
              activeSection={activeSection}
              visitedSections={visitedSections}
              completionPercent={completionPercent}
              isOpen={showTocMobile}
              onToggle={() => setShowTocMobile(!showTocMobile)}
              onSectionClick={handleSectionClick}
            />

            {/* Main content */}
            <main className="flex-1 min-w-0 max-w-3xl">
              <div className="lesson-content">{children}</div>

              <CourseCompletion
                courseSlug={courseSlug}
                lessonSlug={meta.slug}
                nextLesson={nextLesson}
              />

              <CourseNavigation
                prevLesson={prevLesson}
                nextLesson={nextLesson}
                courseSlug={courseSlug}
              />
            </main>

            {/* Right sidebar — section TOC + progress */}
            <SectionToc
              headings={headings}
              activeSection={activeSection}
              visitedSections={visitedSections}
              completionPercent={completionPercent}
              onSectionClick={handleSectionClick}
            />
          </div>
        </div>
      </section>

      {/* Scroll to top */}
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

