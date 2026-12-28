import type {
  DailyGoalMinutes,
  ExperienceStage,
  PrimaryTrack,
} from "../services/onboardingService";

export type OrbShape =
  | "nebula"
  | "wave"
  | "javaCup"
  | "springHex"
  | "globe"
  | "orbit"
  | "rings"
  | "lattice"
  | "helix";

export type OnboardingStep = "stage" | "track" | "personality" | "pace" | "guide";

export const ONBOARDING_STEPS: OnboardingStep[] = [
  "stage",
  "track",
  "personality",
  "pace",
  "guide",
];

export const QUESTION_STEPS: OnboardingStep[] = [
  "stage",
  "track",
  "personality",
  "pace",
];

export interface StageOption {
  id: ExperienceStage;
  label: string;
  description: string;
  hint: string;
}

export interface TrackOption {
  id: PrimaryTrack;
  title: string;
  subtitle: string;
  badge?: string;
  startHref: string;
  courseHref: string;
  practiceHref: string;
  orbShape: OrbShape;
}

export interface PaceOption {
  minutes: DailyGoalMinutes;
  title: string;
  badge?: string;
  description: string;
}

export const STAGE_OPTIONS: StageOption[] = [
  {
    id: "student",
    label: "Student / New Grad",
    description: "Building strong Java and SQL fundamentals for placements and internships.",
    hint: "Starts with clean mental models & core drills",
  },
  {
    id: "early_dev",
    label: "Backend Developer (0–3 yrs)",
    description: "Sharpening JVM internals, PostgreSQL performance, and production patterns.",
    hint: "Balanced theory + hands-on coding labs",
  },
  {
    id: "career_switcher",
    label: "Transitioning to Backend",
    description: "Moving from frontend, QA, or adjacent roles into server-side engineering.",
    hint: "Guided step-by-step backend foundations",
  },
  {
    id: "interview_prep",
    label: "Active Interview Prep",
    description: "Focused on timed coding drills, system design tradeoffs & voice rounds.",
    hint: "Fast-tracks interactive practice & Voice AI",
  },
];

export const TRACK_OPTIONS: TrackOption[] = [
  {
    id: "java",
    title: "Core Java & Backend Foundations",
    subtitle: "Syntax, OOP, collections, concurrency & memory basics.",
    badge: "Popular start",
    startHref: "/courses/java/first-java-program",
    courseHref: "/courses/java",
    practiceHref: "/practice/java",
    orbShape: "javaCup",
  },
  {
    id: "databases",
    title: "SQL, PostgreSQL & Internals",
    subtitle: "Relational schema design, indexing, transactions & RLS.",
    startHref: "/courses/databases/introduction-to-sql-databases",
    courseHref: "/courses/databases",
    practiceHref: "/practice/sql",
    orbShape: "springHex",
  },
  {
    id: "system-design",
    title: "System Design & Distributed Scale",
    subtitle: "Caching, replication, sharding, queues & reliability.",
    startHref: "/courses/system-design/introduction-to-system-design",
    courseHref: "/courses/system-design",
    practiceHref: "/practice/dsa",
    orbShape: "globe",
  },
  {
    id: "practice",
    title: "Coding Drills & AI Voice Rounds",
    subtitle: "Jump directly into browser Java challenges & mock interviews.",
    startHref: "/practice/java",
    courseHref: "/interview-prep/voice",
    practiceHref: "/practice/java",
    orbShape: "wave",
  },
];

export const PACE_OPTIONS: PaceOption[] = [
  {
    minutes: 15,
    title: "15 min / day",
    description: "Steady momentum — one bite-sized lesson or quick coding drill per day.",
  },
  {
    minutes: 30,
    title: "30 min / day",
    badge: "Recommended",
    description: "Balanced growth — finish a lesson plus an interactive lab or mock turn.",
  },
  {
    minutes: 60,
    title: "60 min / day",
    description: "Interview sprint — deep coursework, SQL/Java drills, and voice feedback.",
  },
];

export function parseOnboardingStep(raw: string | null): OnboardingStep {
  if (!raw || raw === "welcome") return "stage";
  if (raw === "role") return "stage";
  if (raw === "style") return "personality";
  if (raw === "ready") return "guide";
  if (ONBOARDING_STEPS.includes(raw as OnboardingStep)) {
    return raw as OnboardingStep;
  }
  return "stage";
}

export function getTrackOption(track: PrimaryTrack | null | undefined): TrackOption {
  return TRACK_OPTIONS.find((t) => t.id === track) ?? TRACK_OPTIONS[0];
}

export function getStageOption(stage: ExperienceStage | null | undefined): StageOption | undefined {
  return STAGE_OPTIONS.find((s) => s.id === stage);
}
