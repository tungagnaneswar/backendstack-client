'use client';

import { notFound } from "next/navigation";
import { getCourseBySlug } from "@/data/content/courses/course-catalog";
import { getAllCourses, getCourseSlugForCourse } from "@/data/content/courses";
import Link from "next/link";
import { BookOpen, Clock, ArrowRight, Layers, Play, BrainCircuit, CheckCircle2, ShieldAlert, Award, Code2 } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { PageHeader } from "@/shared/ui/page-header";
import { EmptyState } from "@/shared/ui/empty-state";
import { ProgressBar } from "@/shared/ui/progress/ProgressBar";
import * as Icons from "lucide-react";
import { useAuth } from "@/shared/context/AuthContext";
import { useUserContext } from "@/shared/context/UserContext";

type CourseOverviewPageProps = {
  course: string;
};

export function CourseOverviewPage({ course }: CourseOverviewPageProps) {
  const courseData = getCourseBySlug(course);

  if (!courseData) {
    notFound();
  }

  const lessons = getAllCourses().filter(
    (c) => getCourseSlugForCourse(c) === course
  );

  const IconComponent =
    (Icons[courseData.icon as keyof typeof Icons] as React.ElementType) ||
    Icons.BookOpen;

  const totalMinutes = lessons.reduce((sum, c) => {
    const match = c.readTime.match(/(\d+)/);
    return sum + (match ? parseInt(match[1], 10) : 0);
  }, 0);

  const { isAuthenticated } = useAuth();
  const { learningData } = useUserContext();

  const enrolledCourse = learningData?.enrolledCourses.find(c => c.slug === course);
  const isEnrolled = isAuthenticated && !!enrolledCourse;
  const progressPercentage = enrolledCourse?.progress || 0;

  return (
    <main className="min-h-screen bg-slate-50/50 pb-20">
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
                  {lessons.length} Lessons
                </span>
                <button 
                    onClick={() => window.dispatchEvent(new CustomEvent('open-jnani-ai'))}
                    className="flex items-center gap-1.5 px-2.5 py-1 bg-violet-50 text-violet-600 rounded-md text-[11px] font-bold hover:bg-violet-100 transition-colors border border-violet-100 ml-2"
                >
                    <BrainCircuit className="w-3.5 h-3.5" /> Explain with Jnani
                </button>
              </div>
              <span className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
                {courseData.title}
              </span>
            </div>
          </div>
        }
        subtitle={courseData.description}
        maxWidth="max-w-5xl"
        actions={
          <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4 sm:gap-6 mt-4">
            {lessons.length > 0 && (
              <Link
                href={`/courses/${course}/${lessons[0].slug}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 sm:py-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-[14px] sm:text-[15px] font-bold rounded-2xl hover:from-indigo-700 hover:to-violet-700 transition-all duration-300 shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/35 hover:-translate-y-1 group"
              >
                <Play className="w-4 h-4 fill-current" />
                {isEnrolled ? "Resume Learning" : "Start Learning Free"}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            )}

            {totalMinutes > 0 && (
              <div className="w-full sm:w-auto flex items-center justify-center sm:justify-start gap-2 text-slate-500 text-[13px] sm:text-[14px] font-medium bg-white shadow-sm px-4 py-2 sm:py-2.5 rounded-xl border border-slate-200">
                <Clock className="w-4 h-4 text-indigo-500" />
                <span>~{totalMinutes} mins of content</span>
              </div>
            )}
          </div>
        }
      />

      {/* Main Content Grid */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column: Curriculum & Details */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Progress Section (If Enrolled) */}
            {isEnrolled && (
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/60 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-slate-900 text-lg">Your Progress</h3>
                  <span className="text-sm font-bold text-indigo-600">{progressPercentage}% Completed</span>
                </div>
                <ProgressBar progress={progressPercentage} heightClass="h-3" />
                <p className="text-sm text-slate-500 mt-4 font-medium">Keep going! You're almost halfway there.</p>
              </div>
            )}

            {/* Prerequisites & Outcomes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/60 shadow-sm">
                    <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                        <ShieldAlert className="w-5 h-5 text-amber-500" /> Prerequisites
                    </h3>
                    <ul className="space-y-3">
                        <li className="flex items-start gap-2 text-sm text-slate-600">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-1.5 shrink-0" />
                            Basic understanding of programming concepts.
                        </li>
                        <li className="flex items-start gap-2 text-sm text-slate-600">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-1.5 shrink-0" />
                            A code editor installed (VS Code recommended).
                        </li>
                    </ul>
                </div>
                <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/60 shadow-sm">
                    <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                        <Award className="w-5 h-5 text-emerald-500" /> What you'll learn
                    </h3>
                    <ul className="space-y-3">
                        <li className="flex items-start gap-2 text-sm text-slate-600">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            Master the core concepts of this technology.
                        </li>
                        <li className="flex items-start gap-2 text-sm text-slate-600">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            Build real-world projects for your portfolio.
                        </li>
                    </ul>
                </div>
            </div>

            {/* Curriculum */}
            <div>
              <div className="flex items-end justify-between mb-8 border-b border-slate-200/60 pb-6">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                    Course Curriculum
                  </h2>
                </div>
                <div className="hidden sm:block text-[13px] font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-100">
                  {lessons.length} LESSONS
                </div>
              </div>

              <div className="relative">
                {lessons.length > 1 && (
                  <div className="absolute left-[31px] top-[40px] bottom-[40px] w-0.5 bg-gradient-to-b from-indigo-100 via-indigo-50 to-transparent hidden sm:block" />
                )}

                <div className="grid gap-4">
                  {lessons.map((lesson, index) => {
                    const isCompleted = isEnrolled && progressPercentage > (index / lessons.length) * 100;
                    const isCurrent = isEnrolled && progressPercentage <= (index / lessons.length) * 100 && progressPercentage > ((index - 1) / lessons.length) * 100;

                    return (
                    <Link
                      key={lesson.slug}
                      href={`/courses/${course}/${lesson.slug}`}
                      className="group relative flex items-center bg-white rounded-[var(--card-radius-lg)] border border-slate-200/60 p-4 sm:p-6 hover:shadow-xl hover:shadow-indigo-500/5 hover:border-indigo-200 transition-all duration-400 ease-out"
                    >
                      <div className={`relative z-10 flex items-center justify-center w-10 h-10 sm:w-[50px] sm:h-[50px] rounded-xl text-[14px] sm:text-[15px] font-black shrink-0 mr-3 sm:mr-6 shadow-sm transition-all duration-300 ${isCompleted ? 'bg-emerald-100 text-emerald-600' : isCurrent ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-400 group-hover:bg-indigo-100 group-hover:text-indigo-600'}`}>
                        {isCompleted ? <CheckCircle2 className="w-6 h-6" /> : String(index + 1).padStart(2, "0")}
                      </div>

                      <div className="flex-1 min-w-0 mr-2 sm:mr-4">
                        <div className="flex items-center gap-2 mb-1 flex-wrap sm:flex-nowrap">
                          <h3 className={`text-[15px] sm:text-[17px] font-bold tracking-tight transition-colors truncate ${isCurrent ? 'text-indigo-700' : 'text-slate-900 group-hover:text-indigo-600'}`}>
                            {lesson.title}
                          </h3>
                          {index === 0 && (
                            <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100 shrink-0">Free Preview</span>
                          )}
                        </div>
                        <p className="text-[13px] sm:text-[14px] text-slate-500 leading-relaxed line-clamp-1 group-hover:text-slate-600 transition-colors">
                          {lesson.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 sm:gap-4 text-[11px] sm:text-[12px] font-bold shrink-0">
                        <div className="flex flex-col items-end">
                          <span className="flex items-center gap-1 sm:gap-1.5 text-slate-400 group-hover:text-indigo-500 transition-colors">
                            <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                            <span className="hidden sm:inline">{lesson.readTime}</span>
                            <span className="sm:hidden">{lesson.readTime.replace(" min read", "m")}</span>
                          </span>
                        </div>
                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-slate-50 group-hover:bg-indigo-50 border border-transparent group-hover:border-indigo-100 transition-colors shrink-0">
                          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
                        </div>
                      </div>
                    </Link>
                  )})}

                  {lessons.length === 0 && (
                    <EmptyState
                      icon={BookOpen}
                      title="Lessons coming soon"
                      description="We're currently crafting the perfect curriculum for this course."
                    />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Sidebar */}
          <div className="space-y-6">
              {/* Certificate Teaser */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm relative overflow-hidden group">
                  <div className="absolute -right-4 -top-4 w-24 h-24 bg-emerald-50 rounded-full blur-2xl group-hover:bg-emerald-100 transition-colors" />
                  <Award className="w-10 h-10 text-emerald-500 mb-4 relative z-10" />
                  <h3 className="font-bold text-slate-900 mb-2 relative z-10">Earn a Certificate</h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-6 relative z-10">Get a professional certificate upon completion to showcase your skills on LinkedIn or your resume.</p>
                  <div className="w-full aspect-[4/3] bg-slate-100 rounded-xl border border-slate-200 flex items-center justify-center relative z-10 shadow-inner">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center px-4">Certificate<br/>Preview</span>
                  </div>
              </div>

              {/* Related Courses Placeholder */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-4">Related Courses</h3>
                  <div className="space-y-4">
                      <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center shrink-0">
                              <Code2 className="w-5 h-5 text-indigo-500" />
                          </div>
                          <div>
                              <h4 className="text-sm font-bold text-slate-900 line-clamp-1">Advanced React Patterns</h4>
                              <p className="text-xs text-slate-500">Intermediate • 4 Hours</p>
                          </div>
                      </div>
                      <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-pink-50 flex items-center justify-center shrink-0">
                              <Layers className="w-5 h-5 text-pink-500" />
                          </div>
                          <div>
                              <h4 className="text-sm font-bold text-slate-900 line-clamp-1">Data Structures in JS</h4>
                              <p className="text-xs text-slate-500">Beginner • 6 Hours</p>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </div>
    </main>
  );
}
