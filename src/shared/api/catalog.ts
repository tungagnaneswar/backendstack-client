import "server-only";
import { notFound } from "next/navigation";
import type { Course } from "@/data/content/courses";
import type { Article, ArticleSummary } from "@/features/articles/types";
import type { DeveloperResource } from "@/features/resources/types";
import type { Exercise } from "@/features/practice/exercises";
import type { ProblemDetails, ProblemSummary, PracticeTrack } from "@/features/practice/catalog";

const origin = (process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:5000").replace(/\/+$/, "");
const api = origin.endsWith("/api") ? origin : origin + "/api";

// Fetch from the Java Spring Boot API at request time. Identical reads in metadata and the page are memoized by Next.
async function read<T>(path: string): Promise<T> {
  const response = await fetch(api + "/" + path, { cache: "no-store" });
  if (response.status === 404) notFound();
  if (!response.ok) throw new Error("Content service unavailable (" + response.status + ")");
  const result = await response.json();
  if (!result.success) throw new Error("Invalid content response");
  return result.data;
}

export type CourseTrack = {
  id: string;
  slug: string;
  title: string;
  description: string;
  level: string;
  icon: string | null;
  topics: string[];
  lessons: Pick<Course, "slug" | "title" | "description" | "readTime">[];
};

export async function getCourses() {
  const courses = await read<CourseTrack[]>("catalog/courses");
  const secondary = new Set(["react", "javascript"]);
  const available = courses.filter(course => course.lessons.length);
  const backend = available.filter(course => !secondary.has(course.slug));
  return { courses, backend, available: [...backend, ...available.filter(course => secondary.has(course.slug))] };
}

export async function getCourse(slug: string) {
  return (await getCourses()).courses.find(course => course.slug === slug) ?? notFound();
}

const segment = encodeURIComponent;
export const getLesson = (course: string, slug: string) =>
  read<Course>("catalog/courses/" + segment(course) + "/" + segment(slug));
export const getTracks = () => read<PracticeTrack[]>("catalog/tracks");
export const getProblems = (track?: string) =>
  read<ProblemSummary[]>("catalog/practice" + (track ? "?track=" + segment(track) : ""));
export const getProblem = (track: string, id: string) =>
  read<{ problem: ProblemDetails; exercise: Exercise; siblings?: Pick<ProblemSummary, "id" | "title">[] }>(
    "catalog/practice/" + segment(track) + "/" + segment(id));
export const getArticles = () => read<(ArticleSummary & Pick<Article, "author" | "publishedAt">)[]>("catalog/articles");
export const getArticle = (slug: string) => read<Article>("catalog/articles/" + segment(slug));
export const getResources = () => read<DeveloperResource[]>("catalog/resources");
export const getQuestions = () =>
  read<Record<string, { q: string; a: string; example: string }[]>>("catalog/interview-questions");

export type Plan = {
  id: string;
  display_name: string;
  description: string | null;
  name?: string;
  price_inr: number | string;
  duration_days: number;
  features: string[];
};
export const getPlans = () => read<Plan[]>("payments/plans");

export type VoicePrompt = {
  id: string;
  category: string;
  question: string;
  expectedKeyPoints: string[];
  suggestedAnswer: string;
};
export const getVoicePrompts = () => read<VoicePrompt[]>("catalog/voice-questions");
