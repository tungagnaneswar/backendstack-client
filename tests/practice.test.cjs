const test = require("node:test");
const assert = require("node:assert/strict");
const { problems, matches, companies, levels } = require("../src/features/practice/problems.ts");
const { tracks } = require("../src/features/practice/tracks.ts");
const { problemProgress } = require("../src/features/practice/catalog.ts");
const { availableTracks } = require("../src/data/content/courses/curriculum.ts");

test("progress filters distinguish retry, passing tests, synced marks and framework review", () => {
  const coding = { track: "java" };
  assert.equal(problemProgress(coding, undefined, false).group, "To do");
  assert.deepEqual(problemProgress(coding, undefined, true), { group: "Done", label: "Marked complete" });
  assert.deepEqual(problemProgress(coding, "passed", false), { group: "Done", label: "Tests passed" });
  assert.equal(problemProgress(coding, "retry", true).group, "Retry");
  assert.equal(problemProgress({ track: "hibernate" }, undefined, true).label, "Self-reviewed");
  assert.equal(problemProgress({ track: "spring-boot" }, "passed", false).group, "To do");
});

test("practice tracks have complete exercises, resources and distinct progress keys", () => {
  const lessons = new Set(availableTracks.flatMap(t => t.lessons.map(l => "/courses/" + t.slug + "/" + l.slug)));
  assert.equal(new Set(problems.map(p => p.id)).size, problems.length);
  for (const track of tracks) {
    const list = problems.filter(p => p.track === track.slug);
    for (const level of levels) assert.ok(list.some(p => p.difficulty === level), track.slug);
  }
  for (const p of problems) {
    assert.ok(tracks.some(t => t.slug === p.track));
    assert.ok(p.task && p.description && p.solution && p.topics.length && companies[p.company]);
    assert.ok(lessons.has(p.resource) || p.resource.startsWith("https://"), p.resource);
  }
});

test("practice search combines words, difficulty, company and topic", () => {
  const find = (...filters) => problems.filter(p => matches(p, ...filters)).map(p => p.id);
  assert.deepEqual(find("  PRODUCTS  SQL ", "Easy", "Shopify", "Filtering"), ["in-stock"]);
  assert.deepEqual(find("products", "Hard", "Shopify", "Filtering"), []);
  assert.deepEqual(find("products", "Easy", "Netflix", "Filtering"), []);
  assert.deepEqual(find("products", "Easy", "Shopify", "Grouping"), []);
  assert.equal(find("", "", "", "").length, problems.length);
});

test("every practice problem contains two worked examples, constraints and two hints", () => {
  for (const problem of problems) {
    const { id, examples, constraints, hints } = problem;
    assert.equal(examples.length, 2, id);
    assert.notEqual(examples[0].input, examples[1].input, id);
    for (const example of examples) {
      assert.ok(example.input.trim() && example.output.trim() && example.explanation.trim(), id);
    }
    assert.ok(constraints.length && constraints.every(rule => rule.trim()), id);
    assert.equal(hints.length, 2, id);
    assert.ok(hints.every(hint => hint.trim() && hint !== problem.solution), id);
    assert.notEqual(hints[0], hints[1], id);
  }
});
