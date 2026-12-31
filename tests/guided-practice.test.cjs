const { test } = require("node:test");
const assert = require("node:assert/strict");
const { reserve, remaining } = require("../src/features/labs/reservations.ts");
const { incidents } = require("../src/features/labs/incidents.ts");
const { lessonProblems, needsReview } = require("../src/features/practice/catalog.ts");
const { problems } = require("../src/features/practice/problems.ts");
const { exerciseFor } = require("../src/features/practice/exercises/index.ts");

test("a lost response can be replayed after the last copy is gone", () => {
  const first = reserve([], 10, "A");
  assert.equal(first.code, 201);
  assert.equal(remaining(first.receipts, 10), 0);
  const replay = reserve(first.receipts, 10, "A");
  assert.equal(replay.code, 200);
  assert.equal(replay.receipts, first.receipts);
  assert.equal(reserve(replay.receipts, 10, "B").code, 409);
  assert.equal(reserve(replay.receipts, 20, "A").code, 409);
  assert.equal(remaining(replay.receipts, 20), 2);
});

test("a sold-out request consumes neither stock nor the retry key", () => {
  const failed = reserve([], 30, "B");
  assert.equal(failed.code, 409);
  assert.equal(failed.receipts.length, 0);
  assert.equal(reserve(failed.receipts, 20, "B").code, 201);
});

test("each incident has its own progress key, a fix and distinct feedback", () => {
  assert.equal(new Set(incidents.map(item => item.id)).size, 5);
  for (const incident of incidents) {
    assert.ok(incident.options[incident.correct]);
    assert.ok(incident.resource.startsWith("/courses/"));
    assert.equal(new Set(incident.options.map(option => option[2])).size, incident.options.length);
  }
});

test("only exact lesson references match and self-review agrees with the exercise type", () => {
  for (const problem of problems) {
    assert.equal(needsReview(problem.track), exerciseFor(problem).kind === "review");
    if (!problem.resource.startsWith("/courses/")) continue;
    const [, , course, lesson] = problem.resource.split("/");
    assert.ok(lessonProblems(problems, course, lesson).includes(problem));
    assert.ok(!lessonProblems(problems, course, lesson + "-extra").includes(problem));
  }
  assert.ok(lessonProblems(problems, "java", "collections-and-generics").some(p => p.id === "track-order"));
});
