import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import { mdxComponents } from "@/shared/components/mdx";
import { COURSES_CONTENT_DIR, DEFAULT_VERSION } from "@/shared/constants/content";
import type { ContentMeta, ContentHeading, MdxContent, LessonListItem } from "@/shared/types/content";

// â”€â”€â”€ Core: get compiled MDX by course + slug â”€â”€â”€

export async function getMdxBySlug(
  course: string,
  slug: string,
  version: string = DEFAULT_VERSION
): Promise<MdxContent | null> {
  const filePath = resolveMdxPath(course, slug, version);
  if (!filePath) return null;

  const source = fs.readFileSync(filePath, "utf-8");
  const { content: rawContent, data } = matter(source);

  const { content } = await compileMDX<ContentMeta>({
    source: rawContent,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          [rehypePrettyCode, { theme: "one-dark-pro", keepBackground: true }],
        ],
      },
    },
  });

  return {
    content,
    meta: normalizeMeta(data, course, slug),
    headings: extractHeadings(rawContent),
  };
}

// â”€â”€â”€ Metadata: get frontmatter without compiling â”€â”€â”€

export function getMdxMeta(
  course: string,
  slug: string,
  version: string = DEFAULT_VERSION
): ContentMeta | null {
  const filePath = resolveMdxPath(course, slug, version);
  if (!filePath) return null;

  const source = fs.readFileSync(filePath, "utf-8");
  const { data } = matter(source);
  return normalizeMeta(data, course, slug);
}

// â”€â”€â”€ Listing: get all lesson metadata for a course â”€â”€â”€

export function getMdxLessonList(
  course: string,
  version: string = DEFAULT_VERSION
): LessonListItem[] {
  const dir = path.join(COURSES_CONTENT_DIR, course, version);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const source = fs.readFileSync(path.join(dir, file), "utf-8");
      const { data } = matter(source);
      const slug = file.replace(".mdx", "");
      return {
        slug,
        title: (data.title as string) || slug,
        description: (data.description as string) || "",
        category: (data.category as string) || "",
        estimatedReadTime: (data.estimatedReadTime as string) || "5 min read",
        course,
        difficulty: (data.difficulty as string) || "beginner",
        tags: (data.tags as string[]) || [],
      };
    });
}

// â”€â”€â”€ Static params: all course+slug pairs for generateStaticParams â”€â”€â”€

export function getAllMdxParams(): { course: string; slug: string }[] {
  if (!fs.existsSync(COURSES_CONTENT_DIR)) return [];

  const courses = fs
    .readdirSync(COURSES_CONTENT_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);

  return courses.flatMap((course) => {
    const slugs = getMdxSlugs(course);
    return slugs.map((slug) => ({ course, slug }));
  });
}

// â”€â”€â”€ Helpers â”€â”€â”€

export function getMdxSlugs(
  course: string,
  version: string = DEFAULT_VERSION
): string[] {
  const dir = path.join(COURSES_CONTENT_DIR, course, version);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(".mdx", ""));
}

export function mdxExists(
  course: string,
  slug: string,
  version: string = DEFAULT_VERSION
): boolean {
  return resolveMdxPath(course, slug, version) !== null;
}

// â”€â”€â”€ Private utilities â”€â”€â”€

function resolveMdxPath(
  course: string,
  slug: string,
  version: string
): string | null {
  const filePath = path.join(COURSES_CONTENT_DIR, course, version, `${slug}.mdx`);
  return fs.existsSync(filePath) ? filePath : null;
}

function normalizeMeta(
  data: Record<string, unknown>,
  course: string,
  slug: string
): ContentMeta {
  return {
    title: (data.title as string) || slug,
    description: (data.description as string) || "",
    slug,
    course,
    category: (data.category as string) || "",
    author: (data.author as string) || "BackendStack",
    date: (data.date as string) || new Date().toISOString().split("T")[0],
    difficulty: (data.difficulty as ContentMeta["difficulty"]) || "beginner",
    tags: (data.tags as string[]) || [],
    estimatedReadTime: (data.estimatedReadTime as string) || "5 min read",
    version: (data.version as string) || "1.0",
    keywords: (data.keywords as string[]) || [],
  };
}

function extractHeadings(markdown: string): ContentHeading[] {
  const headingRegex = /^(#{2,3})\s+(.+)$/gm;
  const headings: ContentHeading[] = [];
  let match;

  while ((match = headingRegex.exec(markdown)) !== null) {
    const text = match[2].trim();
    headings.push({
      level: match[1].length,
      text,
      id: text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, ""),
    });
  }

  return headings;
}
