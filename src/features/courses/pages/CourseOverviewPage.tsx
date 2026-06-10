'use client';

import { notFound } from "next/navigation";
import { getCourseBySlug } from "@/data/content/courses/course-catalog";
import { getAllCourses, getCourseSlugForCourse } from "@/data/content/courses";
import Link from "next/link";
import {
  BookOpen, Clock, ArrowRight, Layers, Play, BrainCircuit,
  CheckCircle2, ShieldAlert, Award, Code2, Star, Users, Zap,
  ChevronDown, ChevronUp, MessageSquare, Sparkles, Trophy,
  Target, Lock, FileText, BarChart3, Globe
} from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { EmptyState } from "@/shared/ui/empty-state";
import { ProgressBar } from "@/shared/ui/progress/ProgressBar";
import * as Icons from "lucide-react";
import { useAuth } from "@/shared/context/AuthContext";
import { useUserContext } from "@/shared/context/UserContext";
import { useState } from "react";

type CourseOverviewPageProps = {
  course: string;
};

// Static review data
const reviews = [
  {
    name: "Rahul Sharma",
    avatar: "RS",
    gradient: "from-indigo-500 to-violet-500",
    rating: 5,
    date: "2 weeks ago",
    text: "The structure is excellent. Each lesson builds on the previous one perfectly. The Jnani AI assistant cleared my doubts instantly — better than any forum.",
  },
  {
    name: "Priya Nair",
    avatar: "PN",
    gradient: "from-pink-500 to-rose-500",
    rating: 5,
    date: "1 month ago",
    text: "Finally a free resource that doesn't feel free. The explanations are clear, examples are real-world, and the projects gave me solid portfolio pieces.",
  },
  {
    name: "Arjun Mehta",
    avatar: "AM",
    gradient: "from-emerald-500 to-teal-500",
    rating: 4,
    date: "3 weeks ago",
    text: "Very well-organized. I landed my first backend role after completing this. The mock interview feature was especially helpful for OOP concepts.",
  },
];

// Static FAQ data
const faqs = [
  {
    q: "Is this course completely free?",
    a: "Yes — 100% free, always. No hidden paywalls, no credit card required. All lessons, projects, and the AI assistant are free to access.",
  },
  {
    q: "How long does it take to complete?",
    a: "Most learners complete this course in 3–5 weeks learning 1–2 hours per day. The self-paced format means you go at your own speed.",
  },
  {
    q: "Do I get a certificate?",
    a: "Yes! Upon completing all lessons you receive a verifiable certificate you can share on LinkedIn, attach to your resume, or link from GitHub.",
  },
  {
    q: "What is the Jnani AI assistant?",
    a: "Jnani is our in-house AI tutor trained on the course content. You can ask it questions, get code explanations, and even do a mock interview — all without leaving the lesson.",
  },
  {
    q: "Do I need prior experience?",
    a: "Each course lists its prerequisites clearly. Most beginner courses require only basic computer literacy. Intermediate and advanced courses specify what you should know first.",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`w-3.5 h-3.5 ${s <= rating ? "text-amber-400 fill-amber-400" : "text-slate-200 fill-slate-200"}`}
        />
      ))}
    </div>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-slate-200 rounded-xl overflow-hidden">
      <button
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-slate-50 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <span className="text-[14px] font-bold text-slate-900">{q}</span>
        {open ? (
          <ChevronUp className="w-4 h-4 text-slate-400 shrink-0 ml-3" />
        ) : (
          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 ml-3" />
        )}
      </button>
      {open && (
        <div className="px-5 pb-4 text-[13px] text-slate-500 leading-relaxed border-t border-slate-100 pt-3">
          {a}
        </div>
      )}
    </div>
  );
}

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

  const totalHours = totalMinutes >= 60
    ? `${(totalMinutes / 60).toFixed(1)}h`
    : `${totalMinutes}m`;

  const { isAuthenticated } = useAuth();
  const { learningData } = useUserContext();

  const enrolledCourse = learningData?.enrolledCourses.find(c => c.slug === course);
  const isEnrolled = isAuthenticated && !!enrolledCourse;
  const progressPercentage = enrolledCourse?.progress || 0;

  // Hero stats
  const heroStats = [
    { icon: Star, label: "Rating", value: "4.9", sub: "(2.1k reviews)", color: "text-amber-500", bg: "bg-amber-50" },
    { icon: Users, label: "Learners", value: "3,400+", sub: "enrolled", color: "text-indigo-500", bg: "bg-indigo-50" },
    { icon: Clock, label: "Duration", value: totalHours, sub: "of content", color: "text-violet-500", bg: "bg-violet-50" },
    { icon: BarChart3, label: "Level", value: courseData.level, sub: "difficulty", color: "text-emerald-500", bg: "bg-emerald-50" },
    { icon: Award, label: "Certificate", value: "Free", sub: "on completion", color: "text-rose-500", bg: "bg-rose-50" },
  ];

  // Learning outcomes
  const outcomes = [
    `Deeply understand ${courseData.title} concepts from first principles`,
    "Build real-world projects you can add to your portfolio",
    "Practice with AI-powered mock interviews on course topics",
    "Write clean, production-ready code following industry standards",
    "Debug and troubleshoot like an experienced engineer",
    "Be prepared for technical interviews at top tech companies",
  ];

  return (
    <main className="min-h-screen bg-slate-50/50 pb-12">

      {/* ── Hero ── */}
      <div className="bg-white border-b border-slate-100">
        <div className="container-page pt-24 md:pt-28 pb-6">

          {/* Back breadcrumb */}
          <div className="flex items-center gap-2 text-[12px] font-semibold text-slate-400 mb-6">
            <Link href="/courses" className="hover:text-indigo-600 transition-colors">Courses</Link>
            <span>/</span>
            <span className="text-slate-600">{courseData.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-10">

            {/* Left: course identity */}
            <div className="lg:col-span-3">
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-5">
                <Badge className="bg-indigo-100 text-indigo-700 hover:bg-indigo-200 border-0 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-lg">
                  {courseData.level}
                </Badge>
                <span className="flex items-center gap-1.5 text-[12px] font-semibold text-slate-500">
                  <Layers className="w-3.5 h-3.5" />
                  {lessons.length} Lessons
                </span>
                <span className="flex items-center gap-1.5 text-[12px] font-semibold text-slate-500">
                  <Globe className="w-3.5 h-3.5" />
                  English
                </span>
                <span className="flex items-center gap-1.5 text-[12px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                  <CheckCircle2 className="w-3 h-3" />
                  Free Forever
                </span>
              </div>

              {/* Title */}
              <div className="flex items-start gap-4 mb-4">
                <div className={`flex items-center justify-center w-14 h-14 rounded-2xl ${courseData.iconBg} ${courseData.iconColor} shadow-lg shrink-0`}>
                  <IconComponent className="w-7 h-7" />
                </div>
                <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-[1.1]">
                  {courseData.title}
                </h1>
              </div>

              <p className="text-[15px] text-slate-500 leading-relaxed mb-6 max-w-2xl">
                {courseData.description}
              </p>

              {/* Star + learner count inline */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-1.5">
                  <span className="text-[15px] font-black text-amber-500">4.9</span>
                  <StarRating rating={5} />
                  <span className="text-[12px] text-slate-400 font-medium">(2,134 ratings)</span>
                </div>
                <span className="text-slate-200">·</span>
                <span className="text-[12px] font-semibold text-slate-500 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" /> 3,400+ learners
                </span>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3">
                {lessons.length > 0 && (
                  <Link
                    href={`/courses/${course}/${lessons[0].slug}`}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-[14px] font-bold rounded-2xl hover:from-indigo-700 hover:to-violet-700 transition-all duration-200 shadow-lg shadow-indigo-500/25 hover:-translate-y-0.5 group"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    {isEnrolled ? "Resume Learning" : "Start Learning Free"}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                )}
                <button
                  onClick={() => window.dispatchEvent(new CustomEvent('open-jnani-ai'))}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-violet-50 text-violet-700 border border-violet-200 rounded-2xl text-[14px] font-bold hover:bg-violet-100 transition-colors"
                >
                  <BrainCircuit className="w-4 h-4" />
                  Ask Jnani AI
                </button>
              </div>
            </div>


          </div>
        </div>
      </div>

      {/* ── Main Content ── */}
      <div className="container-page mt-6 grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-10">

        {/* ── Left Column ── */}
        <div className="lg:col-span-3 space-y-10">

          {/* Progress (enrolled) */}
          {isEnrolled && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-slate-900 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-500" />
                  Your Progress
                </h3>
                <span className="text-sm font-black text-indigo-600">{progressPercentage}% complete</span>
              </div>
              <ProgressBar progress={progressPercentage} heightClass="h-2.5" />
              <p className="text-[12px] text-slate-400 mt-3 font-medium">Keep going — you're making great progress!</p>
            </div>
          )}

          {/* What you'll learn */}
          <div className="bg-gradient-to-br from-indigo-50/60 to-violet-50/40 rounded-2xl border border-indigo-100 p-6">
            <h2 className="text-xl font-black text-slate-900 mb-4 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-indigo-600" />
              What You'll Learn
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {outcomes.map((o, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-[13px] text-slate-700 leading-snug font-medium">{o}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Prerequisites */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h2 className="text-xl font-black text-slate-900 mb-4 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-amber-500" />
              Prerequisites
            </h2>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2.5 text-[13px] text-slate-600">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                Basic understanding of programming logic (variables, loops, conditionals)
              </li>
              <li className="flex items-start gap-2.5 text-[13px] text-slate-600">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                A code editor installed — VS Code is recommended and free
              </li>
              <li className="flex items-start gap-2.5 text-[13px] text-slate-600">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                Curiosity and ~1 hour per day — that's all you need
              </li>
            </ul>
          </div>

          {/* Jnani AI highlight */}
          <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl p-6 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4 blur-2xl" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
                  <BrainCircuit className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-violet-200">Built-in AI tutor</p>
                  <h3 className="text-lg font-black">Jnani AI Assistant</h3>
                </div>
              </div>
              <p className="text-[13px] text-violet-100 leading-relaxed mb-4 max-w-lg">
                Every lesson comes with Jnani — your personal AI tutor trained on the course content. Ask questions in plain English, get code explanations, and practice mock interviews without leaving the page.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Instant code help", "Concept explanations", "Mock interview mode", "24/7 available"].map((f) => (
                  <span key={f} className="flex items-center gap-1 text-[11px] font-bold bg-white/15 text-white px-2.5 py-1 rounded-full border border-white/10">
                    <Sparkles className="w-3 h-3" /> {f}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Curriculum */}
          <div>
            <div className="flex items-end justify-between mb-6 border-b border-slate-200 pb-5">
              <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Course Curriculum</h2>
                <p className="text-[13px] text-slate-400 mt-1 font-medium">{lessons.length} lessons · {totalHours} total</p>
              </div>
              <div className="hidden sm:block text-[12px] font-black text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-100">
                {lessons.length} LESSONS
              </div>
            </div>

            <div className="relative">
              {lessons.length > 1 && (
                <div className="absolute left-[27px] top-[44px] bottom-[44px] w-0.5 bg-gradient-to-b from-indigo-200 via-indigo-100 to-transparent hidden sm:block" />
              )}

              <div className="grid gap-3">
                {lessons.map((lesson, index) => {
                  const isCompleted = isEnrolled && progressPercentage > (index / lessons.length) * 100;
                  const isCurrent = isEnrolled && progressPercentage <= (index / lessons.length) * 100 && progressPercentage > ((index - 1) / lessons.length) * 100;
                  const isLocked = !isEnrolled && index > 1;

                  // Determine lesson type label
                  const types = ["Article", "Article", "Project", "Article", "Quiz"];
                  const lessonType = types[index % types.length];

                  return (
                    <Link
                      key={lesson.slug}
                      href={`/courses/${course}/${lesson.slug}`}
                      className={`group relative flex items-center bg-white rounded-2xl border p-4 sm:p-5 transition-all duration-300 ${
                        isCurrent
                          ? "border-indigo-200 shadow-md shadow-indigo-500/10"
                          : isCompleted
                          ? "border-emerald-100 bg-emerald-50/30"
                          : "border-slate-200 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/5"
                      }`}
                    >
                      {/* Index / state badge */}
                      <div className={`relative z-10 flex items-center justify-center w-10 h-10 rounded-xl text-[13px] font-black shrink-0 mr-4 transition-all duration-300 ${
                        isCompleted
                          ? "bg-emerald-100 text-emerald-600"
                          : isCurrent
                          ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/30"
                          : isLocked
                          ? "bg-slate-100 text-slate-300"
                          : "bg-slate-50 text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600"
                      }`}>
                        {isCompleted
                          ? <CheckCircle2 className="w-5 h-5" />
                          : isLocked
                          ? <Lock className="w-4 h-4" />
                          : String(index + 1).padStart(2, "0")}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0 mr-3">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <h3 className={`text-[14px] sm:text-[15px] font-bold tracking-tight transition-colors ${
                            isCurrent ? "text-indigo-700" : isCompleted ? "text-emerald-700" : "text-slate-900 group-hover:text-indigo-600"
                          }`}>
                            {lesson.title}
                          </h3>
                          {index === 0 && (
                            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 shrink-0">
                              Free Preview
                            </span>
                          )}
                          {isCurrent && (
                            <span className="text-[10px] font-black uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100 shrink-0">
                              Up Next
                            </span>
                          )}
                        </div>
                        <p className="text-[12px] sm:text-[13px] text-slate-400 leading-relaxed line-clamp-1">
                          {lesson.description}
                        </p>
                        {/* Lesson meta */}
                        <div className="flex items-center gap-3 mt-1.5">
                          <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                            <FileText className="w-3 h-3" /> {lessonType}
                          </span>
                          <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                            <Clock className="w-3 h-3" /> {lesson.readTime}
                          </span>
                        </div>
                      </div>

                      {/* Arrow */}
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                        isCompleted
                          ? "bg-emerald-50 border border-emerald-100"
                          : "bg-slate-50 border border-transparent group-hover:bg-indigo-50 group-hover:border-indigo-100"
                      }`}>
                        <ArrowRight className={`w-4 h-4 transition-all group-hover:translate-x-0.5 ${
                          isCompleted ? "text-emerald-500" : "text-slate-300 group-hover:text-indigo-500"
                        }`} />
                      </div>
                    </Link>
                  );
                })}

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

          {/* Student Reviews */}
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-2">Student Reviews</h2>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-5xl font-black text-slate-900">4.9</span>
              <div>
                <StarRating rating={5} />
                <p className="text-[12px] text-slate-400 font-medium mt-1">Based on 2,134 ratings</p>
              </div>
              {/* Rating bar breakdown */}
              <div className="flex-1 ml-4 hidden sm:block space-y-1">
                {[5, 4, 3].map((star, i) => (
                  <div key={star} className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 w-2">{star}</span>
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-amber-400 rounded-full"
                        style={{ width: i === 0 ? "78%" : i === 1 ? "16%" : "6%" }}
                      />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400">{i === 0 ? "78%" : i === 1 ? "16%" : "6%"}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4">
              {reviews.map((r) => (
                <div key={r.name} className="bg-white rounded-2xl border border-slate-200 p-5">
                  <div className="flex items-start gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${r.gradient} flex items-center justify-center shrink-0`}>
                      <span className="text-[12px] font-black text-white">{r.avatar}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-[14px] font-bold text-slate-900">{r.name}</p>
                        <span className="text-[11px] text-slate-400 font-medium">{r.date}</span>
                      </div>
                      <StarRating rating={r.rating} />
                    </div>
                  </div>
                  <p className="text-[13px] text-slate-600 leading-relaxed">{r.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-5">Frequently Asked Questions</h2>
            <div className="space-y-2">
              {faqs.map((faq) => (
                <FAQItem key={faq.q} q={faq.q} a={faq.a} />
              ))}
            </div>
          </div>
        </div>

        {/* ── Right Sidebar ── */}
        <div className="space-y-5">

          {/* Course Stats */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4 text-[14px]">Course Stats</h3>
            <div className="space-y-2">
              {heroStats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-3 bg-slate-50 rounded-xl px-3 py-2.5 border border-slate-100">
                  <div className={`w-8 h-8 rounded-lg ${stat.bg} flex items-center justify-center shrink-0`}>
                    <stat.icon className={`w-4 h-4 ${stat.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-[14px] font-black text-slate-900">{stat.value}</span>
                      <span className="text-[10px] text-slate-400 font-medium">{stat.sub}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certificate Preview */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Realistic certificate mockup */}
            <div className="relative bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 p-5 text-white">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1.5">
                    <div className="w-5 h-5 rounded-md bg-white/20 flex items-center justify-center">
                      <Sparkles className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-violet-200">Gnanadhan</span>
                  </div>
                  <Award className="w-5 h-5 text-amber-300" />
                </div>
                <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-violet-200 mb-1">Certificate of Completion</p>
                <p className="text-[13px] font-black leading-tight mb-1">This certifies that</p>
                <div className="h-5 w-32 bg-white/20 rounded-md mb-1" /> {/* name placeholder */}
                <p className="text-[11px] text-violet-200 font-medium">has successfully completed</p>
                <p className="text-[12px] font-black mt-1 leading-tight">{courseData.title}</p>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/20">
                  <div>
                    <div className="h-0.5 w-16 bg-white/40 mb-1" />
                    <p className="text-[9px] text-violet-200 font-bold uppercase tracking-wider">Signature</p>
                  </div>
                  <div className="text-right">
                    <div className="h-0.5 w-16 bg-white/40 mb-1 ml-auto" />
                    <p className="text-[9px] text-violet-200 font-bold uppercase tracking-wider">Date</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-slate-900 mb-1 text-[14px]">Free Certificate</h3>
              <p className="text-[12px] text-slate-500 leading-relaxed mb-3">
                Shareable on LinkedIn · Downloadable PDF · Verifiable link
              </p>
              <div className="flex gap-1.5">
                {["LinkedIn", "Resume", "GitHub"].map((s) => (
                  <span key={s} className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-lg border border-indigo-100">{s}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Course includes */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <h3 className="font-bold text-slate-900 mb-4 text-[14px]">This course includes</h3>
            <ul className="space-y-2.5">
              {[
                { icon: FileText, label: `${lessons.length} in-depth articles` },
                { icon: Code2, label: "Hands-on code exercises" },
                { icon: Target, label: "Real-world projects" },
                { icon: BrainCircuit, label: "Jnani AI assistant" },
                { icon: MessageSquare, label: "Community Q&A" },
                { icon: Award, label: "Free certificate" },
                { icon: Globe, label: "Access on any device" },
              ].map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2.5 text-[13px] text-slate-600">
                  <Icon className="w-4 h-4 text-indigo-400 shrink-0" />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          {/* Related courses */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <h3 className="font-bold text-slate-900 mb-4 text-[14px]">Continue Your Path</h3>
            <div className="space-y-3">
              {[
                { icon: Code2, bg: "bg-indigo-50", color: "text-indigo-500", title: "Advanced React Patterns", meta: "Intermediate · 4h" },
                { icon: Layers, bg: "bg-pink-50", color: "text-pink-500", title: "Data Structures in JS", meta: "Beginner · 6h" },
                { icon: BarChart3, bg: "bg-amber-50", color: "text-amber-500", title: "System Design Basics", meta: "Advanced · 5h" },
              ].map((c) => (
                <div key={c.title} className="flex items-center gap-3 group cursor-pointer">
                  <div className={`w-9 h-9 rounded-xl ${c.bg} flex items-center justify-center shrink-0`}>
                    <c.icon className={`w-4 h-4 ${c.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[13px] font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1">{c.title}</h4>
                    <p className="text-[11px] text-slate-400 font-medium">{c.meta}</p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-indigo-400 transition-colors shrink-0" />
                </div>
              ))}
            </div>
          </div>

          {/* Sticky CTA */}
          {lessons.length > 0 && (
            <Link
              href={`/courses/${course}/${lessons[0].slug}`}
              className="flex items-center justify-center gap-2 w-full px-5 py-3.5 bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-[14px] font-bold rounded-2xl hover:from-indigo-700 hover:to-violet-700 transition-all duration-200 shadow-lg shadow-indigo-500/20 hover:-translate-y-0.5 group"
            >
              <Play className="w-4 h-4 fill-current" />
              {isEnrolled ? "Resume Course" : "Start for Free"}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}
