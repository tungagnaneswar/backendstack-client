import { MetadataRoute } from "next";
import { courses } from "@/data/content/courses/course-catalog";
import { getAllLessons, getCourseSlugForLesson } from "@/data/content/courses/lessons";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://gnanadhan.com";

  // Static routes
  const routes = [
    "",
    "/about",
    "/articles",
    "/courses",
    "/careers",
    "/jobs",
    "/contact",
    "/support",
    "/feedback",
    "/pricing",
    "/products",
    "/solutions",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  // Course routes
  const courseRoutes = courses.map((course) => ({
    url: `${baseUrl}/courses/${course.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  // Lesson routes
  const lessonRoutes = getAllLessons().map((lesson) => {
    const courseSlug = getCourseSlugForLesson(lesson);
    return {
      url: `${baseUrl}/courses/${courseSlug}/${lesson.slug}`,
      lastModified: new Date(lesson.date || new Date()),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    };
  });

  return [...routes, ...courseRoutes, ...lessonRoutes];
}
