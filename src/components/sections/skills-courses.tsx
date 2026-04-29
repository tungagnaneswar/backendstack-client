"use client";

import {
    SectionWrapper,
    StaggerContainer,
    StaggerItem,
} from "@/components/ui/motion-wrapper";
import {
    Code2,
    Zap,
    Sparkles,
    Database,
    Cloud,
    GitBranch,
    Network,
    ArrowRight,
    Coffee,
    Braces,
    Atom,
    Server,
    Layers,
} from "lucide-react";
import Link from "next/link";
import { getCourses } from "@/content/courses";

// Map icon names to actual icon components
const iconMap: Record<string, any> = {
    Code2,
    Zap,
    Sparkles,
    Database,
    Cloud,
    GitBranch,
    Network,
    Coffee,
    Braces,
    Atom,
    Server,
    Layers,
};

export function SkillsCoursesSection() {
    const courses = getCourses();

    return (
        <SectionWrapper className="py-24 lg:py-32 bg-gradient-to-b from-white via-slate-50/30 to-white relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[500px] h-[500px] bg-indigo-50/50 rounded-full blur-3xl opacity-50" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[500px] h-[500px] bg-violet-50/50 rounded-full blur-3xl opacity-50" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
                    <p className="text-[13px] font-bold text-indigo-500 uppercase tracking-widest mb-3">
                        Learn & Grow
                    </p>
                    <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 tracking-tight mb-4">
                        Master the skills for your{" "}
                        <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                            future career
                        </span>
                    </h2>
                    <p className="text-[16px] text-slate-500 leading-relaxed">
                        Learn in-demand programming skills with our comprehensive courses. From fundamentals to advanced topics,
                        designed to accelerate your career growth.
                    </p>
                </div>

                {/* Course Cards Grid */}
                <StaggerContainer
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                    staggerDelay={0.1}
                >
                    {courses.map((course) => {
                        const IconComponent = iconMap[course.icon];

                        return (
                            <StaggerItem key={course.id}>
                                <Link href={`/learn/${course.slug}`}>
                                    <div
                                        className={`group relative rounded-2xl border ${course.borderColor} bg-white p-6 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 overflow-hidden h-full flex flex-col cursor-pointer`}
                                    >
                                        {/* Subtle gradient background on hover */}
                                        <div
                                            className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${course.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                                        />

                                        {/* Border gradient on hover */}
                                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-400/0 to-violet-400/0 group-hover:from-indigo-400/10 group-hover:to-violet-400/10 transition-all duration-500 pointer-events-none" />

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
                                                <div className="px-2.5 py-1 rounded-lg bg-slate-100 group-hover:bg-indigo-100 transition-colors text-[11px] font-semibold text-slate-600 group-hover:text-indigo-600">
                                                    {course.level.split(" ")[0]}
                                                </div>
                                            </div>

                                            {/* Title and Description */}
                                            <div className="mb-6">
                                                <h3 className="text-base font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                                                    {course.title}
                                                </h3>
                                                <p className="text-[13px] text-slate-500 leading-relaxed line-clamp-2 group-hover:text-slate-600 transition-colors">
                                                    {course.description}
                                                </p>
                                            </div>

                                            {/* Topics */}
                                            <div className="mb-6">
                                                <p className="text-[11px] font-semibold text-slate-400 mb-2 uppercase tracking-wider">
                                                    Topics
                                                </p>
                                                <div className="flex flex-wrap gap-2">
                                                    {course.topics.slice(0, 2).map((topic) => (
                                                        <span
                                                            key={topic}
                                                            className="inline-block px-2 py-1 rounded-md bg-slate-100/50 group-hover:bg-indigo-100/50 text-[11px] font-medium text-slate-600 group-hover:text-indigo-600 transition-colors"
                                                        >
                                                            {topic}
                                                        </span>
                                                    ))}
                                                    {course.topics.length > 2 && (
                                                        <span className="inline-block px-2 py-1 text-[11px] font-medium text-slate-400">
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

                {/* CTA Section */}
                <div className="mt-16 lg:mt-20 text-center">
                    <p className="text-slate-600 mb-4">
                        Want to learn more or explore other topics?
                    </p>
                    <Link href="/contact">
                        <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-300 hover:scale-105">
                            Get in Touch
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </Link>
                </div>
            </div>
        </SectionWrapper>
    );
}
