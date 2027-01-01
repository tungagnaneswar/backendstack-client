const { test } = require("node:test");
const assert = require("node:assert/strict");
const { makeQuiz, nextQuiz, sameQuestions, choicesFor, readDrafts, storeDrafts } = require("../src/features/quizzes/quiz.ts");

const questions = [
  { position: 1, prompt: "First", options: ["A", "B"] },
  { position: 2, prompt: "Second", options: ["A", "B", "C"] },
];
const draft = { questions, answers: { 2: 0 }, index: 1, flagged: [1], updated: 10 };
const row = { id: "a", Quiz: "Collections", Course: "Core Java", Questions: "2", "Completed attempts": "0" };

test("course and quiz names are distinct, with a course link only for a known title", () => {
  const quiz = makeQuiz(row, [{ title: "Core Java", slug: "java" }]);
  assert.equal(quiz.title, "Collections");
  assert.equal(quiz.course, "Core Java");
  assert.equal(quiz.slug, "java");
  assert.equal(makeQuiz(row, []).slug, undefined);
  assert.equal(quiz.attempts, 0);
});

test("most recently worked on quiz comes first, then untouched quizzes, then retakes", () => {
  const fresh = makeQuiz(row, []);
  const done = makeQuiz({ ...row, id: "b", "Completed attempts": 1 }, []);
  const older = makeQuiz({ ...row, id: "c" }, [], draft);
  const recent = makeQuiz({ ...row, id: "d" }, [], { ...draft, updated: 30 });
  assert.equal(nextQuiz([done, fresh, older, recent]), recent);
  assert.equal(nextQuiz([done, fresh]), fresh);
  assert.equal(nextQuiz([done]), done);
  assert.equal(nextQuiz([makeQuiz({ ...row, Questions: 0 }, [])]), undefined);
});

test("a changed prompt or shuffled option order invalidates an old attempt", () => {
  assert.equal(sameQuestions(questions, structuredClone(questions)), true);
  assert.equal(sameQuestions(questions, [{ ...questions[0], prompt: "Updated" }, questions[1]]), false);
  assert.equal(sameQuestions(questions, [questions[0], { ...questions[1], options: ["C","B","A"] }]), false);
  assert.equal(makeQuiz({ ...row, Questions: "3" }, [], draft).draft, undefined);
});

test("submissions preserve zero-based choices in question order and require every answer", () => {
  assert.deepEqual(choicesFor(questions, { 2: 2, 1: 0 }), [0,2]);
  assert.equal(choicesFor(questions, { 1: 0 }), null);
  assert.equal(choicesFor(questions, { 1: 2, 2: 0 }), null);
  assert.equal(choicesFor(questions, { 1: -1, 2: 1 }), null);
  assert.equal(choicesFor([], {}), null);
});

test("drafts stay separate per account and can be removed after submission", t => {
  const storage = new Map();
  const original = Object.getOwnPropertyDescriptor(globalThis, "sessionStorage");
  Object.defineProperty(globalThis, "sessionStorage", { configurable: true, value: {
    getItem: key => storage.get(key), setItem: (key, data) => storage.set(key, data), removeItem: key => storage.delete(key),
  } });
  t.after(() => {
    if (original) Object.defineProperty(globalThis, "sessionStorage", original);
    else delete globalThis.sessionStorage;
  });
  storeDrafts("one", { a: draft });
  assert.deepEqual(readDrafts("one"), { a: draft });
  assert.deepEqual(readDrafts("two"), {});
  storeDrafts("one", {});
  assert.equal(storage.size, 0);
  storeDrafts("one", { a: { ...draft, answers: { 1: 7 } } });
  assert.deepEqual(readDrafts("one"), {});
});
