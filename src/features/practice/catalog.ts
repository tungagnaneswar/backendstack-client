import type { Problem } from "./problems";

export const levels = ["Easy", "Medium", "Hard"] as const;
export type PracticeTrack = { slug: string; label: string };
export type ProblemSummary = Pick<Problem, "track" | "id" | "title" | "difficulty" | "topics" | "resource"> & { company: string };
export type ProblemDetails = Omit<Problem, "company"> & { company: string; revision: number; companyUrl: string; trackLabel: string };

export function needsReview(track: string) {
  return track === "hibernate" || track === "spring-boot";
}

export type Progress = "To do" | "Retry" | "Done";

export function problemProgress(problem: ProblemSummary, result: "passed" | "retry" | undefined, marked: boolean):
  { group: Progress; label: string } {
  if (needsReview(problem.track)) {
    return marked ? { group: "Done", label: "Self-reviewed" } : { group: "To do", label: "Self-review" };
  }
  if (result === "retry") return { group: "Retry", label: "Retry" };
  if (result === "passed") return { group: "Done", label: "Tests passed" };
  if (marked) return { group: "Done", label: "Marked complete" };
  return { group: "To do", label: "Coding exercise" };
}

export function lessonProblems(problems: ProblemSummary[], course: string, lesson: string) {
  const path = "/courses/" + course + "/" + lesson;
  return problems.filter(problem => problem.resource === path);
}

export function matches(p: ProblemSummary, query: string, difficulty: string, company: string, topic: string) {
  const text = [p.title, p.track, ...p.topics, p.company].join(" ").toLowerCase();
  return (!difficulty || p.difficulty === difficulty) && (!company || p.company === company)
    && (!topic || p.topics.includes(topic)) && query.trim().toLowerCase().split(/\s+/).every(word => text.includes(word));
}

export function problemPath(problem: Pick<Problem, "track" | "id">) {
  return "/practice/" + problem.track + "/" + problem.id;
}
