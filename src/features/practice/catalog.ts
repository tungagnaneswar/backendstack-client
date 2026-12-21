import type { Problem } from "./problems";

export const levels = ["Easy", "Medium", "Hard"] as const;
export type PracticeTrack = { slug: string; label: string };
export type ProblemSummary = Pick<Problem, "track" | "id" | "title" | "difficulty" | "topics" | "resource"> & { company: string };
export type ProblemDetails = Omit<Problem, "company"> & { company: string; revision: number; companyUrl: string; trackLabel: string };

export function matches(p: ProblemSummary, query: string, difficulty: string, company: string, topic: string) {
  const text = [p.title, p.track, ...p.topics, p.company].join(" ").toLowerCase();
  return (!difficulty || p.difficulty === difficulty) && (!company || p.company === company)
    && (!topic || p.topics.includes(topic)) && query.trim().toLowerCase().split(/\s+/).every(word => text.includes(word));
}

export function problemPath(problem: Pick<Problem, "track" | "id">) {
  return "/practice/" + problem.track + "/" + problem.id;
}
