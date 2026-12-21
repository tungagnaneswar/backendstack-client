const test = require("node:test");
const assert = require("node:assert/strict");
const { solutionParts } = require("../src/features/practice/solution.ts");

test("Java shows the reference once with either solution format", () => {
  const code = "static int size() { return 1; }";
  const exercise = { kind: "java", reference: code };
  for (const solution of ["Count copies.", "Count copies.\n\n" + code]) {
    assert.deepEqual(solutionParts(solution, exercise), { explanation: "Count copies.", code });
  }
});

test("SQL keeps multiline queries intact and explanations outside the query", () => {
  const code = "WITH books AS (SELECT 1)\n\nSELECT * FROM books;";
  const exercise = { kind: "sql" };
  assert.deepEqual(solutionParts(code, exercise), { explanation: "", code });
  assert.deepEqual(solutionParts("Read each row.\r\n\r\n" + code, exercise), {
    explanation: "Read each row.", code,
  });
});

test("review exercises retain prose even when they discuss a query", () => {
  const explanation = "Find the extra fetch.\n\nSELECT * FROM books;";
  assert.deepEqual(solutionParts(explanation, { kind: "review" }), { explanation, code: "" });
});
