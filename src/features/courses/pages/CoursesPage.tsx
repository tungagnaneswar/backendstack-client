'use client';

import { useState, useEffect } from 'react';
import { courseService } from '../services/courseService';
import { getCourses, Course as StaticCourse } from '@/data/content/courses/course-catalog';
import { SectionHeader } from '@/shared/ui/section-header';
import { StaggerContainer, StaggerItem, SectionWrapper } from '@/shared/ui/motion-wrapper';
import { Code2, Zap, Sparkles, Database, Cloud, GitBranch, Network, ArrowRight, Coffee, Braces, Atom, Server, Layers, Search, BookOpen, CheckCircle2, Flame, Award, BrainCircuit } from "lucide-react";
import { Input } from "@/shared/ui/input";
import type { LucideIcon } from "lucide-react";
import Link from 'next/link';
import { useAuth } from '@/shared/context/AuthContext';
import { useUserContext } from '@/shared/context/UserContext';

// Map icon names to actual icon components
const iconMap: Record<string, LucideIcon> = { Code2, Zap, Sparkles, Database, Cloud, GitBranch, Network, Coffee, Braces, Atom, Server, Layers, BookOpen, CheckCircle2, Flame, Award, BrainCircuit };

const getHoverStyles = (iconColor: string) => {
    const styles: Record<string, { text: string, border: string, shadow: string, pathBg: string }> = {
        "text-orange-600": { text: "group-hover:text-orange-600", border: "hover:border-orange-500/30", shadow: "hover:shadow-orange-500/10", pathBg: "bg-orange-100 text-orange-700" },
        "text-blue-600": { text: "group-hover:text-blue-600", border: "hover:border-blue-500/30", shadow: "hover:shadow-blue-500/10", pathBg: "bg-blue-100 text-blue-700" },
        "text-pink-600": { text: "group-hover:text-pink-600", border: "hover:border-pink-500/30", shadow: "hover:shadow-pink-500/10", pathBg: "bg-pink-100 text-pink-700" },
        "text-indigo-600": { text: "group-hover:text-indigo-600", border: "hover:border-indigo-500/30", shadow: "hover:shadow-indigo-500/10", pathBg: "bg-indigo-100 text-indigo-700" },
        "text-yellow-600": { text: "group-hover:text-yellow-600", border: "hover:border-yellow-500/30", shadow: "hover:shadow-yellow-500/10", pathBg: "bg-yellow-100 text-yellow-700" },
        "text-cyan-600": { text: "group-hover:text-cyan-600", border: "hover:border-cyan-500/30", shadow: "hover:shadow-cyan-500/10", pathBg: "bg-cyan-100 text-cyan-700" },
        "text-emerald-600": { text: "group-hover:text-emerald-600", border: "hover:border-emerald-500/30", shadow: "hover:shadow-emerald-500/10", pathBg: "bg-emerald-100 text-emerald-700" },
        "text-violet-600": { text: "group-hover:text-violet-600", border: "hover:border-violet-500/30", shadow: "hover:shadow-violet-500/10", pathBg: "bg-violet-100 text-violet-700" },
    };
    
    return styles[iconColor] || { 
        text: "group-hover:text-indigo-600", 
        border: "hover:border-indigo-500/30", 
        shadow: "hover:shadow-indigo-500/10",
        pathBg: "bg-indigo-100 text-indigo-700"
    };
};

export function CoursesPage() {
    const [dynamicCourses, setDynamicCourses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [difficulty, setDifficulty] = useState("All Levels");
    const [error, setError] = useState<string | null>(null);

    const { isAuthenticated: isLoggedIn } = useAuth();
    const { learningData } = useUserContext();

    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                const response = await courseService.getAllCourses();
                const data = (response as any)?.data || response;
                setDynamicCourses(Array.isArray(data) ? data : []);
            } catch (err) {
                console.error('Failed to load dynamic courses:', err);
                // We don't set error here to still show static courses if API fails
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const staticCourses = getCourses();
    
    // Combine courses, avoiding duplicates if they have the same ID or slug
    // For now, just show both
    const allCourses = [...staticCourses, ...dynamicCourses];

    const filteredCourses = allCourses.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              (course.topics && course.topics.some((t: string) => t.toLowerCase().includes(searchTerm.toLowerCase())));
        const matchesDifficulty = difficulty === "All Levels" || (course.level && course.level.includes(difficulty));
        
        return matchesSearch && matchesDifficulty;
    });

    if (loading && allCourses.length === 0) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    const learningPaths = [
        { name: 'Java GnanaPath', icon: Coffee, color: 'text-orange-500', bg: 'bg-orange-100', border: 'border-orange-200', level: 'Beginner to Advanced', duration: '12 Weeks', courses: 8, projects: 5, progress: 30, themeClass: 'bg-orange-500' },
        { name: 'Full Stack GnanaPath', icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-100', border: 'border-yellow-200', level: 'Intermediate', duration: '16 Weeks', courses: 12, projects: 8, progress: 0, themeClass: 'bg-yellow-500' },
        { name: 'DSA GnanaPath', icon: Layers, color: 'text-pink-500', bg: 'bg-pink-100', border: 'border-pink-200', level: 'Beginner to Advanced', duration: '10 Weeks', courses: 6, projects: 30, progress: 65, themeClass: 'bg-pink-500' },
        { name: 'DevOps GnanaPath', icon: Server, color: 'text-violet-500', bg: 'bg-violet-100', border: 'border-violet-200', level: 'Advanced', duration: '8 Weeks', courses: 5, projects: 4, progress: 0, themeClass: 'bg-violet-500' }
    ];

    return (
        <SectionWrapper className="pt-32 pb-16 md:pt-40 md:pb-20 bg-gradient-to-b from-indigo-50/40 via-white to-slate-50/30">
            <div className="container-page">
                {/* Hero Section */}
                <div className="relative pt-4 pb-12 md:pt-8 md:pb-16 text-center">
                    {/* Background glowing orbs for visual depth */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-indigo-500/10 rounded-full blur-[80px] -z-10" />
                    <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] sm:w-[400px] sm:h-[400px] bg-violet-500/10 rounded-full blur-[80px] -z-10" />
                    <div className="absolute top-1/2 right-1/3 translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] sm:w-[400px] sm:h-[400px] bg-blue-500/10 rounded-full blur-[80px] -z-10" />
                    
                    {/* Meaningful Floating Elements */}
                    <div className="absolute top-10 left-10 hidden lg:flex w-14 h-14 bg-white rounded-2xl shadow-xl items-center justify-center -rotate-12 border border-slate-100 hover:rotate-0 hover:scale-110 transition-transform duration-300">
                        <Coffee className="w-7 h-7 text-orange-500" />
                    </div>
                    <div className="absolute bottom-20 left-20 hidden lg:flex w-12 h-12 bg-white rounded-2xl shadow-lg items-center justify-center rotate-12 border border-slate-100 hover:rotate-0 hover:scale-110 transition-transform duration-300">
                        <Atom className="w-6 h-6 text-cyan-500" />
                    </div>
                    <div className="absolute top-20 right-10 hidden lg:flex w-14 h-14 bg-white rounded-2xl shadow-xl items-center justify-center rotate-6 border border-slate-100 hover:rotate-0 hover:scale-110 transition-transform duration-300">
                        <Braces className="w-7 h-7 text-blue-500" />
                    </div>
                    <div className="absolute bottom-10 right-20 hidden lg:flex w-12 h-12 bg-white rounded-2xl shadow-lg items-center justify-center -rotate-6 border border-slate-100 hover:rotate-0 hover:scale-110 transition-transform duration-300">
                        <Layers className="w-6 h-6 text-pink-500" />
                    </div>

                    {/* Trust Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-slate-700 text-sm font-semibold mb-8 hover:border-indigo-200 hover:shadow-md transition-all cursor-default">
                        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-indigo-100 text-xs">🚀</span>
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">Gnanadhan AI</span>
                        <span className="text-slate-300">•</span>
                        <span>Interview Ready</span>
                        <span className="text-slate-300">•</span>
                        <span>Career Focused</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight mb-6 leading-tight">
                        Learn. Build. <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-500 relative">Get Hired.</span>
                    </h1>
                    
                    <p className="text-lg md:text-xl text-slate-500 max-w-3xl mx-auto mb-10 leading-relaxed">
                        Master Java, Python, React, DSA, System Design, and modern development skills through structured learning paths, hands-on projects, and AI-powered interview preparation.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
                        <Link href="/dashboard" className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-bold text-lg shadow-lg shadow-indigo-500/25 transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2">
                            Start Learning Free <ArrowRight className="w-5 h-5" />
                        </Link>
                        <button onClick={() => document.getElementById('roadmaps')?.scrollIntoView({ behavior: 'smooth' })} className="w-full sm:w-auto px-8 py-4 bg-white border-2 border-slate-200 hover:border-indigo-200 text-slate-700 hover:text-indigo-600 rounded-full font-bold text-lg transition-all hover:-translate-y-0.5">
                            Explore Roadmaps
                        </button>
                    </div>

                    <div className="max-w-2xl mx-auto relative group">
                        <div className="absolute inset-0 bg-indigo-500/10 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative flex items-center bg-white border border-slate-200 rounded-full shadow-sm hover:shadow-md hover:border-indigo-300 transition-all focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-500/20 p-2">
                            <div className="pl-4 pr-2 text-slate-400">
                                <Search className="w-5 h-5" />
                            </div>
                            <Input 
                                type="text"
                                placeholder="Search Java, React, DSA, DevOps, System Design..." 
                                className="border-0 shadow-none focus-visible:ring-0 focus-visible:border-0 text-[15px] py-3 px-2 h-auto"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            {/* Future AI Assistant integration in search */}
                            <button onClick={() => window.dispatchEvent(new CustomEvent('open-jnani-ai'))} className="hidden sm:flex items-center gap-1.5 px-4 py-2 mr-2 bg-violet-50 text-violet-700 hover:bg-violet-100 border border-violet-200 rounded-full font-bold text-xs transition-colors shrink-0">
                                <BrainCircuit className="w-3.5 h-3.5" /> AI Plan
                            </button>
                            <button onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })} className="hidden sm:flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-bold transition-colors">
                                Find Courses
                            </button>
                        </div>
                    </div>

                    {/* Trust Metrics */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-14">
                        {[
                            { value: "Free", label: "Learning" },
                            { value: "Career", label: "Focused" },
                            { value: "Hands-On", label: "Projects" },
                            { value: "Structured", label: "Roadmaps" },
                        ].map((stat, i) => (
                            <div key={i} className="flex flex-col items-center justify-center p-4 bg-white/60 backdrop-blur-sm border border-slate-200/60 rounded-2xl hover:bg-white hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                                <span className="text-2xl font-black text-slate-900 mb-1">{stat.value}</span>
                                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Continue Learning Section */}
                {isLoggedIn && searchTerm === "" && learningData?.enrolledCourses && learningData.enrolledCourses.length > 0 && (
                    <div className="mb-16 pt-8">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-2xl font-black text-slate-900 flex items-center gap-2">
                                <Zap className="w-6 h-6 text-amber-500" /> Continue Learning
                            </h3>
                            <Link href="/dashboard" className="text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors">View Dashboard</Link>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {learningData.enrolledCourses.slice(0, 1).map(course => {
                                const Icon = (iconMap[course.icon as keyof typeof iconMap] || Coffee) as React.ElementType;
                                return (
                                    <div key={course.id} className="group relative bg-white rounded-2xl p-6 border-2 border-indigo-100 hover:border-indigo-300 transition-all duration-300 shadow-sm hover:shadow-lg flex flex-col gap-5">
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-12 h-12 rounded-xl ${course.iconBg} flex items-center justify-center`}>
                                                    <Icon className={`w-6 h-6 ${course.iconColor}`} />
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-slate-900 line-clamp-1">{course.title}</h4>
                                                    <p className="text-xs font-semibold text-slate-500">Module: {course.title}</p>
                                                </div>
                                            </div>
                                            <span className="px-2.5 py-1 rounded-md bg-amber-50 text-amber-600 text-[10px] font-black uppercase tracking-wider flex items-center gap-1 border border-amber-100">
                                                <Flame className="w-3 h-3" /> {learningData.learningStreak.current} Day Streak
                                            </span>
                                        </div>
                                        
                                        <div>
                                            <div className="flex justify-between text-xs font-bold mb-2">
                                                <span className="text-indigo-600">{course.progress}% Completed</span>
                                                <span className="text-slate-500">Last accessed {course.lastAccessed}</span>
                                            </div>
                                            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                                                <div className="h-full bg-indigo-500 rounded-full transition-all duration-1000 ease-out" style={{ width: `${course.progress}%` }} />
                                            </div>
                                        </div>
                                        
                                        <Link href={`/courses/${course.slug}`} className="w-full py-2.5 bg-slate-900 hover:bg-indigo-600 text-white rounded-xl text-sm font-bold transition-colors flex items-center justify-center gap-2">
                                            Resume Course <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Learning Paths / Roadmaps Redesign */}
                <div id="roadmaps" className="mb-20 text-center relative z-10 pt-8 border-t border-slate-200/60">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-slate-600 text-sm font-bold mb-6">
                        <Sparkles className="w-4 h-4 text-indigo-500" />
                        Gnanadhan Learning Paths
                    </div>
                    <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-10 tracking-tight">Accelerate your career with <span className="text-indigo-600">GnanaPaths</span></h2>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-6xl mx-auto">
                        {learningPaths.map((path) => {
                            const Icon = path.icon;
                            const pathSlug = path.name.toLowerCase().replace(/ /g, '-');
                            return (
                                <Link href={`/paths/${pathSlug}`} key={path.name} className={`flex flex-col items-start gap-4 p-6 rounded-3xl bg-white border-2 border-slate-100 hover:${path.border} hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 group hover:-translate-y-1 w-full text-left relative overflow-hidden`}>
                                    {/* Progress Bar Placeholder */}
                                    {path.progress > 0 && (
                                        <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-50">
                                            <div className={`h-full ${path.themeClass} transition-all duration-1000 ease-out`} style={{ width: `${path.progress}%` }} />
                                        </div>
                                    )}
                                    <div className="flex items-center justify-between w-full mt-1">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-14 h-14 rounded-2xl ${path.bg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ease-out shrink-0`}>
                                                <Icon className={`w-7 h-7 ${path.color}`} />
                                            </div>
                                            <div>
                                                <span className="font-black text-lg text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1">{path.name}</span>
                                                <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mt-1">
                                                    {path.level} <span className="w-1 h-1 rounded-full bg-slate-300" /> {path.duration}
                                                </span>
                                            </div>
                                        </div>
                                        {/* Achievement/Badge placeholder */}
                                        {path.progress === 100 && (
                                            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600" title="Path Completed">
                                                <Award className="w-5 h-5" />
                                            </div>
                                        )}
                                    </div>
                                    
                                    <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-600 bg-slate-50 w-full p-3 rounded-xl border border-slate-100 mt-2">
                                        <div className="flex items-center gap-1.5"><BookOpen className="w-4 h-4 text-slate-400" /> {path.courses} Courses</div>
                                        <div className="w-1 h-1 rounded-full bg-slate-300" />
                                        <div className="flex items-center gap-1.5"><GitBranch className="w-4 h-4 text-slate-400" /> {path.projects} Projects</div>
                                    </div>
                                    
                                    <div className="w-full flex items-center justify-between mt-auto pt-2">
                                        <span className="text-sm font-bold text-slate-500 group-hover:text-indigo-600 transition-colors">
                                            {path.progress > 0 && path.progress < 100 ? "Continue Path" : path.progress === 100 ? "Review Path" : "Start Path"}
                                        </span>
                                        <div className="flex items-center gap-3">
                                            {path.progress > 0 && <span className="text-xs font-bold text-slate-400">{path.progress}% Completed</span>}
                                            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-1.5 transition-all duration-300" />
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>

                {/* Category Filters */}
                <div id="catalog" className="mb-12">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-2xl font-black text-slate-900">Course Catalog</h3>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                        <button 
                            onClick={() => setSearchTerm("")}
                            className={`px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 ${searchTerm === "" ? "bg-indigo-600 text-white shadow-md shadow-indigo-200 scale-105" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900"}`}
                        >
                            All Courses
                        </button>
                        {['Java', 'Python', 'React', 'DSA', 'System Design', 'DevOps'].map(topic => (
                            <button 
                                key={topic}
                                onClick={() => setSearchTerm(topic)}
                                className={`px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 ${searchTerm.toLowerCase() === topic.toLowerCase() ? "bg-indigo-600 text-white shadow-md shadow-indigo-200 scale-105" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900"}`}
                            >
                                {topic}
                            </button>
                        ))}
                    </div>
                    
                    {/* Difficulty Filters */}
                    <div className="flex flex-wrap items-center gap-2">
                        {['All Levels', 'Beginner', 'Intermediate', 'Advanced'].map(level => (
                            <button 
                                key={level}
                                onClick={() => setDifficulty(level)}
                                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ${difficulty === level ? "bg-slate-800 text-white" : "bg-transparent text-slate-500 border border-transparent hover:bg-slate-200/50 hover:text-slate-700"}`}
                            >
                                {level}
                            </button>
                        ))}
                    </div>
                </div>

                <StaggerContainer
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    staggerDelay={0.05}
                >
                    {filteredCourses.length > 0 ? filteredCourses.map((course: any, index: number) => {
                        // Check if it's a static course or dynamic course
                        const staticCourse = staticCourses.find(c => c.id === course.id);
                        const isStatic = !!staticCourse;
                        
                        const IconComponent = isStatic ? iconMap[course.icon] : Code2;
                        const slug = course.slug || course.id;
                        const color = course.color || "from-indigo-500/10 to-blue-500/10";
                        const iconBg = course.iconBg || "bg-indigo-100";
                        const iconColor = course.iconColor || "text-indigo-600";
                        const level = course.level || "Intermediate";
                        const topics = course.topics || [];
                        const hoverStyles = getHoverStyles(iconColor);
                        
                        // Deterministic mock metadata based on string lengths to avoid hydration mismatches
                        const lessons = course.lessons || (course.id.length * 2 + 10);
                        const projects = course.projects || (course.id.length % 5 + 2);
                        const hasCertificate = true;

                        return (
                            <StaggerItem key={course.id || index}>
                                <div className="relative group/wrapper h-full">
                                    <Link href={`/courses/${slug}`} className="block h-full">
                                        <div className={`group relative bg-white rounded-2xl p-8 border border-slate-200/60 transition-all duration-300 ease-out shadow-sm hover:shadow-2xl hover:-translate-y-1 h-full flex flex-col ${hoverStyles.border} ${hoverStyles.shadow}`}>
                                            <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${color} opacity-0 group-hover:opacity-40 transition-opacity duration-300 ease-out z-0`} />
                                            
                                            <div className="relative z-10 flex flex-col h-full">
                                                <div className="flex items-start justify-between mb-6">
                                                    <div className={`w-14 h-14 rounded-2xl ${iconBg} flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-300 ease-out`}>
                                                        {IconComponent && <IconComponent className={`w-7 h-7 ${iconColor}`} />}
                                                    </div>
                                                    <div className="flex flex-col items-end gap-2 relative z-20">
                                                        {/* GnanaPath alignment tag */}
                                                        <span className={`px-3 py-1 rounded-full ${hoverStyles.pathBg} text-[10px] font-black uppercase tracking-wider shadow-sm`}>
                                                            GnanaPath
                                                        </span>
                                                        
                                                        {/* AI Assistant integration */}
                                                        <button 
                                                            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 text-white rounded-full text-[10px] font-bold shadow-sm hover:bg-indigo-700 hover:scale-105 transition-all opacity-0 group-hover:opacity-100"
                                                            onClick={(e) => {
                                                                e.preventDefault(); 
                                                                window.dispatchEvent(new CustomEvent('open-jnani-ai'));
                                                            }}
                                                        >
                                                            <BrainCircuit className="w-3.5 h-3.5" /> Ask AI
                                                        </button>
                                                    </div>
                                                </div>

                                                <h3 className={`text-2xl font-bold text-slate-900 mb-3 transition-colors duration-300 ${hoverStyles.text}`}>
                                                    {course.title}
                                                </h3>
                                                
                                                {/* Enhanced Metadata */}
                                                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-4 text-xs font-semibold text-slate-500">
                                                    <div className="flex items-center gap-1">
                                                        <BookOpen className="w-3.5 h-3.5" />
                                                        {lessons} Lessons
                                                    </div>
                                                    <div className="w-1 h-1 rounded-full bg-slate-300" />
                                                    <div className="flex items-center gap-1">
                                                        <GitBranch className="w-3.5 h-3.5" />
                                                        {projects} Projects
                                                    </div>
                                                    <div className="w-1 h-1 rounded-full bg-slate-300" />
                                                    <div className="flex items-center gap-1">
                                                        <Zap className="w-3.5 h-3.5" />
                                                        {level.split(' ')[0]}
                                                    </div>
                                                </div>
                                                
                                                <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-grow line-clamp-2">
                                                    {course.description}
                                                </p>

                                                {topics.length > 0 && (
                                                    <div className="flex flex-wrap gap-2 mb-6">
                                                        {topics.slice(0, 3).map((topic: string) => (
                                                            <span key={topic} className="px-2.5 py-1 rounded-md bg-slate-100 text-[11px] font-semibold text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-500 transition-colors duration-300">
                                                                {topic}
                                                            </span>
                                                        ))}
                                                        {topics.length > 3 && (
                                                            <span className="text-[11px] text-slate-400 font-medium self-center">
                                                                +{topics.length - 3} more
                                                            </span>
                                                        )}
                                                    </div>
                                                )}

                                                <div className="pt-6 border-t border-slate-100 flex items-center justify-between mt-auto group-hover:border-slate-200 transition-colors duration-300">
                                                    <div className={`flex items-center gap-2 font-bold text-sm text-slate-500 transition-colors duration-300 ${hoverStyles.text}`}>
                                                        <span>View Course</span>
                                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300 ease-out" />
                                                    </div>
                                                    <div className="flex items-center gap-1 text-[11px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-sm border border-emerald-100">
                                                        <CheckCircle2 className="w-3 h-3" /> Certificate
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            </StaggerItem>
                        );
                    }) : (
                        <div className="col-span-full py-20 text-center">
                            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Search className="w-8 h-8 text-slate-400" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">No courses found</h3>
                            <p className="text-slate-500">We couldn't find any courses matching "{searchTerm}" {difficulty !== 'All Levels' && `for ${difficulty} level`}</p>
                            <button 
                                onClick={() => { setSearchTerm(''); setDifficulty('All Levels'); }}
                                className="mt-4 px-6 py-2 bg-slate-900 text-white rounded-full text-sm font-bold hover:bg-indigo-600 transition-colors"
                            >
                                Clear Filters
                            </button>
                        </div>
                    )}
                </StaggerContainer>
            </div>
        </SectionWrapper>
    );
}
