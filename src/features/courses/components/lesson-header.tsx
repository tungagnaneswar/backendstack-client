import Link from "next/link";
import { BookOpen, ChartNoAxesColumnIncreasing, ChevronLeft, ChevronRight, Clock, MessagesSquare, ScanEye } from "lucide-react";
import type { Course } from "@/data/content/courses";
import { StudyDrawer } from "@/shared/components/layout/study-navigation";

type LessonLink = { href: string; title: string; completed: boolean };

type LessonHeaderProps = {
  courseTitle: string;
  courseHref: string;
  courseLevel: string;
  lesson: Course;
  lessons: LessonLink[];
  current: number;
  openTutor: (check: boolean) => void;
};

function LessonStep({ direction, target }: {
  direction: "Previous" | "Next";
  target?: LessonLink;
}) {
  const label = direction + " lesson";
  const styles = "inline-flex h-10 items-center justify-center gap-1 rounded-lg border px-2.5 text-sm font-medium sm:h-9 sm:px-3";
  const content = (
    <>
      {direction === "Previous" && <ChevronLeft size={16} aria-hidden />}
      <span className="hidden sm:inline">{direction}</span>
      {direction === "Next" && <ChevronRight size={16} aria-hidden />}
    </>
  );

  return target ? (
    <Link href={target.href} prefetch={false} title={target.title} aria-label={label + ": " + target.title}
      className={styles + " bg-card transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary"}>
      {content}
    </Link>
  ) : (
    <button type="button" disabled aria-label={label} className={styles + " text-muted-foreground opacity-50"}>
      {content}
    </button>
  );
}

export function LessonHeader({ courseTitle, courseHref, courseLevel, lesson, lessons, current, openTutor }: LessonHeaderProps) {
  const count = lesson.sections.length;
  return (
    <header className="border-b border-border bg-primary/[.045]">
      <div className="container-page lesson-columns">
        <div className="col-span-full min-w-0 py-5 lg:py-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
              <Link href={courseHref} className="font-semibold text-primary hover:underline underline-offset-4">
                {courseTitle}
              </Link>
              {current >= 0 && (
                <>
                  <span aria-hidden className="text-muted-foreground/50">/</span>
                  <span aria-current="page" className="text-muted-foreground tabular-nums">
                    Lesson {current + 1} of {lessons.length}
                  </span>
                </>
              )}
            </nav>
            <div className="flex w-full items-center justify-between gap-3 md:w-auto">
              <StudyDrawer title={courseTitle} href={courseHref} label="Course lessons"
                items={lessons} current={current} className="lesson-drawer xl:hidden" />
              {current >= 0 && lessons.length > 1 && (
                <nav aria-label="Lesson navigation" className="flex items-center gap-2">
                  <LessonStep direction="Previous" target={lessons[current - 1]} />
                  <LessonStep direction="Next" target={lessons[current + 1]} />
                </nav>
              )}
            </div>
          </div>

          <h1 className="mt-4 text-[26px] font-bold leading-[1.18] tracking-tight text-balance [overflow-wrap:anywhere] sm:text-[32px] lg:text-[42px] lg:tracking-[-.045em]">
            {lesson.title}
          </h1>
          <p className="mt-2 max-w-3xl text-base leading-6 text-muted-foreground">{lesson.description}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] leading-5 text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Clock size={15} aria-hidden /> {lesson.readTime}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BookOpen size={15} aria-hidden /> {count} {count === 1 ? "section" : "sections"}
            </span>
            {courseLevel && (
              <span className="inline-flex items-center gap-1.5" title="Course level">
                <ChartNoAxesColumnIncreasing size={16} aria-hidden />
                <span className="sr-only">Course level</span>{courseLevel}
              </span>
            )}
          </div>
          {count > 0 && (
            <div className="mt-5 flex flex-wrap gap-2 text-sm font-semibold">
              <button type="button" onClick={() => openTutor(false)} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 text-primary-foreground hover:opacity-90">
                <MessagesSquare size={18} aria-hidden /> Lesson tutor
              </button>
              <button type="button" onClick={() => openTutor(true)} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card px-4 hover:border-primary">
                <ScanEye size={18} aria-hidden /> Quick check
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
