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

/** Section titles → icon names for TOC display */
export const SECTION_ICON_MAP: Record<string, string> = {
  "Easy Introduction": "Lightbulb",
  "What is it?": "HelpCircle",
  "Why it is important?": "Star",
  "How it works": "Wrench",
  "Real-world example": "Globe",
  "Code example": "Code2",
  "Key advantages": "Zap",
  "Common mistakes": "AlertTriangle",
  "Interview questions": "MessageSquare",
  "Quick summary": "FileText",
  FAQ: "HelpCircle",
  Introduction: "Lightbulb",
  Summary: "FileText",
  "Best Practices": "Star",
};
