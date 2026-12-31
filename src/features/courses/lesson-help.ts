import type { Course } from "@/data/content/courses";

type Section = Course["sections"][number];

function plain(text: string) {
  return text.replace(/^\x60{3}.*$/gm, "").replace(/^\s*#+\s+/gm, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*|\x60/g, "").trim();
}

function excerpt(text: string, at = 0) {
  const start = Math.max(0, at - 75);
  return (start ? "…" : "") + text.slice(start, start + 310).trim() + (text.length > start + 310 ? "…" : "");
}

export function passages(sections: Section[], query: string) {
  const term = query.trim().toLowerCase();
  return sections.flatMap(section => {
    const body = plain(section.content).replace(/\n{3,}/g, "\n\n");
    const at = body.toLowerCase().indexOf(term);
    if (at < 0 && !section.title.toLowerCase().includes(term)) return [];
    return [{ id: section.id, title: section.title, text: excerpt(body, at) }];
  });
}

function block(section?: Section) {
  return section?.content.match(/\x60{3}[^\n]*\n([\s\S]*?)\x60{3}/)?.[1].trim();
}

export function lessonCheck(sections: Section[], current: Section) {
  const get = (id: string) => sections.find(section => section.id === id);
  const program = block(get("lab-run"));
  const expected = block(get("lab-output"));
  if (program && expected) {
    const review = get("lab-review");
    return { prompt: "What will this code print?", program, expected,
      notes: review ? plain(review.content) : "", source: review?.id ?? "lab-output" };
  }
  const challenge = get("challenge");
  const review = get("review");
  if (challenge && review) {
    return { prompt: plain(challenge.content), notes: plain(review.content), source: review.id };
  }
  return { prompt: "Explain “" + current.title + "” from memory. What would you tell a teammate?",
    notes: excerpt(plain(current.content)), source: current.id };
}

export function sameOutput(prediction: string, expected: string) {
  const normalize = (value: string) => value.trim().replace(/[ \t]*\r?\n/g, "\n");
  return normalize(prediction) === normalize(expected);
}
