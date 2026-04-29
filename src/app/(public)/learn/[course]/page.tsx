import { notFound } from "next/navigation";
import { getCourseBySlug } from "@/content/courses";
import { getAllArticles, getCourseSlugForArticle } from "@/content/articles";
import Link from "next/link";
import { BookOpen, Clock, ArrowLeft } from "lucide-react";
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

  const IconComponent = Icons[courseData.icon as keyof typeof Icons] as React.ElementType || Icons.BookOpen;

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 border-b border-neutral-100 bg-neutral-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Link 
              href="/learn" 
              className="inline-flex items-center text-sm font-medium text-neutral-500 hover:text-neutral-900 mb-8 transition-colors"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Courses
            </Link>
            
            <div className="flex items-center gap-4 mb-6">
              <span className={`flex items-center justify-center w-16 h-16 rounded-2xl ${courseData.iconBg} ${courseData.iconColor}`}>
                <IconComponent className="w-8 h-8" />
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 tracking-tight leading-[1.1]">
                {courseData.title}
              </h1>
            </div>
            
            <p className="text-lg sm:text-xl text-neutral-500 leading-relaxed mb-6">
              {courseData.description}
            </p>
            
            <div className="flex items-center gap-3">
              <Badge className="bg-neutral-100 text-neutral-600 hover:bg-neutral-200 border-0 text-[13px] font-semibold px-3 py-1 rounded-full">
                {courseData.level}
              </Badge>
              <span className="text-sm font-medium text-neutral-400">
                •
              </span>
              <span className="text-sm font-medium text-neutral-500">
                {articles.length} Lessons
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Lessons List */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-neutral-900 mb-10">Course Lessons</h2>
          
          <div className="grid gap-6">
            {articles.map((article, index) => (
              <Link
                key={article.slug}
                href={`/learn/${courseData.slug}/${article.slug}`}
                className="group flex flex-col sm:flex-row sm:items-center bg-white rounded-2xl border border-neutral-200/60 p-6 hover:shadow-lg hover:shadow-neutral-200/40 hover:-translate-y-0.5 transition-all duration-300 ease-out"
              >
                <div className="flex items-center gap-4 mb-4 sm:mb-0 sm:w-1/4 lg:w-1/5 shrink-0">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-neutral-100 text-[14px] font-bold text-neutral-600 group-hover:bg-violet-100 group-hover:text-violet-700 transition-colors shrink-0">
                    {index + 1}
                  </span>
                  <Badge className="bg-neutral-100 text-neutral-600 hover:bg-neutral-200 border-0 text-[11px] font-semibold px-2.5 py-0.5 rounded-full whitespace-nowrap">
                    {article.category}
                  </Badge>
                </div>

                <div className="flex-1 min-w-0 pr-4">
                  <h3 className="text-xl font-bold text-neutral-900 tracking-tight mb-2 group-hover:text-violet-600 transition-colors truncate">
                    {article.title}
                  </h3>
                  <p className="text-[15px] text-neutral-500 leading-relaxed line-clamp-2">
                    {article.description}
                  </p>
                </div>

                <div className="flex items-center gap-4 mt-4 sm:mt-0 sm:ml-4 text-[13px] text-neutral-400 font-medium shrink-0">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    {article.readTime}
                  </span>
                  <span className="flex items-center gap-1.5 hidden lg:flex">
                    <BookOpen className="w-4 h-4" />
                    {article.sections.length} topics
                  </span>
                </div>
              </Link>
            ))}
            
            {articles.length === 0 && (
              <div className="text-center py-12 bg-neutral-50 rounded-2xl border border-neutral-100 border-dashed">
                <p className="text-neutral-500 font-medium">Lessons for this course are coming soon!</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
