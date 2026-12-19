"use client";

import { SectionWrapper } from "@/shared/ui/motion-wrapper";
import { SectionHeader } from "@/shared/ui/section-header";
import { Button } from "@/shared/ui/button";
import { Badge } from "@/shared/ui/badge";
import { BookOpen, ArrowRight, Clock, User, Tag } from "lucide-react";
import Link from "next/link";
import type { Course } from "@/data/content/courses";

type LessonCard = Pick<Course, "slug" | "title" | "description" | "category" | "readTime" | "author"> & { courseSlug: string };

export function LearningSection({ lessons }: { lessons: LessonCard[] }) {

  return (
    <SectionWrapper id="learn" className="section-padding bg-card/30">
      <div className="container-page">
        <SectionHeader
          badge="Start Learning"
          title="Master the skills for your"
          gradientText="future career"
          subtitle="Free, high-quality learning resources designed to help you land your dream job."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {lessons.map((lesson) => (
            <div
              key={lesson.courseSlug + "/" + lesson.slug}
              className="group relative bg-card rounded-[var(--card-radius-lg)] p-8 border border-border shadow-lg shadow-primary/15 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1 hover:border-primary/40 transition-all duration-500 flex flex-col h-full"
            >
              <div className="mb-6">
                <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-0 mb-4 px-3 py-1 text-[12px] font-semibold">
                  <Tag className="w-3 h-3 mr-1.5" />
                  {lesson.category}
                </Badge>
                <h3 className="text-xl font-bold text-card-foreground mb-3 group-hover:text-primary transition-colors">
                  {lesson.title}
                </h3>
                <p className="text-[14px] text-muted-foreground leading-relaxed line-clamp-3">
                  {lesson.description}
                </p>
              </div>

              <div className="mt-auto space-y-6">
                <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-[13px] text-muted-foreground font-medium">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {lesson.readTime}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" />
                    {lesson.author}
                  </div>
                </div>

                <Link href={"/courses/" + lesson.courseSlug + "/" + lesson.slug}>
                  <Button
                    className="w-full h-12 rounded-2xl text-[15px] font-bold bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground border border-primary/30 hover:border-primary transition-all duration-300"
                  >
                    Start Learning
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}

          {/* Placeholder for more content */}
          <div className="group relative bg-gradient-to-br from-indigo-600 to-violet-700 rounded-[var(--card-radius-lg)] p-8 text-white shadow-xl shadow-primary/25 flex flex-col justify-center items-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">More Courses Coming Soon</h3>
            <p className="text-indigo-100/80 text-[14px] leading-relaxed mb-8">
              We&apos;re constantly adding new content to help you excel in your studies and career.
            </p>
            <Link href="/contact" className="w-full">
              <Button
                variant="secondary"
                className="w-full h-12 rounded-2xl text-[15px] font-bold bg-white text-indigo-600 hover:bg-indigo-50 border-0"
              >
                Request a Topic
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
