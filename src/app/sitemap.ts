import { getArticles, getCourses, getProblems, getTracks } from "@/shared/api/catalog";
import { problemPath } from "@/features/practice/catalog";
import { siteUrl } from "@/shared/constants/site";
import type { MetadataRoute } from "next";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [problems, tracks, articles, { available: availableTracks }] = await Promise.all([
    getProblems(), getTracks(), getArticles(), getCourses(),
  ]);
  const paths = [
    "", "/about", "/roadmap", "/project", "/debugging", "/pricing", "/articles", "/courses", "/contact", "/resources",
    "/practice", ...tracks.map(track => "/practice/" + track.slug),
    ...problems.map(problemPath),
    ...articles.map(article => "/articles/" + article.slug),
    ...availableTracks.flatMap(track => {
      const path = "/courses/" + track.slug;
      return [path, ...track.lessons.map(lesson => path + "/" + lesson.slug)];
    }),
  ];
  return paths.map(path => ({ url: siteUrl(path) }));
}
