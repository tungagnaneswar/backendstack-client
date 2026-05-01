import { notFound } from "next/navigation";
import { getCourseBySlug } from "@/content/courses";
import { getAllArticles, getCourseSlugForArticle } from "@/content/articles";
import Link from "next/link";
import {
  BookOpen,
  Clock,
  ArrowLeft,
  ArrowRight,
  Layers,
  Play,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import * as Icons from "lucide-react";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ course: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { course } = await params;
  const courseData = getCourseBySlug(course);

  if (!courseData) {
    return { title: "Course Not Found" };
  }

  return {
    title: `${courseData.title} | Gnanadhan Learn`,
    description: courseData.description,
  };
}

export default async function CoursePage({ params }: Props) {
  const { course } = await params;
  const courseData = getCourseBySlug(course);

  if (!courseData) {
    notFound();
  }

  // Find articles belonging to this course
  const articles = getAllArticles().filter(
    (article) => getCourseSlugForArticle(article) === courseData.slug
  );

  const IconComponent =
    (Icons[courseData.icon as keyof typeof Icons] as React.ElementType) ||
    Icons.BookOpen;

  // Calculate total estimated read time
  const totalMinutes = articles.reduce((sum, a) => {
    const match = a.readTime.match(/(\d+)/);
    return sum + (match ? parseInt(match[1], 10) : 0);
  }, 0);

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-28 pb-12 lg:pt-36 lg:pb-16 border-b border-neutral-100 bg-gradient-to-b from-neutral-50/80 to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Link
              href="/courses"
              className="inline-flex items-center text-sm font-medium text-neutral-400 hover:text-neutral-700 mb-8 transition-colors group"
              aria-label="Back to all courses"
            >
              <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
              All Courses
            </Link>

            <div className="flex items-start gap-4 mb-5">
              <span
                className={`flex items-center justify-center w-14 h-14 rounded-2xl ${courseData.iconBg} ${courseData.iconColor} shrink-0`}
              >
                <IconComponent className="w-7 h-7" />
              </span>
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 tracking-tight leading-[1.15]">
                  {courseData.title}
                </h1>
              </div>
            </div>

            <p className="text-[17px] text-neutral-500 leading-relaxed mb-6">
              {courseData.description}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Badge className="bg-neutral-100 text-neutral-600 hover:bg-neutral-200 border-0 text-[13px] font-semibold px-3 py-1 rounded-full">
                {courseData.level}
              </Badge>
              <span className="text-sm text-neutral-300">•</span>
              <span className="flex items-center gap-1.5 text-sm font-medium text-neutral-500">
                <Layers className="w-4 h-4 text-neutral-400" />
                {articles.length} Lessons
              </span>
              {totalMinutes > 0 && (
                <>
                  <span className="text-sm text-neutral-300">•</span>
                  <span className="flex items-center gap-1.5 text-sm font-medium text-neutral-500">
                    <Clock className="w-4 h-4 text-neutral-400" />
                    ~{totalMinutes} min total
                  </span>
                </>
              )}
            </div>

            {/* Start Learning CTA */}
            {articles.length > 0 && (
              <Link
                href={`/courses/${courseData.slug}/${articles[0].slug}`}
                className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-neutral-900 text-white text-[14px] font-semibold rounded-xl hover:bg-neutral-800 transition-all duration-300 shadow-lg shadow-neutral-300/30 hover:shadow-neutral-400/30 hover:-translate-y-0.5 group"
              >
                <Play className="w-4 h-4" />
                Start Learning
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Lessons List */}
      <section className="py-14 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-neutral-900">
              Course Curriculum
            </h2>
            <span className="text-[13px] text-neutral-400 font-medium">
              {articles.length} lessons
            </span>
          </div>

          <div className="relative">
            {/* Vertical timeline connector */}
            {articles.length > 1 && (
              <div className="absolute left-[23px] top-[36px] bottom-[36px] w-px bg-neutral-100 hidden sm:block" />
            )}

            <div className="grid gap-3">
              {articles.map((article, index) => (
                <Link
                  key={article.slug}
                  href={`/courses/${courseData.slug}/${article.slug}`}
                  className="group relative flex items-center bg-white rounded-xl border border-neutral-200/60 p-5 hover:shadow-lg hover:shadow-neutral-200/40 hover:border-neutral-300/60 transition-all duration-300 ease-out"
                >
                  {/* Step number */}
                  <span className="relative z-10 flex items-center justify-center w-[34px] h-[34px] rounded-full bg-neutral-100 text-[13px] font-bold text-neutral-500 group-hover:bg-violet-100 group-hover:text-violet-700 transition-colors shrink-0 mr-4">
                    {index + 1}
                  </span>

                  <div className="flex-1 min-w-0 mr-4">
                    <h3 className="text-[16px] font-semibold text-neutral-900 tracking-tight mb-1 group-hover:text-violet-600 transition-colors truncate">
                      {article.title}
                    </h3>
                    <p className="text-[13.5px] text-neutral-500 leading-relaxed line-clamp-1">
                      {article.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-[12px] text-neutral-400 font-medium shrink-0">
                    <span className="flex items-center gap-1.5 whitespace-nowrap">
                      <Clock className="w-3.5 h-3.5" />
                      {article.readTime}
                    </span>
                    <span className="hidden lg:flex items-center gap-1.5 whitespace-nowrap">
                      <BookOpen className="w-3.5 h-3.5" />
                      {article.sections.length} topics
                    </span>
                    <ArrowRight className="w-4 h-4 text-neutral-300 group-hover:text-violet-500 group-hover:translate-x-0.5 transition-all shrink-0" />
                  </div>
                </Link>
              ))}

              {articles.length === 0 && (
                <div className="text-center py-16 bg-neutral-50 rounded-2xl border border-neutral-100 border-dashed">
                  <BookOpen className="w-8 h-8 text-neutral-300 mx-auto mb-3" />
                  <p className="text-neutral-500 font-medium mb-1">
                    Lessons coming soon
                  </p>
                  <p className="text-[13px] text-neutral-400">
                    We&apos;re working on content for this course. Check back
                    later!
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
