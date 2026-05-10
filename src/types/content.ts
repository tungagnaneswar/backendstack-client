// ─── Existing types (preserved) ───
export type CourseSection = {
  id: string;
  title: string;
  content: string;
};

export type LegacyCourse = {
  slug: string;
  title: string;
  description: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  keywords: string[];
  sections: CourseSection[];
};

// ─── MDX Content types ───

export interface ContentMeta {
  title: string;
  description: string;
  slug: string;
  course: string;
  category: string;
  author: string;
  date: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  tags: string[];
  estimatedReadTime: string;
  version: string;
  keywords: string[];
}

export interface ContentHeading {
  level: number;
  text: string;
  id: string;
}

export interface MdxContent {
  content: React.ReactElement;
  meta: ContentMeta;
  headings: ContentHeading[];
}

/** Minimal metadata used in lesson lists and navigation */
export interface LessonListItem {
  slug: string;
  title: string;
  description: string;
  category: string;
  estimatedReadTime: string;
  course: string;
  difficulty: string;
  tags: string[];
}

/** Build-time content index entry */
export interface ContentIndexEntry {
  slug: string;
  course: string;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  tags: string[];
  keywords: string[];
  estimatedReadTime: string;
  date: string;
}

// ─── Course catalog types (unchanged) ───

export type CourseCatalogItem = {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  iconColor: string;
  iconBg: string;
  borderColor: string;
  level: string;
  topics: string[];
  slug: string;
};
