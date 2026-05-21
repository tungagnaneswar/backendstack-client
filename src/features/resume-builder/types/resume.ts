/* ═══════ Resume Builder — Type Definitions ═══════ */

export interface PersonalInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  portfolio: string;
  location: string;
  summary: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa: string;
  coursework: string;
  current: boolean;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string[];
}

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  proficiency: SkillProficiency;
}

export type SkillCategory =
  | "language"
  | "framework"
  | "tool"
  | "database"
  | "soft"
  | "other";

export type SkillProficiency = "beginner" | "intermediate" | "advanced" | "expert";

export interface Project {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  startDate: string;
  endDate: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  education: Education[];
  experience: Experience[];
  skills: Skill[];
  projects: Project[];
}

/* ── ATS Scoring Types ── */

export type ATSTipPriority = "critical" | "recommended" | "nice-to-have";

export interface ATSTip {
  text: string;
  priority: ATSTipPriority;
  step: ResumeStep;
}

export interface ATSSectionScore {
  label: string;
  score: number;
  maxScore: number;
  tips: ATSTip[];
}

export interface ATSResult {
  overall: number;
  sections: ATSSectionScore[];
  tips: ATSTip[];
}

/* ── Step System ── */

export type ResumeStep =
  | "personal"
  | "education"
  | "experience"
  | "skills"
  | "projects"
  | "review";

export const STEP_ORDER: ResumeStep[] = [
  "personal",
  "education",
  "experience",
  "skills",
  "projects",
  "review",
];

export const STEP_LABELS: Record<ResumeStep, string> = {
  personal: "Personal Info",
  education: "Education",
  experience: "Experience",
  skills: "Skills",
  projects: "Projects",
  review: "Review & Download",
};

export const STEP_DESCRIPTIONS: Record<ResumeStep, string> = {
  personal: "Basic details & professional summary",
  education: "Academic background & coursework",
  experience: "Work experience & achievements",
  skills: "Technical & soft skills",
  projects: "Showcase projects & portfolios",
  review: "ATS analysis & export",
};

export const SKILL_CATEGORY_LABELS: Record<SkillCategory, string> = {
  language: "Languages",
  framework: "Frameworks",
  tool: "Tools",
  database: "Databases",
  soft: "Soft Skills",
  other: "Other",
};

export const PROFICIENCY_LABELS: Record<SkillProficiency, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
  expert: "Expert",
};

/* ── AI Suggestion Types ── */

export type AISuggestionType = "summary" | "bullet" | "skills" | "project-description" | "coursework";

export type SummaryTone = "professional" | "enthusiastic" | "technical";

/* ── Template Types (Future) ── */

export type ResumeTemplate = "classic" | "modern" | "minimal";

/* ── Factory Functions ── */

export function createEmptyResume(): ResumeData {
  return {
    personalInfo: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      linkedin: "",
      github: "",
      portfolio: "",
      location: "",
      summary: "",
    },
    education: [],
    experience: [],
    skills: [],
    projects: [],
  };
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
