import Link from "next/link";
import type { LessonListItem } from "@/shared/types/content";

interface LessonSidebarProps {
  lessons: LessonListItem[];
  currentSlug: string;
  courseSlug: string;
}

/**
 * Left sidebar — lists all lessons in the current course with active state.
 */
export function LessonSidebar({
  lessons,
  currentSlug,
  courseSlug,
}: LessonSidebarProps) {
  return (
    <aside className="hidden lg:block w-64 shrink-0">
      <div className="sticky top-28">
        <p className="text-[11px] font-semibold text-neutral-400 uppercase tracking-widest mb-4">
          Course Lessons
        </p>
        <nav className="space-y-1 max-h-[calc(100vh-10rem)] overflow-y-auto pr-1">
          {lessons.map((lesson, idx) => {
            const isActive = lesson.slug === currentSlug;
            return (
              <Link
                key={lesson.slug}
                href={`/courses/${courseSlug}/${lesson.slug}`}
                className={`block w-full text-left px-3 py-2 rounded-lg text-[13px] transition-all duration-200 ${
                  isActive
                    ? "bg-violet-50 text-violet-700 font-semibold"
                    : "text-neutral-500 hover:text-neutral-700 hover:bg-neutral-50"
                }`}
              >
                <span className="font-medium mr-1.5">{idx + 1}.</span>{" "}
                {lesson.title}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

