import { getArticles } from "@/shared/api/catalog";
import type { Metadata } from "next";
import { ArticlesPage } from "@/features/articles/pages/ArticlesPage";

export const metadata: Metadata = {
  title: "Articles",
  alternates: { canonical: "/articles" },
  description:
    "Investigate simulated Java backend failures, test a fix, and explore developer tools.",
};

export default async function ArticlesRoute() {
  return <ArticlesPage allArticles={await getArticles()} />;
}
