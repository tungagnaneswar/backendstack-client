const test = require("node:test");
const assert = require("node:assert/strict");
const { phases, steps, lessonNames, readChecks, nextStep } = require("../src/features/roadmap/guide.ts");

test("each branch resolves to a unique step with an exercise and a self-check", () => {
  const keys = new Set();
  for (const phase of phases) {
    assert.equal(phase.rows[0].length >= 1, true);
    for (const row of phase.rows) {
      assert.ok([1, 2].includes(row.length));
      for (const id of row) {
        assert.ok(!keys.has(id));
        keys.add(id);
        const step = steps.find(s => s.id === id);
        assert.equal(step.phase, phase);
        for (const field of ["title", "topics", "goal", "task", "question", "answer"]) assert.ok(step[field]);
        assert.ok(step.links.length);
        for (const [name, href] of step.links) {
          assert.ok(name);
          assert.ok(href.startsWith("/") || new URL(href).protocol === "https:");
        }
      }
    }
  }
  assert.equal(keys.size, steps.length);
});

test("corrupt or obsolete checks never inflate progress and either branch can be done first", () => {
  assert.deepEqual(readChecks("{bad"), []);
  assert.deepEqual(readChecks('["retired","objects","objects"]'), ["objects"]);
  assert.equal(nextStep(["setup", "language", "collections"]).id, "objects");
  assert.equal(nextStep(steps.map(s => s.id)), undefined);
});

test("only guided, published lessons appear in the roadmap index", () => {
  const courses = [{ slug: "java", lessons: [
    { slug: "first-java-program", title: "Start here" },
    { slug: "not-in-this-path", title: "Extra" },
  ] }];
  assert.deepEqual(lessonNames(courses), { "java/first-java-program": "Start here" });
  assert.deepEqual(lessonNames([]), {});
});
