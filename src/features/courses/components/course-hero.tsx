import Link from "next/link";
import { ChevronRight, Clock, BookOpen, User, Calendar } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { FadeIn } from "@/shared/ui/motion-wrapper";
import type { ContentMeta } from "@/shared/types/content";

interface CourseHeroProps {
  meta: ContentMeta;
  courseSlug: string;
  courseTitle: string;
  sectionCount: number;
  currentIndex: number;
  totalLessons: number;
}

/**
 * Hero section for a lesson page — breadcrumb, title, description, meta info.
 */
export function CourseHero({
  meta,
  courseSlug,
  courseTitle,
  sectionCount,
  currentIndex,
  totalLessons,
}: CourseHeroProps) {
  return (
    <section className="pt-28 pb-12 lg:pt-36 lg:pb-16 border-b border-neutral-100 bg-gradient-to-b from-neutral-50/80 to-white">
      <div className="container-page max-w-4xl">
        <FadeIn>
          {/* Breadcrumb */}
          {courseSlug && (
            <nav
              className="flex items-center gap-2 text-[13px] text-neutral-400 mb-6"
              aria-label="Breadcrumb"
            >
              <Link
                href="/courses"
                className="hover:text-neutral-600 transition-colors"
              >
                Courses
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link
                href={`/courses/${courseSlug}`}
                className="hover:text-neutral-600 transition-colors"
              >
                {courseTitle}
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-neutral-600 font-medium truncate max-w-[200px]">
                {meta.title}
              </span>
            </nav>
          )}

          <div className="flex items-center gap-3 mb-5">
            <Badge className="bg-violet-100 text-violet-700 border-0 text-[11px] font-semibold px-3 py-1 rounded-full">
              {meta.category}
            </Badge>
            {currentIndex >= 0 && (
              <span className="text-[12px] text-neutral-400 font-medium">
                Lesson {currentIndex + 1} of {totalLessons}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-neutral-900 tracking-tight leading-[1.15] mb-5">
            {meta.title}
          </h1>

          <p className="text-[17px] text-neutral-500 leading-relaxed max-w-3xl mb-8">
            {meta.description}
          </p>

          <div className="flex flex-wrap items-center gap-5 text-[13px] text-neutral-400">
            <span className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" />
              {meta.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {meta.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {meta.estimatedReadTime}
            </span>
            <span className="flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              {sectionCount} sections
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

