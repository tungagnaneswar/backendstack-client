"use client";

import { SectionWrapper, StaggerContainer, StaggerItem } from "@/shared/ui/motion-wrapper";
import { SectionHeader } from "@/shared/ui/section-header";
import { Code2, Zap, Sparkles, Database, Cloud, GitBranch, Network, ArrowRight, Coffee, Braces, Atom, Server, Layers } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { getCourses } from "@/data/content/courses/course-catalog";

// Map icon names to actual icon components
const iconMap: Record<string, LucideIcon> = { Code2, Zap, Sparkles, Database, Cloud, GitBranch, Network, Coffee, Braces, Atom, Server, Layers, };

export function SkillsCoursesSection() {
    const courses = getCourses();

    return (
        <SectionWrapper className="section-padding bg-gradient-to-b from-background via-card/20 to-background relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[500px] h-[500px] bg-indigo-50/50 rounded-full blur-3xl opacity-50" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[500px] h-[500px] bg-violet-50/50 rounded-full blur-3xl opacity-50" />

            <div className="container-page relative">
                <SectionHeader
                    badge="Learn & Grow"
                    title="Master the skills for your"
                    gradientText="future career"
                    subtitle="Learn in-demand programming skills with our comprehensive courses. From fundamentals to advanced topics, designed to accelerate your career growth."
                />

                {/* Course Cards Grid */}
                <StaggerContainer
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                    staggerDelay={0.1}
                >
                    {courses.map((course) => {
                        const IconComponent = iconMap[course.icon];

                        return (
                            <StaggerItem key={course.id}>
                                <Link href={`/courses/${course.slug}`}>
                                    <div
                                        className="group relative card-interactive p-6 hover:shadow-2xl hover:shadow-indigo-500/10 overflow-hidden h-full flex flex-col cursor-pointer"
                                    >
                                        {/* Subtle gradient background on hover */}
                                        <div
                                            className={`absolute inset-0 rounded-[var(--card-radius-lg)] bg-gradient-to-br ${course.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                                        />

                                        <div className="relative">
                                            {/* Icon and Header */}
                                            <div className="flex items-start justify-between mb-6">
                                                <div
                                                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${course.iconBg} shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:shadow-md`}
                                                >
                                                    {IconComponent && (
                                                        <IconComponent
                                                            className={`w-5 h-5 ${course.iconColor}`}
                                                        />
                                                    )}
                                                </div>
                                                <div className="px-2.5 py-1 rounded-lg bg-secondary group-hover:bg-primary/20 transition-colors text-[11px] font-semibold text-secondary-foreground group-hover:text-primary">
                                                    {course.level.split(" ")[0]}
                                                </div>
                                            </div>

                                            {/* Title and Description */}
                                            <div className="mb-6">
                                                <h3 className="text-base font-bold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                                                    {course.title}
                                                </h3>
                                                <p className="text-[13px] text-muted-foreground leading-relaxed line-clamp-2 group-hover:text-foreground/80 transition-colors">
                                                    {course.description}
                                                </p>
                                            </div>

                                            {/* Topics */}
                                            <div className="mb-6">
                                                <p className="text-[11px] font-semibold text-muted-foreground mb-2 uppercase tracking-wider">
                                                    Topics
                                                </p>
                                                <div className="flex flex-wrap gap-2">
                                                    {course.topics.slice(0, 2).map((topic) => (
                                                        <span
                                                            key={topic}
                                                            className="inline-block px-2 py-1 rounded-md bg-secondary/60 group-hover:bg-primary/15 text-[11px] font-medium text-secondary-foreground group-hover:text-primary transition-colors"
                                                        >
                                                            {topic}
                                                        </span>
                                                    ))}
                                                    {course.topics.length > 2 && (
                                                        <span className="inline-block px-2 py-1 text-[11px] font-medium text-muted-foreground">
                                                            +{course.topics.length - 2} more
                                                        </span>
                                                    )}
                                                </div>
                                            </div>

                                            {/* CTA Button */}
                                            <div className="flex items-center gap-2 text-indigo-600 group-hover:text-indigo-700 transition-colors font-semibold text-[13px]">
                                                <span>Start Learning</span>
                                                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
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

