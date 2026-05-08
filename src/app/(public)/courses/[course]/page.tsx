import { notFound } from "next/navigation";
import { getCourseBySlug } from "@/content/courses";
import { getAllArticles, getCourseSlugForArticle } from "@/content/articles";
import Link from "next/link";
import {
  BookOpen,
  Clock,
  ArrowRight,
  Layers,
  Play,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { EmptyState } from "@/components/ui/empty-state";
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
    openGraph: {
      title: courseData.title,
      description: courseData.description,
      type: "website",
      url: `https://gnanadhan.com/courses/${course}`,
    },
    twitter: {
      card: "summary_large_image",
      title: courseData.title,
      description: courseData.description,
    },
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
      <PageHeader
        backLink={{ href: "/courses", label: "Explore All Courses" }}
        title={
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <div
              className={`flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-2xl ${courseData.iconBg} ${courseData.iconColor} shadow-xl shadow-indigo-500/10 shrink-0`}
            >
              <IconComponent className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                <Badge className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200 border-0 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-2 sm:px-3 py-0.5 sm:py-1 rounded-lg">
                  {courseData.level}
                </Badge>
                <span className="flex items-center gap-1.5 text-[12px] sm:text-[13px] font-semibold text-slate-400">
                  <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  {articles.length} Lessons
                </span>
              </div>
              <span className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
                {courseData.title}
              </span>
            </div>
          </div>
        }
        subtitle={courseData.description}
        maxWidth="max-w-4xl"
        actions={
          <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4 sm:gap-6">
            {articles.length > 0 && (
              <Link
                href={`/courses/${courseData.slug}/${articles[0].slug}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 sm:py-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-[14px] sm:text-[15px] font-bold rounded-2xl hover:from-indigo-700 hover:to-violet-700 transition-all duration-300 shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/35 hover:-translate-y-1 group"
              >
                <Play className="w-4 h-4 fill-current" />
                Start Learning Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            )}
            
            {totalMinutes > 0 && (
              <div className="w-full sm:w-auto flex items-center justify-center sm:justify-start gap-2 text-slate-500 text-[13px] sm:text-[14px] font-medium bg-slate-50 px-4 py-2 sm:py-2.5 rounded-xl border border-slate-100">
                <Clock className="w-4 h-4 text-indigo-500" />
                <span>~{totalMinutes} mins of content</span>
              </div>
            )}
          </div>
        }
      />

      {/* Lessons List */}
      <section className="section-padding bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12 border-b border-slate-100 pb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Course Curriculum
              </h2>
              <p className="text-slate-500 mt-2 font-medium">
                Structured path from fundamentals to advanced concepts.
              </p>
            </div>
            <div className="hidden sm:block text-[13px] font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg">
              {articles.length} LESSONS
            </div>
          </div>

          <div className="relative">
            {/* Vertical timeline connector */}
            {articles.length > 1 && (
              <div className="absolute left-[31px] top-[40px] bottom-[40px] w-0.5 bg-gradient-to-b from-indigo-100 via-indigo-50 to-transparent hidden sm:block" />
            )}

            <div className="grid gap-4">
              {articles.map((article, index) => (
                <Link
                  key={article.slug}
                  href={`/courses/${courseData.slug}/${article.slug}`}
                  className="group relative flex items-center bg-white rounded-[var(--card-radius-lg)] border border-slate-200/60 p-4 sm:p-6 hover:shadow-2xl hover:shadow-indigo-500/5 hover:border-indigo-200 transition-all duration-400 ease-out"
                >
                  {/* Step number */}
                  <div className="relative z-10 flex items-center justify-center w-10 h-10 sm:w-[50px] sm:h-[50px] rounded-xl bg-slate-50 text-[14px] sm:text-[15px] font-black text-slate-400 group-hover:bg-indigo-600 group-hover:text-white group-hover:scale-110 transition-all duration-300 shrink-0 mr-3 sm:mr-6 shadow-sm group-hover:shadow-lg group-hover:shadow-indigo-500/30">
                    {String(index + 1).padStart(2, '0')}
                  </div>

                  <div className="flex-1 min-w-0 mr-2 sm:mr-4">
                    <div className="flex items-center gap-2 mb-1 flex-wrap sm:flex-nowrap">
                       <h3 className="text-[15px] sm:text-[17px] font-bold text-slate-900 tracking-tight group-hover:text-indigo-600 transition-colors truncate">
                        {article.title}
                      </h3>
                      {index === 0 && (
                        <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded shrink-0">Free Preview</span>
                      )}
                    </div>
                    <p className="text-[13px] sm:text-[14px] text-slate-500 leading-relaxed line-clamp-1 group-hover:text-slate-600 transition-colors">
                      {article.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-4 text-[11px] sm:text-[12px] font-bold shrink-0">
                    <div className="flex flex-col items-end">
                      <span className="flex items-center gap-1 sm:gap-1.5 text-slate-400 group-hover:text-indigo-500 transition-colors">
                        <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        <span className="hidden sm:inline">{article.readTime}</span>
                        <span className="sm:hidden">{article.readTime.replace(' min read', 'm')}</span>
                      </span>
                      <span className="hidden lg:flex items-center gap-1.5 text-slate-300 mt-1">
                        {article.sections.length} TOPICS
                      </span>
                    </div>
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-slate-50 group-hover:bg-indigo-50 transition-colors shrink-0">
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </Link>
              ))}

              {articles.length === 0 && (
                <EmptyState
                  icon={BookOpen}
                  title="Lessons coming soon"
                  description="We're currently crafting the perfect curriculum for this course."
                />
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
