import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { LessonListItem } from "@/shared/types/content";

interface CourseNavigationProps {
  prevLesson: LessonListItem | null;
  nextLesson: LessonListItem | null;
  courseSlug: string;
}

/**
 * Previous / Next lesson navigation at the bottom of a lesson page.
 */
export function CourseNavigation({
  prevLesson,
  nextLesson,
  courseSlug,
}: CourseNavigationProps) {
  if (!prevLesson && !nextLesson) return null;

  return (
    <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
      {prevLesson ? (
        <Link
          href={`/courses/${courseSlug}/${prevLesson.slug}`}
          className="group flex items-center gap-3 p-5 rounded-2xl border border-neutral-200/60 hover:border-violet-200 hover:bg-violet-50/30 transition-all duration-300"
        >
          <ChevronLeft className="w-5 h-5 text-neutral-400 group-hover:text-violet-500 transition-colors shrink-0" />
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-1">
              Previous
            </p>
            <p className="text-[14px] font-semibold text-neutral-700 group-hover:text-violet-700 transition-colors truncate">
              {prevLesson.title}
            </p>
          </div>
        </Link>
      ) : (
        <div />
      )}
      {nextLesson && (
        <Link
          href={`/courses/${courseSlug}/${nextLesson.slug}`}
          className="group flex items-center justify-end gap-3 p-5 rounded-2xl border border-neutral-200/60 hover:border-violet-200 hover:bg-violet-50/30 transition-all duration-300 text-right"
        >
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-1">
              Next
            </p>
            <p className="text-[14px] font-semibold text-neutral-700 group-hover:text-violet-700 transition-colors truncate">
              {nextLesson.title}
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-neutral-400 group-hover:text-violet-500 transition-colors shrink-0" />
        </Link>
      )}
    </div>
  );
}

