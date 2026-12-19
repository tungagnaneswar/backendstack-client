import { gettingStarted, modernJava, backendJava } from "./java/backend";
import { javaOverviewLesson } from "./java/java";
import { javaBasicsCourses } from "./java/java-basics";
import { javaOopCourses } from "./java/java-oop";
import { javaOopCourses2 } from "./java/java-oop-2";
import { javaAdvancedCourses } from "./java/java-advanced";
import { systemDesignLessons } from "./systemdesign/system-design";
import { pythonLessons } from "./python/python";
import { databasesCourses } from "./database/databases";
import { reactLessons } from "./frontend-react/react";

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
  javaOverviewLesson,
  ...gettingStarted,
  ...javaBasicsCourses,
  ...javaOopCourses,
  ...javaOopCourses2,
  ...javaAdvancedCourses,
  ...modernJava,
  ...backendJava,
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
