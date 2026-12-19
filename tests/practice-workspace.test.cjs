const test = require("node:test");
const assert = require("node:assert/strict");
const { problems, problemPath } = require("../src/features/practice/problems.ts");
const { exerciseFor } = require("../src/features/practice/exercises/index.ts");
const { matchesRows } = require("../src/features/practice/exercises/sql.ts");
const { javaFile } = require("../src/features/practice/exercises/java.ts");

test("each problem has a dedicated path, starter and matching checks", () => {
  for (const problem of problems) {
    const exercise = exerciseFor(problem);
    assert.ok(exercise?.starter.trim(), problem.id);
    assert.equal(problemPath(problem), "/practice/" + problem.track + "/" + problem.id);
    if (exercise.kind === "java") {
      const file = javaFile(exercise.starter, exercise.tests);
      assert.ok(file.includes("public static void main"));
      assert.ok(exercise.reference);
      assert.ok(exercise.tests.length > 1);
      for (const { expression } of exercise.tests) assert.ok(file.includes(expression));
    } else if (exercise.kind === "review") {
      assert.ok(exercise.criteria.length >= 2);
    } else {
      assert.ok(exercise.cases.length >= 2);
    }
  }
});

test("SQL checks distinguish missing columns, reordered rows and empty results", () => {
  assert.equal(matchesRows([[1n, 2n]], [[1, 2]]), true);
  assert.equal(matchesRows([["1 | 2"]], [[1, 2]]), false);
  assert.equal(matchesRows([[2], [1]], [[1], [2]]), false);
  assert.equal(matchesRows([], [[0]]), false);
});

test("reference SQL returns the expected rows for every fixture", async t => {
  const { PGlite } = require("@electric-sql/pglite");
  const db = new PGlite();
  t.after(() => db.close());
  for (const problem of problems.filter(p => p.track === "sql")) {
    for (const fixture of exerciseFor(problem).cases) {
      await db.exec(fixture.setup);
      const { rows } = await db.query(problem.solution, [], { rowMode: "array" });
      assert.ok(matchesRows(rows, fixture.expected), problem.id + " " + fixture.name);
    }
  }
});
