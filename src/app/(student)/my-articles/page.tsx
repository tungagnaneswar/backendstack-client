import { getCourses } from "@/shared/api/catalog";
import { CompletedLessons } from "@/features/courses/pages/CompletedLessons";

export default async function Page() {
  const { available } = await getCourses();
  const lessons = available.flatMap(course => course.lessons.map(lesson => [
    course.slug + "/" + lesson.slug,
    { ...lesson, course: { slug: course.slug, title: course.title } },
  ] as const));
  return <CompletedLessons lessons={Object.fromEntries(lessons)} />;
}
