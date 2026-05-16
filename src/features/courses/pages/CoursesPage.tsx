'use client';

import { useState, useEffect } from 'react';
import { courseService } from '../services/courseService';
import { getCourses, Course as StaticCourse } from '@/data/content/courses/course-catalog';
import { SectionHeader } from '@/shared/ui/section-header';
import { StaggerContainer, StaggerItem, SectionWrapper } from '@/shared/ui/motion-wrapper';
import { Code2, Zap, Sparkles, Database, Cloud, GitBranch, Network, ArrowRight, Coffee, Braces, Atom, Server, Layers } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from 'next/link';

// Map icon names to actual icon components
const iconMap: Record<string, LucideIcon> = { Code2, Zap, Sparkles, Database, Cloud, GitBranch, Network, Coffee, Braces, Atom, Server, Layers, };

export function CoursesPage() {
    const [dynamicCourses, setDynamicCourses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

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

    if (loading && allCourses.length === 0) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <SectionWrapper className="py-16 bg-slate-50/30">
            <div className="container-page">
                <SectionHeader
                    badge="Explore Courses"
                    title="Unlock Your"
                    gradientText="Potential"
                    subtitle="Discover our wide range of courses designed to take you from beginner to expert in the most in-demand technologies."
                />

                <StaggerContainer
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12"
                    staggerDelay={0.05}
                >
                    {allCourses.map((course: any, index: number) => {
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

                        return (
                            <StaggerItem key={course.id || index}>
                                <Link href={`/courses/${slug}`}>
                                    <div className="group relative bg-white rounded-2xl p-8 border border-slate-200/60 hover:border-indigo-500/30 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 h-full flex flex-col">
                                        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                                        
                                        <div className="relative z-10 flex flex-col h-full">
                                            <div className="flex items-start justify-between mb-6">
                                                <div className={`w-14 h-14 rounded-2xl ${iconBg} flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                                                    {IconComponent && <IconComponent className={`w-7 h-7 ${iconColor}`} />}
                                                </div>
                                                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wider group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
                                                    {level.split(' ')[0]}
                                                </span>
                                            </div>

                                            <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                                                {course.title}
                                            </h3>
                                            
                                            <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                                                {course.description}
                                            </p>

                                            {topics.length > 0 && (
                                                <div className="flex flex-wrap gap-2 mb-8">
                                                    {topics.slice(0, 3).map((topic: string) => (
                                                        <span key={topic} className="px-2.5 py-1 rounded-md bg-slate-100 text-[11px] font-semibold text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-500 transition-colors">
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

                                            <div className="pt-6 border-t border-slate-100 flex items-center justify-between mt-auto">
                                                <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm">
                                                    <span>View Course</span>
                                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                                </div>
                                                <div className="text-[11px] font-medium text-slate-400">
                                                    {isStatic ? "Curriculum" : "External"}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </StaggerItem>
                        );
                    })}
                </StaggerContainer>
            </div>
        </SectionWrapper>
    );
}
