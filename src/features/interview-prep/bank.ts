export type Catalog = Record<string, { q: string; a: string; example: string }[]>;
export type Rating = "revisit" | "ready";
export type Mark = { saved?: boolean; rating?: Rating };
export type Marks = Record<string, Mark>;

const labels = new Map([["java", "Java"], ["js", "JavaScript"], ["node", "Node.js"], ["react", "React"]]);
const rank = (category: string) => category === "java" ? 0 : labels.has(category) ? 2 : 1;

export function buildBank(catalog: Catalog) {
  const categories = Object.keys(catalog).sort((a,b) => rank(a) - rank(b) || a.localeCompare(b));
  const seen = new Set<string>();
  return categories.flatMap(category => catalog[category].flatMap(({ q, a, example }) => {
    // The public catalog provides no IDs. Sorting and insertions must not move bookmarks.
    const key = JSON.stringify([category, q]);
    if (seen.has(key)) return [];
    seen.add(key);
    const topic = labels.get(category) ?? category;
    const sample = (example ?? "").trim();
    const code = category === "java" && !/^Real World Example:/i.test(sample)
      && /[\n;{}]/.test(sample);
    return [{
      key, topic, q, a, code: code ? sample : "",
      example: code ? "" : sample.replace(/^Real World Example:\s*/i, ""),
      search: [topic, q, a, sample].join(" ").toLowerCase(),
    }];
  }));
}

export type Question = ReturnType<typeof buildBank>[number];

export function parseMarks(value: string | null): Marks {
  const marks: Marks = {};
  try {
    const source = JSON.parse(value ?? "{}");
    for (const [key, mark] of Object.entries(source)) {
      if (!key.startsWith("[") || !mark || typeof mark !== "object") continue;
      const saved = "saved" in mark && mark.saved === true;
      const rating = "rating" in mark && (mark.rating === "revisit" || mark.rating === "ready") ? mark.rating : undefined;
      if (saved || rating) marks[key] = { saved, rating };
    }
  } catch { return {}; }
  return marks;
}

export const filters = { all: "All", saved: "Saved", revisit: "Revisit", ready: "Got it" };
export type Filter = keyof typeof filters;

export function matchesFilter(mark: Mark | undefined, filter: Filter) {
  if (filter === "all") return true;
  if (filter === "saved") return !!mark?.saved;
  return mark?.rating === filter;
}

export function searchBank(bank: Question[], topic: string, query: string) {
  const terms = query.trim().toLowerCase().split(/\s+/);
  return bank.filter(item => (!topic || item.topic === topic) && terms.every(term => item.search.includes(term)));
}

// Draw from the current results. Retry first, then unseen questions, then refreshers.
// Deal one per topic before reusing a topic within the same priority group.
export function practiceSet(items: Question[], marks: Marks, limit = 5) {
  const pool = items.slice();
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const result: Question[] = [];
  for (const rating of ["revisit", undefined, "ready"] as const) {
    const available = pool.filter(item => marks[item.key]?.rating === rating);
    const seen = new Set<string>();
    while (available.length && result.length < limit) {
      const index = available.findIndex(item => !seen.has(item.topic));
      if (index < 0) { seen.clear(); continue; }
      const [chosen] = available.splice(index, 1);
      seen.add(chosen.topic);
      result.push(chosen);
    }
  }
  return result;
}
