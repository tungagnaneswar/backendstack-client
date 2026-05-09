"use client";

import { useProgress } from "@/hooks/useProgress";
import { getLessonByCourseAndSlug } from "@/data/content/lessons";
import { getCourseBySlug } from "@/data/content/course-catalog";
import { motion } from "framer-motion";
import { BookOpen, ArrowRight, Clock, Award } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { EmptyState } from "@/components/ui/empty-state";

export default function MyArticlesPage() {
  const { progress, isLoaded } = useProgress();

  if (!isLoaded) return null;

  const completedLessons = progress.completedLessons.map((key) => {
    const [courseSlug, lessonSlug] = key.split("/");
    const lesson = getLessonByCourseAndSlug(courseSlug, lessonSlug);
    const course = getCourseBySlug(courseSlug);
    return { course, lesson };
  }).filter((item) => item.lesson && item.course);

  return (
    <main className="min-h-screen bg-[#fafafa] pt-24 pb-20">
      <PageHeader
        badge={{ icon: Award, text: `${completedLessons.length} lessons mastered` }}
        title="My Learning Journey"
        subtitle="Review the lessons and concepts you've completed so far. Keep up the great work!"
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {completedLessons.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {completedLessons.map(({ course, lesson }, idx) => (
              <motion.div
                key={`${course!.slug}-${lesson!.slug}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Link
                  href={`/courses/${course!.slug}/${lesson!.slug}`}
                  className="group relative flex flex-col h-full bg-white rounded-3xl p-6 border border-slate-200 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <Badge className="bg-indigo-50 text-indigo-700 group-hover:bg-indigo-100 border-0 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-lg">
                      {course!.title}
                    </Badge>
                    <div className="flex items-center gap-1.5 text-[12px] text-slate-400 font-medium">
                      <Clock className="w-3.5 h-3.5" />
                      {lesson!.readTime}
                    </div>
                  </div>

                  <h3 className="text-[18px] font-bold text-slate-900 tracking-tight mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2">
                    {lesson!.title}
                  </h3>
                  
                  <p className="text-[14px] text-slate-500 leading-relaxed line-clamp-2 flex-1 mb-6">
                    {lesson!.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <span className="text-[13px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg flex items-center gap-1.5">
                      Completed <Award className="w-3.5 h-3.5" />
                    </span>
                    <div className="w-8 h-8 rounded-full flex items-center justify-center bg-slate-50 group-hover:bg-indigo-600 transition-all duration-300">
                      <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={BookOpen}
            title="No lessons completed yet"
            description="Start a course and complete lessons to build your knowledge base."
            action={
              <Link
                href="/courses"
                className="inline-flex items-center justify-center rounded-2xl bg-indigo-600 px-6 py-3 text-[15px] font-bold text-white hover:bg-indigo-700 transition-colors"
              >
                Explore courses
              </Link>
            }
          />
        )}
      </section>
    </main>
  );
}
