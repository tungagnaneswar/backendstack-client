import path from "path";

/** Root directory for all MDX content */
export const CONTENT_DIR = path.join(process.cwd(), "content");

/** Directory containing course MDX files */
export const COURSES_CONTENT_DIR = path.join(CONTENT_DIR, "courses");

/** Default content version */
export const DEFAULT_VERSION = "v1";

/** Map course slug → display category name */
export const COURSE_CATEGORIES: Record<string, string> = {
  java: "Java Programming",
  python: "Python Development",
  "system-design": "System Design",
  databases: "Databases & SQL",
  react: "React & Frontend",
  javascript: "JavaScript & Web Dev",
  devops: "DevOps & Cloud",
  dsa: "Data Structures & Algorithms",
};

/** Map category name → course slug (reverse lookup) */
export const CATEGORY_TO_SLUG: Record<string, string> = Object.fromEntries(
  Object.entries(COURSE_CATEGORIES).map(([slug, name]) => [name, slug])
);
