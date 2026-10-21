"use client";

import Link from "next/link";
import { BookOpen, Check, ChevronRight, Zap } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { useProgress } from "@/shared/hooks/useProgress";
import type { LessonListItem } from "@/shared/types/content";

interface CourseCompletionProps {
  courseSlug: string;
  lessonSlug: string;
  nextLesson: LessonListItem | null;
}

/**
 * End-of-lesson card — shows completion status and XP claim button.
 */
export function CourseCompletion({
  courseSlug,
  lessonSlug,
  nextLesson,
}: CourseCompletionProps) {
  const { completeLesson, isLessonCompleted } = useProgress();
  const isCompleted = isLessonCompleted(courseSlug, lessonSlug);

  return (
    <div className="mt-20 p-10 rounded-[2.5rem] border border-border bg-gradient-to-br from-indigo-50/50 via-white to-white dark:from-card dark:via-card dark:to-card text-center relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16" />

      <div className="relative z-10">
        <div
          className={`w-16 h-16 rounded-2xl ${
            isCompleted
              ? "bg-emerald-500"
              : "bg-gradient-to-br from-teal-600 to-emerald-600"
          } flex items-center justify-center mx-auto mb-6 shadow-xl shadow-primary/25`}
        >
          {isCompleted ? (
            <Check className="w-8 h-8 text-white" />
          ) : (
            <BookOpen className="w-8 h-8 text-white" />
          )}
        </div>

        <h3 className="text-2xl font-black text-slate-900 dark:text-foreground mb-3 tracking-tight">
          {isCompleted ? "Lesson Mastered! 🏆" : "You made it to the end! 🎉"}
        </h3>

        <p className="text-[16px] text-slate-500 dark:text-muted-foreground max-w-md mx-auto leading-relaxed mb-8">
          {isCompleted
            ? "You've already earned 50 XP for this lesson. Great job staying consistent!"
            : "Mastered the concepts? Click below to claim your 50 XP and update your Gnan Score."}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {!isCompleted ? (
            <Button
              onClick={() => completeLesson(courseSlug, lessonSlug)}
              className="w-full sm:w-auto px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl font-bold text-[15px] shadow-lg shadow-primary/25 transition-all hover:-translate-y-1"
            >
              <Zap className="w-4 h-4 mr-2 fill-current" />
              Complete Lesson & Claim XP
            </Button>
          ) : nextLesson ? (
            <Link
              href={`/courses/${courseSlug}/${nextLesson.slug}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground text-[15px] font-bold rounded-2xl hover:bg-primary/90 transition-all duration-300 shadow-md hover:-translate-y-1"
            >
              Next Lesson: {nextLesson.title.split("–")[0]}
              <ChevronRight className="w-4 h-4" />
            </Link>
          ) : (
            <Link
              href={`/courses/${courseSlug}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground text-[15px] font-bold rounded-2xl hover:bg-primary/90 transition-all duration-300 shadow-md hover:-translate-y-1"
            >
              Back to course overview
              <ChevronRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

