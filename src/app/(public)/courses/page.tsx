import { getCourses } from "@/content/courses";
import { getAllArticles, getCourseSlugForArticle } from "@/content/articles";
import Link from "next/link";
import * as Icons from "lucide-react";
import { ArrowRight, GraduationCap, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Learning Paths | Gnanadhan",
  description:
    "Master new skills from absolute basics to advanced enterprise patterns. Crystal clear explanations, real-world analogies, and interview-focused insights.",
};

export default function LearnPage() {
  const courses = getCourses();
  const allArticles = getAllArticles();

  // Pre-compute lesson counts per course
  const lessonCounts: Record<string, number> = {};
  courses.forEach((course) => {
    lessonCounts[course.slug] = allArticles.filter(
      (a) => getCourseSlugForArticle(a) === course.slug
    ).length;
  });

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-14 lg:pt-40 lg:pb-20 border-b border-neutral-100 bg-gradient-to-b from-neutral-50/80 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5 mb-6">
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-violet-100 text-violet-600">
                <GraduationCap className="w-5 h-5" />
              </span>
              <Badge className="bg-violet-50 text-violet-600 border-violet-200/60 text-[12px] font-semibold px-3 py-1 rounded-full">
                {courses.length} Courses Available
              </Badge>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 tracking-tight leading-[1.1] mb-5">
              Learning Paths
            </h1>
            <p className="text-lg sm:text-xl text-neutral-500 leading-relaxed">
              Master new skills from absolute basics to advanced enterprise
              patterns. Crystal clear explanations, real-world analogies, and
              interview-focused insights.
            </p>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => {
              const IconComponent =
                (Icons[course.icon as keyof typeof Icons] as React.ElementType) ||
                Icons.BookOpen;
              const count = lessonCounts[course.slug] || 0;

              return (
                <Link
                  key={course.slug}
                  href={`/courses/${course.slug}`}
                  className="group relative flex flex-col bg-white rounded-2xl border border-neutral-200/70 overflow-hidden hover:shadow-xl hover:shadow-neutral-200/50 hover:-translate-y-1 transition-all duration-300 ease-out"
                >
                  {/* Color accent bar */}
                  <div
                    className={`h-1 w-full bg-gradient-to-r ${course.color.replace(/\/10/g, "/60")}`}
                  />

                  <div className="p-7 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex items-center justify-center w-11 h-11 rounded-xl ${course.iconBg} ${course.iconColor}`}
                        >
                          <IconComponent className="w-5.5 h-5.5" />
                        </span>
                        <Badge className="bg-neutral-100 text-neutral-600 hover:bg-neutral-200 border-0 text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                          {course.level}
                        </Badge>
                      </div>
                    </div>

                    <h3 className="text-[19px] font-bold text-neutral-900 tracking-tight mb-2.5 group-hover:text-violet-600 transition-colors">
                      {course.title}
                    </h3>

                    <p className="text-[14.5px] text-neutral-500 leading-relaxed mb-6 flex-1">
                      {course.description}
                    </p>

                    <div className="flex items-center justify-between mt-auto pt-5 border-t border-neutral-100">
                      <div className="flex flex-wrap gap-1.5 text-[11px] text-neutral-500 font-medium">
                        {course.topics.slice(0, 3).map((topic) => (
                          <span
                            key={topic}
                            className="px-2 py-0.5 bg-neutral-50 rounded-md border border-neutral-100"
                          >
                            {topic}
                          </span>
                        ))}
                        {course.topics.length > 3 && (
                          <span className="px-2 py-0.5 bg-neutral-50 rounded-md border border-neutral-100">
                            +{course.topics.length - 3}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 shrink-0 ml-3">
                        {count > 0 && (
                          <span className="flex items-center gap-1 text-[12px] text-neutral-400 font-medium">
                            <BookOpen className="w-3.5 h-3.5" />
                            {count}
                          </span>
                        )}
                        <ArrowRight className="w-4 h-4 text-neutral-300 group-hover:text-violet-500 group-hover:translate-x-0.5 transition-all duration-300" />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
