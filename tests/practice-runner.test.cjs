const test = require("node:test");
const assert = require("node:assert/strict");
const { javaExercises } = require("../src/features/practice/exercises/java.ts");
const { sqlExercises } = require("../src/features/practice/exercises/sql.ts");
const { javaResults, sqlResults, passed, testsFor, preview } = require("../src/features/practice/runner/results.ts");

test("Run checks two examples and Submit includes additional cases", () => {
  for (const exercise of [...Object.values(javaExercises), ...Object.values(sqlExercises)]) {
    const run = preview(testsFor(exercise, "run"));
    const submit = preview(testsFor(exercise, "submit"));
    assert.equal(run.length, 2);
    assert.ok(submit.length > run.length);
    assert.deepEqual(submit.slice(0, 2), run);
    assert.equal(new Set(submit.map(t => t.name)).size, submit.length);
    assert.equal(passed({ cases: submit }), false);
  }
});

test("SQL must pass the entire submitted suite, including empty results", () => {
  const exercise = sqlExercises["in-stock"];
  const rows = exercise.cases.map(test => test.expected);
  assert.ok(passed(sqlResults(exercise, rows)));
  assert.equal(passed(sqlResults(exercise, rows.slice(0, 2))), false);
  rows[2] = [[1]];
  assert.equal(passed(sqlResults(exercise, rows)), false);
});

test("Java diagnostics and learner logs cannot count as a passed test", () => {
  const tests = javaExercises["first-repeat"].tests.slice(0, 1);
  const marker = "BS-123:";
  const incorrect = javaResults(tests, marker, {
    ok: true, stdout: "PASS unrelated\nBS-123:FAIL\tEarliest replay\t8\t4\n",
  });
  assert.equal(passed(incorrect), false);
  assert.equal(incorrect.cases[0].actual, "4");
  assert.equal(incorrect.console, "PASS unrelated");
  assert.equal(passed(javaResults(tests, marker, { ok: true, stdout: "" })), false);
  const broken = javaResults(tests, marker, { ok: false, stderr: "Main.java:8: missing return" });
  assert.match(broken.error, /Editor line 2/);
  assert.equal(passed(broken), false);
});
