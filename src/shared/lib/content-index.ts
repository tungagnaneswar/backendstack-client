import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { COURSES_CONTENT_DIR, DEFAULT_VERSION } from "@/shared/constants/content";
import type { ContentIndexEntry } from "@/shared/types/content";

/**
 * Generate a content index from all MDX files.
 * Used for search, sitemap generation, and future AI semantic search.
 */
export function generateContentIndex(
  version: string = DEFAULT_VERSION
): ContentIndexEntry[] {
  if (!fs.existsSync(COURSES_CONTENT_DIR)) return [];

  const courses = fs
    .readdirSync(COURSES_CONTENT_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);

  const entries: ContentIndexEntry[] = [];

  for (const course of courses) {
    const versionDir = path.join(COURSES_CONTENT_DIR, course, version);
    if (!fs.existsSync(versionDir)) continue;

    const files = fs.readdirSync(versionDir).filter((f) => f.endsWith(".mdx"));

    for (const file of files) {
      const source = fs.readFileSync(path.join(versionDir, file), "utf-8");
      const { data } = matter(source);
      const slug = file.replace(".mdx", "");

      entries.push({
        slug,
        course,
        title: (data.title as string) || slug,
        description: (data.description as string) || "",
        category: (data.category as string) || "",
        difficulty: (data.difficulty as string) || "beginner",
        tags: (data.tags as string[]) || [],
        keywords: (data.keywords as string[]) || [],
        estimatedReadTime: (data.estimatedReadTime as string) || "5 min read",
        date: (data.date as string) || "",
      });
    }
  }

  return entries;
}

/**
 * Write content index to public/ for client-side consumption.
 */
export function writeContentIndex(outputPath?: string): void {
  const index = generateContentIndex();
  const outFile =
    outputPath || path.join(process.cwd(), "public", "content-index.json");

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, JSON.stringify(index, null, 2), "utf-8");

  console.log(`âœ… Content index generated: ${index.length} entries â†’ ${outFile}`);
}
