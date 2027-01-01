export type QuizRow = {
  id: string;
  Quiz: string;
  Course: string;
  Questions: string | number;
  "Completed attempts": string | number;
};

export type Course = { title: string; slug: string };
export type Question = { position: number; prompt: string; options: string[] };
export type Result = {
  score: number;
  review: { position: number; correct: number; explanation: string | null }[];
};

export type Draft = {
  questions: Question[];
  answers: Record<number, number>;
  flagged: number[];
  index: number;
  updated: number;
};

export type Drafts = Record<string, Draft>;

export function makeQuiz(row: QuizRow, courses: Course[], draft?: Draft) {
  const count = Number(row.Questions);
  const course = courses.find(course => course.title === row.Course);
  return {
    id: row.id,
    title: row.Quiz?.trim() || row.Course,
    course: row.Course,
    slug: course?.slug,
    count,
    attempts: Number(row["Completed attempts"]),
    draft: draft?.questions.length === count ? draft : undefined,
  };
}
export type Quiz = ReturnType<typeof makeQuiz>;

export function nextQuiz(quizzes: Quiz[]) {
  const available = quizzes.filter(quiz => quiz.count > 0);
  const pending = available.filter(quiz => quiz.draft)
    .sort((a,b) => b.draft!.updated - a.draft!.updated);
  return pending[0] ?? available.find(quiz => !quiz.attempts) ?? available[0];
}

// An editor can change a question or reorder its options between visits.
export function sameQuestions(saved: Question[], current: Question[]) {
  return saved.length === current.length && current.every(({position, prompt, options}, i) =>
    saved[i].position === position && saved[i].prompt === prompt &&
    saved[i].options.length === options.length && options.every((option, j) => option === saved[i].options[j]));
}

export function readDrafts(account: string): Drafts {
  try {
    const raw = sessionStorage.getItem("backendstack.quiz.v1." + account);
    if (!raw) return {};
    const drafts: Drafts = JSON.parse(raw);
    return Object.fromEntries(Object.entries(drafts).filter(([, draft]) => {
      const { questions, answers, flagged, index, updated } = draft;
      return Array.isArray(questions) && questions.length > 0 && questions.every(q => Array.isArray(q.options)) &&
        Number.isInteger(index) && index >= 0 && index <= questions.length && Number.isFinite(updated) &&
        Array.isArray(flagged) && answers && Object.entries(answers).every(([position, answer]) => {
          const item = questions.find(q => String(q.position) === position);
          return item && Number.isInteger(answer) && answer >= 0 && answer < item.options.length;
        });
    }));
  } catch { return {}; }
}

export function storeDrafts(account: string, drafts: Drafts) {
  try {
    const key = "backendstack.quiz.v1." + account;
    if (Object.keys(drafts).length) sessionStorage.setItem(key, JSON.stringify(drafts));
    else sessionStorage.removeItem(key);
    return true;
  } catch {
    // The library still keeps the attempt in memory when browser storage is blocked.
    return false;
  }
}

export function choicesFor(questions: Question[], answers: Draft["answers"]) {
  const choices = questions.map(item => answers[item.position]);
  if (!questions.length || choices.some((answer, index) => !Number.isInteger(answer) ||
    answer < 0 || answer >= questions[index].options.length)) return null;
  return choices;
}
