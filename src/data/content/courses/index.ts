import { javaOverviewLesson } from "./java";
import { javaBasicsCourses } from "./java-basics";
import { javaOopCourses } from "./java-oop";
import { javaOopCourses2 } from "./java-oop-2";
import { systemDesignLessons } from "./system-design";
import { pythonLessons } from "./python";
import { databasesCourses } from "./databases";
import { reactLessons } from "./react";

export type CourseSection = {
  id: string;
  title: string;
  content: string;
};

export type Course = {
  slug: string;
  title: string;
  description: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  keywords: string[];
  sections: CourseSection[];
};

// All lessons across tracks (single registry)
const lessons: Course[] = [
  javaOverviewLesson as Course,
  ...javaBasicsCourses,
  ...javaOopCourses,
  ...javaOopCourses2,
  ...systemDesignLessons,
  ...pythonLessons,
  ...databasesCourses,
  ...reactLessons,
];

const courseSlugByCategory: Record<string, string> = {
  "Java Programming": "java",
  "System Design": "system-design",
  "Python Development": "python",
  "Databases & SQL": "databases",
  "React & Frontend": "react",
};

export function getCourseSlugForCourse(course: Course): string {
  return courseSlugByCategory[course.category] ?? course.slug;
}

export function getCourseHref(course: Course): string {
  const courseSlug = getCourseSlugForCourse(course);
  return `/courses/${courseSlug}/${course.slug}`;
}

export function getCourseBySlug(slug: string): Course | undefined {
  return lessons.find((c) => c.slug === slug);
}

export function getCourseByCourseAndSlug(courseSlug: string, slug: string): Course | undefined {
  return lessons.find(
    (course) => getCourseSlugForCourse(course) === courseSlug && course.slug === slug
  );
}

export function getAllCourses(): Course[] {
  return lessons;
}

export function getCoursesByCategory(category: string): Course[] {
  return lessons.filter(
    (c) => c.category.toLowerCase() === category.toLowerCase()
  );
}
