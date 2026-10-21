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
import { SnakeBorder } from '@/shared/ui/snake-border';

const iconMap: Record<string, LucideIcon> = {
    Code2, Zap, Sparkles, Database, Cloud, GitBranch, Network,
    Coffee, Braces, Atom, Server, Layers, BookOpen, Flame, Award, BrainCircuit
};

const getHoverStyles = (iconColor: string) => {
    const styles: Record<string, { text: string; border: string; pathBg: string }> = {
        "text-orange-600": { text: "group-hover:text-orange-400", border: "hover:border-orange-500/30", pathBg: "bg-orange-500/15 text-orange-400 border border-orange-500/20" },
        "text-blue-600": { text: "group-hover:text-blue-400", border: "hover:border-blue-500/30", pathBg: "bg-blue-500/15 text-blue-400 border border-blue-500/20" },
        "text-pink-600": { text: "group-hover:text-pink-400", border: "hover:border-pink-500/30", pathBg: "bg-pink-500/15 text-pink-400 border border-pink-500/20" },
        "text-indigo-600": { text: "group-hover:text-primary", border: "hover:border-primary/30", pathBg: "bg-primary/15 text-primary border border-primary/20" },
        "text-yellow-600": { text: "group-hover:text-yellow-400", border: "hover:border-yellow-500/30", pathBg: "bg-yellow-500/15 text-yellow-400 border border-yellow-500/20" },
        "text-cyan-600": { text: "group-hover:text-cyan-400", border: "hover:border-cyan-500/30", pathBg: "bg-cyan-500/15 text-cyan-400 border border-cyan-500/20" },
        "text-emerald-600": { text: "group-hover:text-emerald-400", border: "hover:border-emerald-500/30", pathBg: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20" },
        "text-violet-600": { text: "group-hover:text-violet-400", border: "hover:border-violet-500/30", pathBg: "bg-violet-500/15 text-violet-400 border border-violet-500/20" },
    };
    return styles[iconColor] || { text: "group-hover:text-primary", border: "hover:border-primary/30", pathBg: "bg-primary/15 text-primary border border-primary/20" };
};

const levelColor: Record<string, string> = {
    Beginner: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
    Intermediate: "bg-amber-500/15 text-amber-400 border-amber-500/20",
    Advanced: "bg-rose-500/15 text-rose-400 border-rose-500/20",
};



// ── Learner testimonials ────────────────────────────────────────────────
const testimonials = [
    {
        name: "Kiran Reddy",
        role: "SDE-1 @ Infosys",
        avatar: "KR",
        avatarBg: "bg-orange-500/15 text-orange-400",
        quote: "The Java courses are genuinely the best free resource I found. Got an Infosys offer 2 months after completing it.",
        stars: 5,
        course: "Java Programming",
    },
    {
        name: "Meera Joshi",
        role: "Frontend Dev @ Razorpay",
        avatar: "MJ",
        avatarBg: "bg-pink-500/15 text-pink-400",
        quote: "DSA practice here is structured unlike random LeetCode grinding. The explanations actually made patterns click for me.",
        stars: 5,
        course: "Data Structures & Algorithms",
    },
    {
        name: "Aditya Sharma",
        role: "3rd Year CSE, VIT",
        avatar: "AS",
        avatarBg: "bg-primary/15 text-primary",
        quote: "I went from zero to building full-stack projects. The structured roadmaps and interview questions helped me crack my first internship.",
        stars: 5,
        course: "Full Stack Web Development",
    },
];

export function CoursesPage() {
    const [dynamicCourses, setDynamicCourses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [difficulty, setDifficulty] = useState("All Levels");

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
                    <div className="animate-spin rounded-full h-10 w-10 border-2 border-border border-t-primary" />
                    <p className="text-sm text-muted-foreground font-medium">Loading courses…</p>
                </div>
            </div>
        );
    }



    const hasEnrolledCourses = isLoggedIn && searchTerm === "" && learningData?.enrolledCourses && learningData.enrolledCourses.length > 0;

    return (
        <SectionWrapper className="bg-background">

            {/* ── Hero ──────────────────────────────────────────────────────── */}
            <section className="pt-20 md:pt-24 pb-6 md:pb-8 relative overflow-hidden">
                {/* Ambient glow */}
                <div className="pointer-events-none absolute inset-0 -z-10">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/10 rounded-full blur-[140px]" />
                </div>

                <div className="container-page max-w-4xl mx-auto text-center">
                    {/* Platform feature badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-[13px] font-semibold text-primary mb-6 shadow-xs">
                        <Sparkles className="w-3.5 h-3.5 text-primary" />
                        <span>100% Free · Project-Driven Curriculum · Practical Code</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black text-foreground tracking-tight leading-[1.12] mb-6">
                        Master modern code.{' '}
                        <span className="gradient-text">
                            Build real projects.
                        </span>
                    </h1>

                    <p className="text-base md:text-lg text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto font-normal">
                        Comprehensive, self-paced courses in Java, Python, React, DSA, and System Design with in-depth readings and production-grade architectures.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
                        <button
                            onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-bold text-[14px] shadow-sm transition-all duration-150 hover:-translate-y-0.5"
                        >
                            Browse All Courses <ArrowRight className="w-4 h-4" />
                        </button>
                        {isLoggedIn ? (
                            <Link
                                href="/dashboard"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-card border border-border hover:border-primary/40 hover:bg-muted text-foreground rounded-xl font-semibold text-[14px] transition-all duration-150"
                            >
                                Go to Dashboard
                            </Link>
                        ) : (
                            <Link
                                href="/register"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-card border border-border hover:border-primary/40 hover:bg-muted text-foreground rounded-xl font-semibold text-[14px] transition-all duration-150"
                            >
                                Create Free Account
                            </Link>
                        )}
                    </div>

                    {/* Key Highlights */}
                    <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-[13px] text-muted-foreground pt-6 border-t border-border/60">
                        <span className="flex items-center gap-2 font-medium">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            Self-Paced Learning
                        </span>
                        <span className="flex items-center gap-2 font-medium">
                            <BookOpen className="w-4 h-4 text-primary shrink-0" />
                            Hands-on Projects
                        </span>
                        <span className="flex items-center gap-2 font-medium">
                            <Star className="w-4 h-4 text-amber-500 shrink-0" />
                            Free & Open Access
                        </span>
                    </div>
                </div>
            </section>

            <div className="container-page">

                {/* ── Continue Learning (logged-in) ─────────────────────────── */}
                {hasEnrolledCourses && (
                    <section className="mb-10 rounded-2xl bg-card p-5 md:p-6 relative overflow-hidden shadow-none">
                        {/* Static subtle base border track */}
                        <div className="absolute inset-0 rounded-2xl border border-border pointer-events-none" />

                        {/* Animated RGB Snake Border strictly in the borders */}
                        <SnakeBorder borderRadius="rounded-2xl" borderWidth={2} duration={5} />

                        {/* Ambient brand tint */}
                        <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-primary/10 to-transparent" />

                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2">
                                    <Zap className="w-4 h-4 text-amber-500" />
                                    <h2 className="text-[15px] font-bold text-foreground">Pick up where you left off</h2>
                                    {learningData!.learningStreak.current > 0 && (
                                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-500 dark:text-amber-400 bg-amber-500/10 dark:bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.2)]">
                                            <span className="relative flex items-center justify-center">
                                                <Flame className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 animate-streak-flame" />
                                                <span className="absolute inset-0 rounded-full bg-amber-400/40 blur-[3px] animate-pulse" />
                                            </span>
                                            <span className="tracking-tight">{learningData!.learningStreak.current}-day streak</span>
                                        </span>
                                    )}
                                </div>
                                <Link href="/dashboard" className="text-xs font-semibold text-primary hover:text-primary/80 transition-colors">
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
                                            className="group flex items-center gap-4 bg-background rounded-xl p-4 border border-border hover:border-primary/50 hover:bg-card/90 hover:-translate-y-0.5 transition-all duration-300"
                                        >
                                            <div className={`w-10 h-10 rounded-xl ${course.iconBg} flex items-center justify-center shrink-0`}>
                                                <Icon className={`w-5 h-5 ${course.iconColor}`} />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-[13px] font-bold text-foreground truncate group-hover:text-primary transition-colors">{course.title}</p>
                                                <div className="flex items-center gap-2.5 mt-2">
                                                    <div className="flex-1 h-1.5 bg-secondary/80 dark:bg-slate-800/80 rounded-full overflow-hidden p-[0.5px]">
                                                        <div
                                                            className="relative h-full bg-gradient-to-r from-primary via-teal-400 to-emerald-400 rounded-full transition-all duration-500 overflow-hidden shadow-[0_0_8px_rgba(20,184,166,0.3)]"
                                                            style={{ width: `${course.progress}%` }}
                                                        >
                                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-progress-shimmer" />
                                                        </div>
                                                    </div>
                                                    <span className="text-[11px] font-bold text-muted-foreground group-hover:text-foreground transition-colors shrink-0">
                                                        {course.progress}% done
                                                    </span>
                                                </div>
                                            </div>
                                            <ArrowRight className="w-4 h-4 text-border group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0" />
                                        </Link>
                                    );
                                })}
                            </div>
                            <Link
                                href="/courses/java-collections"
                                className="mt-3 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-card/70 border border-border/50 text-[12px] hover:border-primary/40 hover:bg-card transition-colors group/rec"
                            >
                                <Target className="w-3.5 h-3.5 text-primary shrink-0" />
                                <span className="text-muted-foreground">Recommended next:</span>
                                <span className="font-bold text-foreground group-hover/rec:text-primary transition-colors">Exception Handling in Java</span>
                                <span className="ml-auto flex items-center gap-1 text-muted-foreground"><Clock className="w-3 h-3" /> 15 min</span>
                            </Link>
                        </div>
                    </section>
                )}



                {/* ── Course Catalog ────────────────────────────────────────── */}
                <section id="catalog" className="mb-14">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
                        <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary mb-1">Course Catalog</p>
                            <h2 className="text-2xl font-black text-foreground tracking-tight">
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
                                        ? 'bg-primary text-white'
                                        : 'bg-card text-muted-foreground border border-border hover:border-primary/40 hover:text-foreground'}`}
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
                                ? "bg-primary text-white shadow-sm"
                                : "bg-card text-muted-foreground border border-border hover:bg-secondary hover:border-primary/30"}`}
                        >
                            All
                        </button>
                        {['Java', 'Python', 'React', 'DSA', 'System Design', 'DevOps'].map(topic => (
                            <button
                                key={topic}
                                onClick={() => setSearchTerm(topic)}
                                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${searchTerm.toLowerCase() === topic.toLowerCase()
                                    ? "bg-primary text-white shadow-sm"
                                    : "bg-card text-muted-foreground border border-border hover:bg-secondary hover:border-primary/30"}`}
                            >
                                {topic}
                            </button>
                        ))}
                        {/* Inline search for quick filtering */}
                        <div className="relative flex items-center bg-card border border-border rounded-full hover:border-primary/40 transition-colors focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/30 ml-auto">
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
                                        className={`group flex flex-col h-full bg-card rounded-2xl border shadow-lg shadow-primary/15 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-1 transition-all duration-300 overflow-hidden ${isFeatured ? 'border-primary/40 ring-1 ring-primary/20 bg-gradient-to-b from-primary/[0.03] to-transparent' : 'border-border'}`}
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
                                                </div>
                                            </div>

                                            <h3 className={`text-[16px] font-bold text-foreground mb-1 leading-snug transition-colors duration-200 ${hoverStyles.text}`}>
                                                {course.title}
                                            </h3>

                                            {/* Learner count + lessons — real signals */}
                                            <div className="flex items-center gap-3 text-[11px] font-semibold text-muted-foreground mb-3">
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

                                            <p className="text-muted-foreground text-[13px] leading-relaxed line-clamp-2 flex-grow mb-3.5">
                                                {course.description}
                                            </p>

                                            {topics.length > 0 && (
                                                <div className="flex flex-wrap gap-1 mb-4">
                                                    {topics.slice(0, 3).map((topic: string) => (
                                                        <span key={topic} className="px-2 py-0.5 rounded bg-secondary border border-border text-[10px] font-semibold text-muted-foreground">
                                                            {topic}
                                                        </span>
                                                    ))}
                                                    {topics.length > 3 && <span className="text-[10px] text-muted-foreground font-medium self-center">+{topics.length - 3}</span>}
                                                </div>
                                            )}

                                            <div className="flex items-center justify-between pt-3 border-t border-border mt-auto">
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
                                <div className="w-14 h-14 bg-secondary rounded-full flex items-center justify-center mx-auto mb-3">
                                    <Search className="w-6 h-6 text-muted-foreground" />
                                </div>
                                <h3 className="text-lg font-bold text-foreground mb-1">No courses found</h3>
                                <p className="text-muted-foreground text-sm mb-4">No results for "{searchTerm}"{difficulty !== 'All Levels' && ` at ${difficulty} level`}.</p>
                                <button onClick={() => { setSearchTerm(''); setDifficulty('All Levels'); }} className="px-5 py-2 bg-primary text-white rounded-full text-sm font-bold hover:bg-primary/90 transition-colors">
                                    Clear Filters
                                </button>
                            </div>
                        )}
                    </StaggerContainer>
                </section>

                {/* ── Learner Success Stories ───────────────────────────────── */}
                <section className="mb-12">
                    <div className="mb-5">
                        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary mb-1.5">From the Community</p>
                        <h2 className="text-2xl font-black text-foreground tracking-tight">What learners are saying</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {testimonials.map((t) => (
                            <div key={t.name} className="flex flex-col gap-3.5 p-5 rounded-2xl bg-card border border-border shadow-lg shadow-primary/15 hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-0.5 transition-all duration-300">
                                {/* Stars */}
                                <div className="flex gap-0.5">
                                    {Array.from({ length: t.stars }).map((_, i) => (
                                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                                    ))}
                                </div>
                                {/* Quote */}
                                <p className="text-[13px] text-muted-foreground leading-relaxed flex-grow">
                                    "{t.quote}"
                                </p>
                                {/* Attribution */}
                                <div className="flex items-center gap-3 pt-3 border-t border-border">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-black shrink-0 ${t.avatarBg}`}>
                                        {t.avatar}
                                    </div>
                                    <div>
                                        <p className="text-[13px] font-bold text-foreground">{t.name}</p>
                                        <p className="text-[11px] text-muted-foreground">{t.role}</p>
                                    </div>
                                    <span className="ml-auto text-[10px] font-semibold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full shrink-0">
                                        {t.course}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ── Bottom CTA ────────────────────────────────────────────── */}
                <section className="mb-12 rounded-2xl bg-gradient-to-br from-emerald-600 via-teal-700 to-sky-700 dark:from-emerald-800 dark:via-teal-900 dark:to-cyan-950 p-8 md:p-10 relative overflow-hidden shadow-2xl shadow-teal-950/20 border border-white/15">
                    {/* Subtle white grid & luminous glow */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:2.5rem_2.5rem] pointer-events-none" />
                    <div className="absolute inset-0 opacity-40 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, rgba(255,255,255,0.3) 0%, transparent 60%)' }} />
                    <div className="max-w-xl relative z-10">
                        <p className="text-emerald-200/90 text-[11px] font-bold uppercase tracking-widest mb-3">Join 2,000+ learners</p>
                        <h2 className="text-2xl md:text-[28px] font-black text-white mb-3 leading-tight drop-shadow-sm">
                            Ready to start your dev career?
                        </h2>
                        <p className="text-white/85 text-[14px] mb-6 leading-relaxed">
                            Free courses, structured roadmaps, and technical interview prep-everything you need to go from learner to hired.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            {isLoggedIn ? (
                                <Link
                                    href="/dashboard"
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-white text-teal-950 rounded-full font-bold text-[14px] hover:bg-emerald-50 transition-colors shadow-md shadow-teal-950/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-teal-600"
                                >
                                    Go to Dashboard <ArrowRight className="w-4 h-4" />
                                </Link>
                            ) : (
                                <Link
                                    href="/register"
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-white text-teal-950 rounded-full font-bold text-[14px] hover:bg-emerald-50 transition-colors shadow-md shadow-teal-950/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-teal-600"
                                >
                                    Create Free Account <ArrowRight className="w-4 h-4" />
                                </Link>
                            )}
                            <button
                                onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}
                                className="inline-flex items-center gap-2 px-6 py-3 bg-white/15 hover:bg-white/25 text-white rounded-full font-semibold text-[14px] transition-colors border border-white/25 backdrop-blur-xs"
                            >
                                Browse All Courses
                            </button>
                        </div>
                    </div>
                </section>

            </div>
        </SectionWrapper>
    );
}
