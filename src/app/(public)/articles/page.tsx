import { getCourses } from "@/data/content/courses/course-catalog";
import { getAllLessons, getCourseSlugForLesson } from "@/data/content/courses/lessons";
import Link from "next/link";
import * as Icons from "lucide-react";
import { ArrowRight, GraduationCap, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { GradientText } from "@/components/ui/gradient-text";
import { EmptyState } from "@/components/ui/empty-state";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Learning Paths | Gnanadhan",
  description:
    "Master new skills from absolute basics to advanced enterprise patterns. Crystal clear explanations, real-world analogies, and interview-focused insights.",
};

export default function LearnPage() {
  const courses = getCourses();
  const allLessons = getAllLessons();

  // Pre-compute lesson counts per course track
  const lessonCounts: Record<string, number> = {};
  courses.forEach((course) => {
    lessonCounts[course.slug] = allLessons.filter(
      (l) => getCourseSlugForLesson(l) === course.slug
    ).length;
  });

  return (
    <main className="min-h-screen bg-white">
      <PageHeader
        badge={{ icon: GraduationCap, text: `${courses.length} Professional Paths` }}
        title={<>Learning <GradientText>Paths</GradientText></>}
        subtitle="Master new skills from absolute basics to advanced enterprise patterns with crystal clear explanations."
      />

      {/* Courses Grid */}
      <section className="section-padding !pt-8 lg:!pt-12 bg-white relative z-10">
        <div className="container-page">
          {courses.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => {
                const IconComponent =
                  (Icons[course.icon as keyof typeof Icons] as React.ElementType) ||
                  Icons.BookOpen;
                const count = lessonCounts[course.slug] || 0;

                return (
                  <Link
                    key={course.slug}
                    href={`/courses/${course.slug}`}
                    className="group relative flex flex-col card-interactive overflow-hidden p-1"
                  >
                    <div className="bg-white rounded-[calc(var(--card-radius-lg)-4px)] flex flex-col h-full overflow-hidden">
                      {/* Visual Accent */}
                      <div className={`h-2 w-full bg-gradient-to-r ${course.color.replace(/\/10/g, "/60")}`} />

                      <div className="p-8 flex-1 flex flex-col">
                        <div className="flex items-center justify-between mb-8">
                          <div
                            className={`flex items-center justify-center w-14 h-14 rounded-2xl ${course.iconBg} ${course.iconColor} shadow-lg shadow-indigo-500/5 group-hover:scale-110 transition-transform duration-300`}
                          >
                            <IconComponent className="w-7 h-7" />
                          </div>
                          <Badge className="bg-slate-50 text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600 border-0 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-lg transition-colors">
                            {course.level.split(" ")[0]}
                          </Badge>
                        </div>

                        <h3 className="text-2xl font-bold text-slate-900 tracking-tight mb-3 group-hover:text-indigo-600 transition-colors">
                          {course.title}
                        </h3>

                        <p className="text-[15px] text-slate-500 leading-relaxed mb-8 flex-1 group-hover:text-slate-600 transition-colors">
                          {course.description}
                        </p>

                        <div className="space-y-6">
                          <div className="flex flex-wrap gap-2">
                            {course.topics.slice(0, 3).map((topic) => (
                              <span
                                key={topic}
                                className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50 rounded-lg group-hover:bg-indigo-50/50 group-hover:text-indigo-500 transition-colors"
                              >
                                {topic}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                            <div className="flex items-center gap-4">
                              {count > 0 && (
                                <div className="flex items-center gap-1.5 text-[13px] text-slate-400 font-bold">
                                  <BookOpen className="w-4 h-4" />
                                  {count} lessons
                                </div>
                              )}
                            </div>
                            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-50 group-hover:bg-indigo-600 transition-all duration-300">
                              <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-white group-hover:translate-x-1 transition-all" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <EmptyState
              icon={BookOpen}
              title="Lessons coming soon"
              description="We're building an amazing curriculum. Check back soon!"
            />
          )}
        </div>
      </section>
    </main>
  );
}
