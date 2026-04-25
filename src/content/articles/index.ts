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

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getAllArticles(): Article[] {
  return articles;
}

export function getArticlesByCategory(category: string): Article[] {
  return articles.filter(
    (a) => a.category.toLowerCase() === category.toLowerCase()
  );
}
