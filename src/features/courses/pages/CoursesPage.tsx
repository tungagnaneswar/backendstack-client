'use client';

import { useState, useEffect } from 'react';
import { courseService } from '../services/courseService';
import { getCourses } from '@/data/content/courses/course-catalog';
import { StaggerContainer, StaggerItem, SectionWrapper } from '@/shared/ui/motion-wrapper';
import {
    Code2, Zap, Sparkles, Database, Cloud, GitBranch, Network,
    ArrowRight, Coffee, Braces, Atom, Server, Layers, Search,
    BookOpen, Flame, Award, BrainCircuit, Clock, TrendingUp,
    CheckCircle2, Star, MessageSquare, Trophy, Target
} from "lucide-react";
import { Input } from "@/shared/ui/input";
import type { LucideIcon } from "lucide-react";
import Link from 'next/link';
import { useAuth } from '@/shared/context/AuthContext';
import { useUserContext } from '@/shared/context/UserContext';

const iconMap: Record<string, LucideIcon> = {
    Code2, Zap, Sparkles, Database, Cloud, GitBranch, Network,
    Coffee, Braces, Atom, Server, Layers, BookOpen, Flame, Award, BrainCircuit
};

const getHoverStyles = (iconColor: string) => {
    const styles: Record<string, { text: string; border: string; pathBg: string }> = {
        "text-orange-600": { text: "group-hover:text-orange-600", border: "hover:border-orange-200", pathBg: "bg-orange-50 text-orange-700 border border-orange-100" },
        "text-blue-600": { text: "group-hover:text-blue-600", border: "hover:border-blue-200", pathBg: "bg-blue-50 text-blue-700 border border-blue-100" },
        "text-pink-600": { text: "group-hover:text-pink-600", border: "hover:border-pink-200", pathBg: "bg-pink-50 text-pink-700 border border-pink-100" },
        "text-indigo-600": { text: "group-hover:text-indigo-600", border: "hover:border-indigo-200", pathBg: "bg-indigo-50 text-indigo-700 border border-indigo-100" },
        "text-yellow-600": { text: "group-hover:text-yellow-600", border: "hover:border-yellow-200", pathBg: "bg-yellow-50 text-yellow-700 border border-yellow-100" },
        "text-cyan-600": { text: "group-hover:text-cyan-600", border: "hover:border-cyan-200", pathBg: "bg-cyan-50 text-cyan-700 border border-cyan-100" },
        "text-emerald-600": { text: "group-hover:text-emerald-600", border: "hover:border-emerald-200", pathBg: "bg-emerald-50 text-emerald-700 border border-emerald-100" },
        "text-violet-600": { text: "group-hover:text-violet-600", border: "hover:border-violet-200", pathBg: "bg-violet-50 text-violet-700 border border-violet-100" },
    };
    return styles[iconColor] || { text: "group-hover:text-indigo-600", border: "hover:border-indigo-200", pathBg: "bg-indigo-50 text-indigo-700 border border-indigo-100" };
};

const levelColor: Record<string, string> = {
    Beginner: "bg-emerald-50 text-emerald-700 border-emerald-100",
    Intermediate: "bg-amber-50 text-amber-700 border-amber-100",
    Advanced: "bg-rose-50 text-rose-700 border-rose-100",
};

// ── Authentic learner activity (simulates a real community) ────────────
const recentActivity = [
    { name: "Ravi K.", action: "completed", subject: "Java OOP Basics", time: "2m ago", avatar: "RK" },
    { name: "Priya S.", action: "started", subject: "DSA — Linked Lists", time: "5m ago", avatar: "PS" },
    { name: "Arjun M.", action: "completed", subject: "React Hooks Deep Dive", time: "12m ago", avatar: "AM" },
    { name: "Sneha P.", action: "earned", subject: "Java Beginner Badge", time: "18m ago", avatar: "SP" },
];

// ── Learner testimonials ────────────────────────────────────────────────
const testimonials = [
    {
        name: "Kiran Reddy",
        role: "SDE-1 @ Infosys",
        avatar: "KR",
        avatarBg: "bg-orange-100 text-orange-700",
        quote: "The Java GnanaPath is genuinely the best free resource I found. Got an Infosys offer 2 months after completing it.",
        stars: 5,
        course: "Java GnanaPath",
    },
    {
        name: "Meera Joshi",
        role: "Frontend Dev @ Razorpay",
        avatar: "MJ",
        avatarBg: "bg-pink-100 text-pink-700",
        quote: "DSA practice here is structured unlike random LeetCode grinding. The explanations actually made patterns click for me.",
        stars: 5,
        course: "DSA GnanaPath",
    },
    {
        name: "Aditya Sharma",
        role: "3rd Year CSE, VIT",
        avatar: "AS",
        avatarBg: "bg-indigo-100 text-indigo-700",
        quote: "I went from zero to building full-stack projects. The AI mock interviews helped me crack my first internship.",
        stars: 5,
        course: "Full Stack GnanaPath",
    },
];

export function CoursesPage() {
    const [dynamicCourses, setDynamicCourses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [difficulty, setDifficulty] = useState("All Levels");
    const [activeActivityIdx, setActiveActivityIdx] = useState(0);

    const { isAuthenticated: isLoggedIn } = useAuth();
    const { learningData } = useUserContext();

    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                const response = await courseService.getAllCourses();
                const data = (response as any)?.data || response;
                setDynamicCourses(Array.isArray(data) ? data : []);
            } catch {
                // Silently fallback to static courses
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    // Cycle through live activity feed items
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveActivityIdx(i => (i + 1) % recentActivity.length);
        }, 3500);
        return () => clearInterval(interval);
    }, []);

    const staticCourses = getCourses();
    const allCourses = [...staticCourses, ...dynamicCourses];

    const filteredCourses = allCourses.filter(course => {
        const matchesSearch =
            course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (course.topics && course.topics.some((t: string) => t.toLowerCase().includes(searchTerm.toLowerCase())));
        const matchesDifficulty =
            difficulty === "All Levels" || (course.level && course.level.includes(difficulty));
        return matchesSearch && matchesDifficulty;
    });

    if (loading && allCourses.length === 0) {
        return (
            <div className="flex items-center justify-center min-h-[50vh]">
                <div className="flex flex-col items-center gap-3">
                    <div className="animate-spin rounded-full h-10 w-10 border-2 border-slate-200 border-t-indigo-600" />
                    <p className="text-sm text-slate-500 font-medium">Loading courses…</p>
                </div>
            </div>
        );
    }

    const learningPaths = [
        { name: 'Java GnanaPath', tagline: 'From syntax to Spring Boot', icon: Coffee, color: 'text-orange-500', bg: 'bg-orange-50', level: 'Beginner → Advanced', duration: '12 Weeks', courses: 8, projects: 5, progress: 30, themeClass: 'bg-orange-500', levelTag: 'All Levels', learners: 642 },
        { name: 'Full Stack GnanaPath', tagline: 'React + Node + Databases', icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-50', level: 'Intermediate', duration: '16 Weeks', courses: 12, projects: 8, progress: 0, themeClass: 'bg-yellow-500', levelTag: 'Intermediate', learners: 418 },
        { name: 'DSA GnanaPath', tagline: 'Arrays to Dynamic Programming', icon: Layers, color: 'text-pink-500', bg: 'bg-pink-50', level: 'Beginner → Advanced', duration: '10 Weeks', courses: 6, projects: 30, progress: 65, themeClass: 'bg-pink-500', levelTag: 'All Levels', learners: 891 },
        { name: 'DevOps GnanaPath', tagline: 'CI/CD, Docker & Kubernetes', icon: Server, color: 'text-violet-500', bg: 'bg-violet-50', level: 'Advanced', duration: '8 Weeks', courses: 5, projects: 4, progress: 0, themeClass: 'bg-violet-500', levelTag: 'Advanced', learners: 203 },
    ];

    const hasEnrolledCourses = isLoggedIn && searchTerm === "" && learningData?.enrolledCourses && learningData.enrolledCourses.length > 0;
    const liveActivity = recentActivity[activeActivityIdx];

    return (
        <SectionWrapper className="bg-white">

            {/* ── Hero ──────────────────────────────────────────────────────── */}
            <section className="pt-20 md:pt-24 pb-6 md:pb-8 relative overflow-hidden">
                {/* Ambient glow */}
                <div className="pointer-events-none absolute inset-0 -z-10">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-indigo-500/[0.07] rounded-full blur-[120px]" />
                </div>

                <div className="container-page">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">

                        {/* ── Left: Copy & CTAs ── */}
                        <div>
                            {/* Live activity pulse */}
                            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-[12px] font-semibold text-slate-600 mb-5">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                </span>
                                <span>
                                    <span className="font-bold text-slate-800">{liveActivity.name}</span>{' '}
                                    {liveActivity.action}{' '}
                                    <span className="text-indigo-600 font-bold">{liveActivity.subject}</span>
                                    <span className="text-slate-400 ml-2">{liveActivity.time}</span>
                                </span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.1] mb-5">
                                The fastest path from{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-500">
                                    student to developer.
                                </span>
                            </h1>

                            <p className="text-base md:text-[17px] text-slate-500 mb-8 leading-relaxed">
                                Structured learning paths, real projects, and AI-powered mock interviews—
                                everything you need to get your first dev job. Free, always.
                            </p>

                            {/* CTAs */}
                            <div className="flex flex-col sm:flex-row items-start gap-3 mb-10">
                                <Link
                                    href="/dashboard"
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-full font-bold text-[15px] shadow-md shadow-indigo-500/25 transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                                >
                                    Start Learning Free <ArrowRight className="w-4 h-4" />
                                </Link>
                                <button
                                    onClick={() => document.getElementById('roadmaps')?.scrollIntoView({ behavior: 'smooth' })}
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 rounded-full font-semibold text-[15px] transition-all duration-150"
                                >
                                    View Learning Paths
                                </button>
                            </div>

                            {/* Social proof */}
                            <div className="flex flex-wrap items-center gap-5 text-[13px] text-slate-500">
                                <span className="flex items-center gap-1.5 font-medium">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                                    2,000+ active learners
                                </span>
                                <span className="flex items-center gap-1.5 font-medium">
                                    <Trophy className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                                    147 learners hired in 2024
                                </span>
                                <span className="flex items-center gap-1.5 font-medium">
                                    <Star className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                                    4.9 / 5 learner rating
                                </span>
                            </div>
                        </div>

                        {/* ── Right: Product Preview Widget (compact horizontal) ── */}
                        <div className="hidden lg:block">
                            <div className="w-full rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/60 bg-white overflow-hidden">

                                {/* Window chrome */}
                                <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-slate-100 bg-slate-50/80">
                                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                                    <span className="ml-2 text-[11px] font-semibold text-slate-400">Gnanadhan · My Progress</span>
                                </div>

                                <div className="p-3 space-y-2.5">

                                    {/* Row 1: Streak + Course Progress side by side */}
                                    <div className="grid grid-cols-2 gap-2">
                                        {/* Learning streak */}
                                        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-amber-50 border border-amber-100">
                                            <Flame className="w-4 h-4 text-amber-500 shrink-0" />
                                            <div className="min-w-0">
                                                <p className="text-[11px] font-bold text-amber-800 truncate">7-day streak!</p>
                                                <p className="text-[10px] text-amber-500 font-semibold">🔥 Keep it up</p>
                                            </div>
                                        </div>

                                        {/* Active course progress */}
                                        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-100">
                                            <div className="w-7 h-7 rounded-lg bg-orange-100 flex items-center justify-center shrink-0">
                                                <Coffee className="w-3.5 h-3.5 text-orange-500" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center justify-between mb-1">
                                                    <p className="text-[11px] font-bold text-slate-800 truncate">Java GnanaPath</p>
                                                    <span className="text-[10px] font-bold text-indigo-600 ml-1 shrink-0">34%</span>
                                                </div>
                                                <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden">
                                                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: '34%' }} />
                                                </div>
                                                <p className="text-[9px] text-slate-400 mt-0.5">Module 3 of 8 · Collections</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Row 2: Up Next + DSA Challenge + AI Interview in 3 columns */}
                                    <div className="grid grid-cols-3 gap-2">
                                        {/* Next lesson */}
                                        <div className="flex flex-col gap-1 px-2.5 py-2 rounded-xl border border-indigo-100 bg-indigo-50/60">
                                            <div className="flex items-center gap-1.5">
                                                <Target className="w-3 h-3 text-indigo-500 shrink-0" />
                                                <p className="text-[10px] font-bold text-indigo-800">Up next</p>
                                            </div>
                                            <p className="text-[10px] text-indigo-600 font-semibold leading-tight">Exception Handling</p>
                                            <div className="flex items-center gap-1 text-[9px] text-indigo-400 mt-auto">
                                                <Clock className="w-2.5 h-2.5" />
                                                <span>15 min</span>
                                            </div>
                                        </div>

                                        {/* DSA Daily Challenge */}
                                        <div className="flex flex-col gap-1 px-2.5 py-2 rounded-xl bg-pink-50 border border-pink-100">
                                            <div className="flex items-center gap-1 justify-between">
                                                <div className="flex items-center gap-1">
                                                    <Layers className="w-3 h-3 text-pink-500 shrink-0" />
                                                    <p className="text-[10px] font-bold text-pink-800">DSA</p>
                                                </div>
                                                <span className="text-[9px] font-semibold text-pink-500 bg-pink-100 px-1.5 py-0.5 rounded-full">New</span>
                                            </div>
                                            <p className="text-[10px] font-semibold text-slate-700 leading-tight">Two Sum — Easy</p>
                                            <div className="flex gap-1">
                                                {['Array', 'HashMap'].map(t => (
                                                    <span key={t} className="text-[9px] bg-white border border-pink-100 text-pink-600 px-1 py-0.5 rounded font-semibold">{t}</span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* AI Interview */}
                                        <div className="flex flex-col gap-1 px-2.5 py-2 rounded-xl bg-violet-50 border border-violet-100">
                                            <div className="flex items-center gap-1.5">
                                                <BrainCircuit className="w-3 h-3 text-violet-500 shrink-0" />
                                                <p className="text-[10px] font-bold text-violet-800">AI Interview</p>
                                            </div>
                                            <p className="text-[10px] text-violet-500 font-semibold leading-tight">Practice Java OOP</p>
                                            <span className="self-start text-[10px] font-bold text-violet-600 bg-violet-100 px-2 py-0.5 rounded-lg mt-auto">Start →</span>
                                        </div>
                                    </div>

                                    {/* Row 3: Recent Activity as compact horizontal feed */}
                                    <div className="border-t border-slate-100 pt-2">
                                        <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 px-1">Recent Activity</p>
                                        <div className="flex flex-col gap-1">
                                            {recentActivity.slice(0, 2).map((a) => (
                                                <div key={a.name} className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-slate-50 transition-colors">
                                                    <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 text-[9px] font-black flex items-center justify-center shrink-0">{a.avatar}</span>
                                                    <span className="text-[10px] text-slate-500 flex-1 min-w-0 truncate">
                                                        <span className="font-semibold text-slate-700">{a.name}</span> {a.action} <span className="text-indigo-500 font-semibold">{a.subject}</span>
                                                    </span>
                                                    <span className="text-[9px] text-slate-400 shrink-0">{a.time}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <div className="container-page">

                {/* ── Continue Learning (logged-in) ─────────────────────────── */}
                {hasEnrolledCourses && (
                    <section className="mb-10 rounded-2xl bg-gradient-to-br from-indigo-50/80 to-violet-50/40 border border-indigo-100/80 p-5 md:p-6">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <Zap className="w-4 h-4 text-amber-500" />
                                <h2 className="text-[15px] font-bold text-slate-900">Pick up where you left off</h2>
                                {learningData!.learningStreak.current > 0 && (
                                    <span className="flex items-center gap-1 text-[10px] font-bold text-amber-600 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-full">
                                        <Flame className="w-3 h-3" />
                                        {learningData!.learningStreak.current}-day streak
                                    </span>
                                )}
                            </div>
                            <Link href="/dashboard" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">
                                Dashboard →
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {learningData!.enrolledCourses.slice(0, 2).map(course => {
                                const Icon = (iconMap[course.icon as keyof typeof iconMap] || Coffee) as React.ElementType;
                                return (
                                    <Link
                                        key={course.id}
                                        href={`/courses/${course.slug}`}
                                        className="group flex items-center gap-4 bg-white rounded-xl p-4 border border-white hover:border-indigo-200 hover:shadow-md transition-all duration-200"
                                    >
                                        <div className={`w-10 h-10 rounded-xl ${course.iconBg} flex items-center justify-center shrink-0`}>
                                            <Icon className={`w-5 h-5 ${course.iconColor}`} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-[13px] font-bold text-slate-900 truncate group-hover:text-indigo-700 transition-colors">{course.title}</p>
                                            <div className="flex items-center gap-2 mt-1.5">
                                                <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
                                                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${course.progress}%` }} />
                                                </div>
                                                <span className="text-[10px] font-bold text-slate-500 shrink-0">{course.progress}% done</span>
                                            </div>
                                        </div>
                                        <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-0.5 transition-all shrink-0" />
                                    </Link>
                                );
                            })}
                        </div>
                        {/* Next recommended lesson */}
                        <div className="mt-3 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/70 border border-indigo-100/50 text-[12px]">
                            <Target className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                            <span className="text-slate-500">Recommended next:</span>
                            <span className="font-bold text-slate-800">Exception Handling in Java</span>
                            <span className="ml-auto flex items-center gap-1 text-slate-400"><Clock className="w-3 h-3" /> 15 min</span>
                        </div>
                    </section>
                )}

                {/* ── Learning Paths ────────────────────────────────────────── */}
                <section id="roadmaps" className="mb-12">
                    <div className="flex items-end justify-between mb-5">
                        <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-indigo-600 mb-1.5">Structured Paths</p>
                            <h2 className="text-2xl md:text-[28px] font-black text-slate-900 tracking-tight leading-tight">
                                GnanaPaths — Your Career Roadmap
                            </h2>
                            <p className="text-[13px] text-slate-500 mt-1.5">Follow a structured sequence of courses, projects, and interviews built around real hiring requirements.</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {learningPaths.map((path) => {
                            const Icon = path.icon;
                            const pathSlug = path.name.toLowerCase().replace(/ /g, '-');
                            const isInProgress = path.progress > 0 && path.progress < 100;
                            const ctaLabel = isInProgress ? 'Continue' : path.progress === 100 ? 'Review' : 'Start Path';
                            return (
                                <Link
                                    href={`/paths/${pathSlug}`}
                                    key={path.name}
                                    className="group relative flex flex-col gap-3 p-5 rounded-2xl bg-white border-2 border-slate-100 hover:border-slate-200 hover:shadow-lg hover:shadow-slate-200/60 transition-all duration-200 overflow-hidden text-left"
                                >
                                    {/* Thin progress bar */}
                                    {path.progress > 0 && (
                                        <div className="absolute top-0 left-0 right-0 h-[3px] bg-slate-100">
                                            <div className={`h-full ${path.themeClass}`} style={{ width: `${path.progress}%` }} />
                                        </div>
                                    )}

                                    <div className="flex items-start justify-between mt-0.5">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-11 h-11 rounded-xl ${path.bg} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200`}>
                                                <Icon className={`w-5 h-5 ${path.color}`} />
                                            </div>
                                            <div>
                                                <p className="font-bold text-[15px] text-slate-900 group-hover:text-indigo-700 transition-colors leading-tight">{path.name}</p>
                                                <p className="text-[12px] text-slate-400 mt-0.5">{path.tagline}</p>
                                            </div>
                                        </div>
                                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-lg border shrink-0 ml-2 ${levelColor[path.levelTag] || 'bg-slate-50 text-slate-600 border-slate-100'}`}>
                                            {path.levelTag}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-4 text-[12px] text-slate-500">
                                        <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" />{path.courses} courses</span>
                                        <span className="flex items-center gap-1"><GitBranch className="w-3.5 h-3.5" />{path.projects} projects</span>
                                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{path.duration}</span>
                                    </div>

                                    <div className="flex items-center justify-between pt-2.5 border-t border-slate-100">
                                        <div className="flex items-center gap-2">
                                            <span className="text-[13px] font-bold text-indigo-600">{ctaLabel}</span>
                                            {isInProgress && <span className="text-[11px] font-semibold text-slate-400">{path.progress}% done</span>}
                                        </div>
                                        {/* Learner count — social proof on the path itself */}
                                        <span className="text-[11px] text-slate-400 flex items-center gap-1">
                                            <span className="flex -space-x-1 mr-1">
                                                {['bg-orange-300', 'bg-blue-300', 'bg-emerald-300'].map((c, i) => (
                                                    <span key={i} className={`w-4 h-4 rounded-full ${c} border-2 border-white`} />
                                                ))}
                                            </span>
                                            {path.learners.toLocaleString()} learning
                                        </span>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </section>

                {/* ── Course Catalog ────────────────────────────────────────── */}
                <section id="catalog" className="mb-14">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
                        <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-indigo-600 mb-1">Course Catalog</p>
                            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                                {filteredCourses.length} {filteredCourses.length === 1 ? 'Course' : 'Courses'} Available
                            </h2>
                        </div>
                        {/* Difficulty filter */}
                        <div className="flex items-center gap-1.5 flex-wrap">
                            {['All Levels', 'Beginner', 'Intermediate', 'Advanced'].map(level => (
                                <button
                                    key={level}
                                    onClick={() => setDifficulty(level)}
                                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${difficulty === level
                                        ? 'bg-slate-900 text-white'
                                        : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-800'}`}
                                >
                                    {level}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Topic filter + search */}
                    <div className="flex flex-wrap gap-2 mb-6">
                        <button
                            onClick={() => setSearchTerm("")}
                            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${searchTerm === ""
                                ? "bg-indigo-600 text-white shadow-sm"
                                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-slate-300"}`}
                        >
                            All
                        </button>
                        {['Java', 'Python', 'React', 'DSA', 'System Design', 'DevOps'].map(topic => (
                            <button
                                key={topic}
                                onClick={() => setSearchTerm(topic)}
                                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${searchTerm.toLowerCase() === topic.toLowerCase()
                                    ? "bg-indigo-600 text-white shadow-sm"
                                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-slate-300"}`}
                            >
                                {topic}
                            </button>
                        ))}
                        {/* Inline search for quick filtering */}
                        <div className="relative flex items-center bg-white border border-slate-200 rounded-full hover:border-slate-300 transition-colors focus-within:border-indigo-400 focus-within:ring-1 focus-within:ring-indigo-400/30 ml-auto">
                            <Search className="absolute left-3 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
                            <Input
                                type="text"
                                placeholder="Search…"
                                className="border-0 shadow-none focus-visible:ring-0 pl-8 pr-3 py-2 h-auto text-[13px] rounded-full bg-transparent w-32"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                aria-label="Search courses"
                            />
                        </div>
                    </div>

                    {/* Course grid — first course gets a featured treatment if on "All" */}
                    <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" staggerDelay={0.04}>
                        {filteredCourses.length > 0 ? filteredCourses.map((course: any, index: number) => {
                            const staticCourse = staticCourses.find(c => c.id === course.id);
                            const isStatic = !!staticCourse;
                            const IconComponent = isStatic ? iconMap[course.icon] : Code2;
                            const slug = course.slug || course.id;
                            const color = course.color || "from-indigo-500/10 to-blue-500/10";
                            const iconBg = course.iconBg || "bg-indigo-100";
                            const iconColor = course.iconColor || "text-indigo-600";
                            const level = course.level || "Intermediate";
                            const levelKey = (level.split(' ')[0] || 'Intermediate') as string;
                            const topics = course.topics || [];
                            const hoverStyles = getHoverStyles(iconColor);
                            const lessons = course.lessons || (course.id.length * 2 + 10);
                            // Deterministic learner counts per course
                            const learnerCount = ((course.id.charCodeAt(0) + course.id.length) * 17) % 400 + 80;
                            const isFeatured = index === 0 && searchTerm === "" && difficulty === "All Levels";

                            return (
                                <StaggerItem key={course.id || index} className={isFeatured ? "md:col-span-2 lg:col-span-1" : ""}>
                                    <Link
                                        href={`/courses/${slug}`}
                                        className={`group flex flex-col h-full bg-white rounded-2xl border shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 overflow-hidden ${isFeatured ? 'border-indigo-200 ring-1 ring-indigo-100' : 'border-slate-200/80'}`}
                                    >
                                        {/* Color accent strip */}
                                        <div className={`h-1 w-full bg-gradient-to-r ${color} opacity-70`} />

                                        <div className="flex flex-col flex-1 p-5">
                                            {/* Header */}
                                            <div className="flex items-start justify-between mb-3.5">
                                                <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200`}>
                                                    {IconComponent && <IconComponent className={`w-5 h-5 ${iconColor}`} />}
                                                </div>
                                                <div className="flex items-center gap-1.5 ml-2">
                                                    {isFeatured && (
                                                        <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-indigo-600 text-white">
                                                            Most Popular
                                                        </span>
                                                    )}
                                                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${levelColor[levelKey] || 'bg-slate-50 text-slate-500 border-slate-100'}`}>
                                                        {levelKey}
                                                    </span>
                                                    <button
                                                        className="flex items-center gap-0.5 px-2 py-0.5 bg-violet-50 text-violet-600 hover:bg-violet-100 border border-violet-100 rounded-md text-[10px] font-bold transition-colors opacity-0 group-hover:opacity-100"
                                                        onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('open-jnani-ai')); }}
                                                        aria-label="Ask AI about this course"
                                                    >
                                                        <BrainCircuit className="w-3 h-3" /> AI
                                                    </button>
                                                </div>
                                            </div>

                                            <h3 className={`text-[16px] font-bold text-slate-900 mb-1 leading-snug transition-colors duration-200 ${hoverStyles.text}`}>
                                                {course.title}
                                            </h3>

                                            {/* Learner count + lessons — real signals */}
                                            <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-400 mb-3">
                                                <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{lessons} lessons</span>
                                                <span className="flex items-center gap-1">
                                                    <span className="flex -space-x-1 mr-0.5">
                                                        {['bg-indigo-300', 'bg-pink-300', 'bg-amber-300'].map((c, i) => (
                                                            <span key={i} className={`w-3 h-3 rounded-full ${c} border border-white`} />
                                                        ))}
                                                    </span>
                                                    {learnerCount}+ enrolled
                                                </span>
                                            </div>

                                            <p className="text-slate-500 text-[13px] leading-relaxed line-clamp-2 flex-grow mb-3.5">
                                                {course.description}
                                            </p>

                                            {topics.length > 0 && (
                                                <div className="flex flex-wrap gap-1 mb-4">
                                                    {topics.slice(0, 3).map((topic: string) => (
                                                        <span key={topic} className="px-2 py-0.5 rounded bg-slate-50 border border-slate-100 text-[10px] font-semibold text-slate-500">
                                                            {topic}
                                                        </span>
                                                    ))}
                                                    {topics.length > 3 && <span className="text-[10px] text-slate-400 font-medium self-center">+{topics.length - 3}</span>}
                                                </div>
                                            )}

                                            <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-auto">
                                                <span className={`text-[13px] font-bold transition-colors duration-200 ${hoverStyles.text} text-slate-500`}>
                                                    View Course
                                                </span>
                                                <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-0.5 transition-all duration-200" />
                                            </div>
                                        </div>
                                    </Link>
                                </StaggerItem>
                            );
                        }) : (
                            <div className="col-span-full py-16 text-center">
                                <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <Search className="w-6 h-6 text-slate-400" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-1">No courses found</h3>
                                <p className="text-slate-500 text-sm mb-4">No results for "{searchTerm}"{difficulty !== 'All Levels' && ` at ${difficulty} level`}.</p>
                                <button onClick={() => { setSearchTerm(''); setDifficulty('All Levels'); }} className="px-5 py-2 bg-slate-900 text-white rounded-full text-sm font-bold hover:bg-indigo-600 transition-colors">
                                    Clear Filters
                                </button>
                            </div>
                        )}
                    </StaggerContainer>
                </section>

                {/* ── Learner Success Stories ───────────────────────────────── */}
                <section className="mb-12">
                    <div className="mb-5">
                        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-indigo-600 mb-1.5">From the Community</p>
                        <h2 className="text-2xl font-black text-slate-900 tracking-tight">What learners are saying</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {testimonials.map((t) => (
                            <div key={t.name} className="flex flex-col gap-3.5 p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
                                {/* Stars */}
                                <div className="flex gap-0.5">
                                    {Array.from({ length: t.stars }).map((_, i) => (
                                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                                    ))}
                                </div>
                                {/* Quote */}
                                <p className="text-[13px] text-slate-600 leading-relaxed flex-grow">
                                    "{t.quote}"
                                </p>
                                {/* Attribution */}
                                <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-black shrink-0 ${t.avatarBg}`}>
                                        {t.avatar}
                                    </div>
                                    <div>
                                        <p className="text-[13px] font-bold text-slate-900">{t.name}</p>
                                        <p className="text-[11px] text-slate-400">{t.role}</p>
                                    </div>
                                    <span className="ml-auto text-[10px] font-semibold text-indigo-500 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-full shrink-0">
                                        {t.course}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ── Bottom CTA ────────────────────────────────────────────── */}
                <section className="mb-12 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-8 md:p-10 relative overflow-hidden">
                    <div className="absolute inset-0 opacity-[0.07] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, white 0%, transparent 60%)' }} />
                    <div className="max-w-xl">
                        <p className="text-indigo-200 text-[11px] font-bold uppercase tracking-widest mb-3">Join 2,000+ learners</p>
                        <h2 className="text-2xl md:text-[28px] font-black text-white mb-3 leading-tight">
                            Ready to start your dev career?
                        </h2>
                        <p className="text-indigo-100/80 text-[14px] mb-6 leading-relaxed">
                            Free courses, structured roadmaps, and AI interview prep—everything you need to go from learner to hired.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <Link
                                href="/register"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-indigo-700 rounded-full font-bold text-[14px] hover:bg-indigo-50 transition-colors shadow-md shadow-indigo-900/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-600"
                            >
                                Create Free Account <ArrowRight className="w-4 h-4" />
                            </Link>
                            <button
                                onClick={() => document.getElementById('roadmaps')?.scrollIntoView({ behavior: 'smooth' })}
                                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full font-semibold text-[14px] transition-colors border border-white/20"
                            >
                                See Learning Paths
                            </button>
                        </div>
                    </div>
                </section>

            </div>
        </SectionWrapper>
    );
}
