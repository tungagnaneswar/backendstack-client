export interface UserProgress {
  completedLessons: string[];
  xp: number;
  streak: number;
  lastActiveDate: string | null;
  badges: string[];
}

const empty: UserProgress = {
  completedLessons: [], xp: 0, streak: 0, lastActiveDate: null, badges: [],
};

function day(date: Date) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
}

function elapsed(last: string | null, now: Date) {
  return last ? day(now) - day(new Date(last)) : Infinity;
}

export function readProgress(raw: string | null, now = new Date()): UserProgress {
  if (!raw) return empty;
  try {
    const data = JSON.parse(raw);
    const strings = (value: unknown): string[] =>
      Array.isArray(value) ? value.filter(v => typeof v === "string") : [];
    const lastActiveDate = typeof data.lastActiveDate === "string" &&
      Number.isFinite(Date.parse(data.lastActiveDate)) ? data.lastActiveDate : null;
    return {
      completedLessons: [...new Set(strings(data.completedLessons))],
      xp: Number.isSafeInteger(data.xp) ? data.xp : 0,
      streak: elapsed(lastActiveDate, now) <= 1 && Number.isSafeInteger(data.streak) ? data.streak : 0,
      lastActiveDate,
      badges: strings(data.badges),
    };
  } catch {
    return empty;
  }
}

export function markComplete(progress: UserProgress, key: string, now = new Date()) {
  if (progress.completedLessons.includes(key)) return progress;
  const days = elapsed(progress.lastActiveDate, now);
  return {
    ...progress,
    completedLessons: [...progress.completedLessons, key],
    xp: progress.xp + 50,
    streak: days === 0 ? progress.streak : days === 1 ? progress.streak + 1 : 1,
    lastActiveDate: now.toISOString(),
  };
}

export function courseProgress(track: { slug: string; lessons: { slug: string }[] }, completed: string[]) {
  const remaining = track.lessons.filter(lesson => !completed.includes(track.slug + "/" + lesson.slug));
  const total = track.lessons.length;
  const count = total - remaining.length;
  const next = remaining[0] ?? track.lessons[0];
  const href = "/courses/" + track.slug + (next ? "/" + next.slug : "");
  return { count, total, href, percent: total ? Math.round(count / total * 100) : 0 };
}

// Use the learner's local calendar days, including across daylight-saving changes.
export function accountProgress(lessons: { key: string; at: string; xp: number }[], badges: string[], now = new Date()): UserProgress {
  const dates = new Set(lessons.map(lesson => day(new Date(lesson.at))));
  let cursor = day(now);
  if (!dates.has(cursor)) cursor--;
  let streak = 0;
  while (dates.has(cursor--)) streak++;
  return {
    completedLessons: lessons.map(lesson => lesson.key),
    xp: lessons.reduce((sum, lesson) => sum + lesson.xp, 0),
    lastActiveDate: lessons.at(-1)?.at ?? null,
    badges, streak,
  };
}
