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
        <SectionWrapper className="section-padding bg-background relative">
            <div className="container-page relative">
                <SectionHeader
                    badge="Hands-on Curriculum"
                    title="Core Curriculum &"
                    gradientText="Technical Specializations"
                    subtitle="Structured modules designed for real-world production engineering — from Core Java and Algorithms to Large-Scale System Design and Distributed Databases."
                />

                {/* Course Cards Grid */}
                <StaggerContainer
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                    staggerDelay={0.06}
                >
                    {courses.map((course) => {
                        const IconComponent = iconMap[course.icon];

                        return (
                            <StaggerItem key={course.id}>
                                <Link href={`/courses/${course.slug}`}>
                                    <div
                                        className="group relative card-interactive p-6 hover:shadow-md hover:border-primary/40 overflow-hidden h-full flex flex-col cursor-pointer"
                                    >
                                        <div className="relative">
                                            {/* Icon and Header */}
                                            <div className="flex items-start justify-between mb-5">
                                                <div
                                                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${course.iconBg} shadow-xs transition-transform duration-200 group-hover:scale-105`}
                                                >
                                                    {IconComponent && (
                                                        <IconComponent
                                                             className={`w-5 h-5 ${course.iconColor}`}
                                                        />
                                                    )}
                                                </div>
                                                <div className="px-2.5 py-1 rounded-md bg-secondary text-[11px] font-semibold text-secondary-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                                    {course.level.split(" ")[0]}
                                                </div>
                                            </div>

                                            {/* Title and Description */}
                                            <div className="mb-5">
                                                <h3 className="text-base font-bold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                                                    {course.title}
                                                </h3>
                                                <p className="text-[13px] text-muted-foreground leading-relaxed line-clamp-2">
                                                    {course.description}
                                                </p>
                                            </div>

                                            {/* Topics */}
                                            <div className="mb-6">
                                                <p className="text-[11px] font-semibold text-muted-foreground mb-2 uppercase tracking-wider">
                                                    Topics
                                                </p>
                                                <div className="flex flex-wrap gap-1.5">
                                                    {course.topics.slice(0, 2).map((topic) => (
                                                        <span
                                                            key={topic}
                                                            className="inline-block px-2 py-0.5 rounded-md bg-secondary text-[11px] font-medium text-secondary-foreground"
                                                        >
                                                            {topic}
                                                        </span>
                                                    ))}
                                                    {course.topics.length > 2 && (
                                                        <span className="inline-block px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                                                            +{course.topics.length - 2} more
                                                        </span>
                                                    )}
                                                </div>
                                            </div>

                                            {/* CTA Button */}
                                            <div className="flex items-center gap-1.5 text-primary font-semibold text-[13px] mt-auto">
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

