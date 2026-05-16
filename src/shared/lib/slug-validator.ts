import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { COURSES_CONTENT_DIR, DEFAULT_VERSION } from "@/shared/constants/content";

interface SlugEntry {
  slug: string;
  course: string;
  file: string;
}

/**
 * Validate that no duplicate slugs exist across all MDX content.
 * Throws an error with details if duplicates are found.
 */
export function validateSlugs(version: string = DEFAULT_VERSION): void {
  if (!fs.existsSync(COURSES_CONTENT_DIR)) return;

  const slugMap = new Map<string, SlugEntry[]>();

  const courses = fs
    .readdirSync(COURSES_CONTENT_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);

  for (const course of courses) {
    const versionDir = path.join(COURSES_CONTENT_DIR, course, version);
    if (!fs.existsSync(versionDir)) continue;

    const files = fs.readdirSync(versionDir).filter((f) => f.endsWith(".mdx"));

    for (const file of files) {
      const filePath = path.join(versionDir, file);
      const source = fs.readFileSync(filePath, "utf-8");
      const { data } = matter(source);

      const slug = (data.slug as string) || file.replace(".mdx", "");
      const entry: SlugEntry = { slug, course, file: filePath };

      const existing = slugMap.get(slug) || [];
      existing.push(entry);
      slugMap.set(slug, existing);
    }
  }

  // Check for duplicates
  const duplicates = Array.from(slugMap.entries()).filter(
    ([, entries]) => entries.length > 1
  );

  if (duplicates.length > 0) {
    const details = duplicates
      .map(([slug, entries]) => {
        const files = entries
          .map((e) => `  - ${e.course}/${e.file}`)
          .join("\n");
        return `Duplicate slug "${slug}":\n${files}`;
      })
      .join("\n\n");

    throw new Error(
      `âŒ Build failed: ${duplicates.length} duplicate slug(s) found.\n\n${details}`
    );
  }

  const totalSlugs = Array.from(slugMap.values()).reduce(
    (sum, entries) => sum + entries.length,
    0
  );
  console.log(`âœ… Slug validation passed: ${totalSlugs} unique slugs across ${courses.length} courses.`);
}
