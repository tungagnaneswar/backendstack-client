"use client";

import Link from "next/link";
import { useEffect } from "react";
import { rememberLesson } from "@/shared/hooks/useReadingBookmark";
import { accountRequest, useLearning } from "@/shared/context/LearningContext";

export function LessonFeedback({ course, lesson, title }: { course: string; lesson: string; title: string }) {
  const { store } = useLearning();
  const account = store.account;

  useEffect(() => {
    if (!account) return;
    // A visit is an engagement signal. It never marks a lesson complete.
    let timer: number | undefined;
    const schedule = () => {
      window.clearTimeout(timer);
      if (document.visibilityState !== "visible") return;
      timer = window.setTimeout(() => {
        document.removeEventListener("visibilitychange", schedule);
        rememberLesson(account, course, lesson);
        void accountRequest(account, "/lessons/visit", "POST", { course, lesson }).catch(() => {});
      }, 5000);
    };
    document.addEventListener("visibilitychange", schedule);
    schedule();
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [account, course, lesson]);

  return (
    <div className="my-7 rounded-xl border bg-card p-4 text-sm text-muted-foreground">
      Something unclear?{" "}
      <Link href={{ pathname: "/contact", query: { lesson: title }, hash: "enquiry" }} className="font-semibold text-primary underline">
        Contact us
      </Link>{" "}
      with the section and what you expected.
    </div>
  );
}
