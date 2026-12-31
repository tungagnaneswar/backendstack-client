import type { ExperienceStage, PrimaryTrack } from "../services/onboardingService";

export type OrbShape =
  | "nebula"
  | "wave"
  | "javaCup"
  | "stack"
  | "database"
  | "springHex"
  | "globe"
  | "orbit"
  | "rings"
  | "lattice"
  | "helix";

export const STAGE_OPTIONS = [
  { id: "student", label: "Student or new grad", description: "Build my foundations" },
  { id: "early_dev", label: "Backend developer", description: "Sharpen my skills" },
  { id: "career_switcher", label: "Switching careers", description: "Move into backend" },
  { id: "interview_prep", label: "Interview prep", description: "Practise out loud" },
] as const;

export const TRACK_OPTIONS = [
  { id: "java", title: "Core Java", startHref: "/courses/java/first-java-program",
    sample: "When would you use a HashMap in Java?" },
  { id: "databases", title: "SQL & databases", startHref: "/courses/databases/introduction-to-sql-databases",
    sample: "How does an index speed up a query?" },
  { id: "system-design", title: "System design", startHref: "/courses/system-design/introduction-to-system-design",
    sample: "Where would you add a cache, and why?" },
  { id: "practice", title: "Coding practice", startHref: "/practice/java",
    sample: "How would you find duplicates in a list?" },
] as const;

export const PACE_OPTIONS = [15, 30, 60] as const;

export function getTrackOption(track: PrimaryTrack | null | undefined) {
  return TRACK_OPTIONS.find((t) => t.id === track) ?? TRACK_OPTIONS[0];
}

export function getStageOption(stage: ExperienceStage | null | undefined) {
  return STAGE_OPTIONS.find((s) => s.id === stage);
}

export function setupDestination(stage: ExperienceStage, track: PrimaryTrack, editing: boolean) {
  if (editing) return "/dashboard";
  if (stage === "interview_prep") return "/interview-prep/voice";
  return getTrackOption(track).startHref;
}

const topicPatterns: Record<PrimaryTrack, RegExp> = {
  java: /\b(java|jvm|jdk|spring|concurrency)\b/i,
  databases: /\b(sql|databases?|postgres(?:ql)?|indexing|transactions?|locking|joins?)\b/i,
  "system-design": /\b(system[- ]design|architecture|distributed|scalability|caching)\b/i,
  practice: /\b(algorithms?|data structures?|dsa|coding|arrays?|hashmap)\b/i,
};

export function startingQuestionIndex(
  track: PrimaryTrack | null,
  questions: readonly { category: string; question: string }[],
) {
  if (!track) return 0;
  const pattern = topicPatterns[track];
  const match = questions.findIndex((q) => pattern.test(q.category));
  if (match >= 0) return match;
  return Math.max(0, questions.findIndex((q) => pattern.test(q.question)));
}
