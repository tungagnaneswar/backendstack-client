import type { CourseTrack } from "@/shared/api/catalog";
import type { Lesson } from "@/shared/context/LearningContext";
import type { ProblemSummary } from "@/features/practice/catalog";
import { getTrackOption } from "@/features/onboarding/types";
import type { PrimaryTrack } from "@/features/onboarding/services/onboardingService";

export function planCourses(tracks: CourseTrack[], completions: Lesson[], preference: PrimaryTrack | null, bookmark: string | null) {
  // The API returns completions oldest first. Only resume keys still in the catalog.
  const read = new Map(completions.map(({ key }, i) => [key, i]));
  const preferred = getTrackOption(preference);
  const courses = tracks.filter(t => t.lessons.length).map(track => {
    const path = "/courses/" + track.slug;
    const lessons = track.lessons.map((item, i) => {
      const key = track.slug + "/" + item.slug;
      return { ...item, number: i + 1, key, href: "/courses/" + key, read: read.get(key) ?? -1 };
    });
    const last = lessons.reduce((a, b) => b.read > a.read ? b : a);
    const unread = lessons.filter(item => item.read < 0);
    const resume = unread.find(item => item.key === bookmark);
    const start = resume ?? (last.read >= 0
      ? unread.find(item => item.number > last.number)
      : unread.find(item => item.href === preferred.startHref));
    const queue = unread.length ? unread : lessons;
    const offset = start ? queue.indexOf(start) : 0;
    return {
      slug: track.slug, title: track.title, path, lessons, last: last.read, resume: !!resume,
      count: lessons.length - unread.length, total: lessons.length, finished: !unread.length,
      queue: [...queue.slice(offset), ...queue.slice(0, offset)],
    };
  }).sort((a, b) => Number(b.resume) - Number(a.resume) || b.last - a.last ||
    Number(b.slug === preferred.id) - Number(a.slug === preferred.id));
  const current = courses.find(c => !c.finished) ?? courses[0];
  const names = new Map(courses.flatMap(c => c.lessons.map(item => [item.key, { ...item, course: c.title }] as const)));
  const history = completions.slice().reverse().flatMap(({ key, at }) => {
    const item = names.get(key);
    return item ? [{ ...item, at }] : [];
  });
  return { current, courses: courses.filter(c => c === current || c.count > 0), history };
}

export function practiceQueue(problems: ProblemSummary[], results: Record<string, "passed" | "retry">,
  solved: string[], course: string, read: string[]) {
  const recent = new Map(read.map((key, i) => ["/courses/" + key, i]));
  function rank(p: ProblemSummary) {
    if (results[p.id] === "retry") return 0;
    if (recent.has(p.resource)) return 1;
    if (p.resource.startsWith("/courses/" + course + "/")) return 2;
    return 3;
  }
  return problems.filter(p => results[p.id] === "retry" || (results[p.id] !== "passed" && !solved.includes(p.id)))
    .sort((a, b) => rank(a) - rank(b) || (recent.get(b.resource) ?? -1) - (recent.get(a.resource) ?? -1));
}
