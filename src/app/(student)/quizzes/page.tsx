import { Suspense } from "react";
import { getCourses } from "@/shared/api/catalog";
import { QuizLibrary } from "@/features/quizzes/QuizLibrary";

export const metadata = { title: "Quizzes" };

export default async function QuizzesPage() {
  const courses = await getCourses()
    .then(({ available }) => available.map(({ title, slug }) => ({ title, slug })))
    .catch(() => []);
  return <Suspense fallback={null}><QuizLibrary courses={courses} /></Suspense>;
}
