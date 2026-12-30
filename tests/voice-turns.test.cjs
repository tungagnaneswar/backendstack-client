const { test } = require("node:test");
const assert = require("node:assert/strict");
const { LiveTurns, candidateAnswer } = require("../src/features/interview-prep/services/turns.ts");

test("late or duplicated final captions keep their original order", () => {
  const live = new LiveTurns();
  live.update("a", "candidate", "", false);
  live.update("a", "candidate", "Ra", false);
  live.update("b", "interviewer", "Why?", true);
  assert.equal(live.waiting, true);
  live.update("a", "candidate", "Race condition", true);
  live.update("a", "candidate", "Race", true);
  assert.equal(live.waiting, false);
  assert.deepEqual(live.completed.map(t => t.text), ["Race condition", "Why?"]);
  assert.equal(candidateAnswer(live.completed, "Final detail").transcript, "Race condition\nFinal detail");
});

test("overlapping interim speech stays separate from the grading payload", () => {
  const live = new LiveTurns();
  live.update("1", "candidate", "First", false);
  live.update("2", "candidate", "Second", false);
  live.update("2", "candidate", "Second answer", true);
  assert.equal(live.pending("candidate"), "First");
  assert.equal(candidateAnswer(live.completed, "").transcript, "Second answer");
});