import { getCourses } from "@/content/courses";
import Link from "next/link";
import * as Icons from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function LearnPage() {
  const courses = getCourses();

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 border-b border-neutral-100 bg-neutral-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 tracking-tight leading-[1.1] mb-6">
              Learning Paths
            </h1>
            <p className="text-lg sm:text-xl text-neutral-500 leading-relaxed">
              Master new skills from absolute basics to advanced enterprise patterns.
              Crystal clear explanations, real-world analogies, and interview-focused insights.
            </p>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => {
              // Dynamically get the lucide icon
              const IconComponent = Icons[course.icon as keyof typeof Icons] as React.ElementType || Icons.BookOpen;

              return (
                <Link
                  key={course.slug}
                  href={`/learn/${course.slug}`}
                  className="group flex flex-col bg-white rounded-3xl border border-neutral-200/60 overflow-hidden hover:shadow-xl hover:shadow-neutral-200/40 hover:-translate-y-1 transition-all duration-300 ease-out"
                >
                  <div className="p-8 flex-1 flex flex-col">
                    <div className="flex items-center gap-3 mb-6">
                      <span className={`flex items-center justify-center w-12 h-12 rounded-2xl ${course.iconBg} ${course.iconColor}`}>
                        <IconComponent className="w-6 h-6" />
                      </span>
                      <Badge className="bg-neutral-100 text-neutral-600 hover:bg-neutral-200 border-0 text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                        {course.level}
                      </Badge>
                    </div>

                    <h3 className="text-xl font-bold text-neutral-900 tracking-tight mb-3 group-hover:text-violet-600 transition-colors">
                      {course.title}
                    </h3>

                    <p className="text-[15px] text-neutral-500 leading-relaxed mb-8 flex-1">
                      {course.description}
                    </p>

                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-neutral-100">
                      <div className="flex flex-wrap gap-2 text-[12px] text-neutral-500 font-medium">
                        {course.topics.slice(0, 3).map(topic => (
                          <span key={topic} className="px-2 py-1 bg-neutral-50 rounded-md border border-neutral-100">
                            {topic}
                          </span>
                        ))}
                        {course.topics.length > 3 && (
                          <span className="px-2 py-1 bg-neutral-50 rounded-md border border-neutral-100">
                            +{course.topics.length - 3}
                          </span>
                        )}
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
