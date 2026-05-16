import type { Metadata } from "next";
import { ArticlesPage } from "@/features/articles/pages/ArticlesPage";

export const metadata: Metadata = {
  title: "Articles | Gnanadhan",
  description:
    "Readable guides for Claude, Gemini, and ChatGPT with real workflows and prompts.",
};

export default function ArticlesRoute() {
  return <ArticlesPage />;
}

