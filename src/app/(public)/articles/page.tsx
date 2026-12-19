import { getArticles } from "@/shared/api/catalog";
import type { Metadata } from "next";
import { ArticlesPage } from "@/features/articles/pages/ArticlesPage";

export const metadata: Metadata = {
  title: "Articles",
  alternates: { canonical: "/articles" },
  description:
    "Readable guides for Claude, Gemini, and ChatGPT with real workflows and prompts.",
};

export default async function ArticlesRoute() {
  return <ArticlesPage allArticles={await getArticles()} />;
}
