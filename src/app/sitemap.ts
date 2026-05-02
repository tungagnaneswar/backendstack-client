import { MetadataRoute } from "next";
import { courses } from "@/content/courses";
import { getAllArticles, getCourseSlugForArticle } from "@/content/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://gnanadhan.com";

  // Static routes
  const routes = [
    "",
    "/about",
    "/courses",
    "/careers",
    "/contact",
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

  // Article/Lesson routes
  const articleRoutes = getAllArticles().map((article) => {
    const courseSlug = getCourseSlugForArticle(article);
    return {
      url: `${baseUrl}/courses/${courseSlug}/${article.slug}`,
      lastModified: new Date(article.date || new Date()),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    };
  });

  return [...routes, ...courseRoutes, ...articleRoutes];
}
