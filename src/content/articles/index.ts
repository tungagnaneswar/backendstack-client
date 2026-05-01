import { javaArticle } from "./java";
import { javaBasicsArticles } from "./java-basics";
import { javaOopArticles } from "./java-oop";
import { javaOopArticles2 } from "./java-oop-2";

export type ArticleSection = {
  id: string;
  title: string;
  content: string;
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  keywords: string[];
  sections: ArticleSection[];
};

// Registry of all articles
const articles: Article[] = [
  javaArticle,
  ...javaBasicsArticles,
  ...javaOopArticles,
  ...javaOopArticles2
];

const courseSlugByCategory: Record<string, string> = {
  "Java Programming": "java",
};

export function getCourseSlugForArticle(article: Article): string {
  return courseSlugByCategory[article.category] ?? article.slug;
}

export function getArticleHref(article: Article): string {
  const courseSlug = getCourseSlugForArticle(article);
  return `/courses/${courseSlug}/${article.slug}`;
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getArticleByCourseAndSlug(courseSlug: string, slug: string): Article | undefined {
  return articles.find(
    (article) => getCourseSlugForArticle(article) === courseSlug && article.slug === slug
  );
}

export function getAllArticles(): Article[] {
  return articles;
}

export function getArticlesByCategory(category: string): Article[] {
  return articles.filter(
    (a) => a.category.toLowerCase() === category.toLowerCase()
  );
}
