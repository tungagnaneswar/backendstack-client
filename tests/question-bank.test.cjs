const { test } = require("node:test");
const assert = require("node:assert/strict");
const {
  buildBank, searchBank, matchesFilter, parseMarks, practiceSet,
} = require("../src/features/interview-prep/bank.ts");

const prompt = (q, example = "") => ({ q, a: "Explain the decision", example });
const catalog = {
  java: [prompt("Print this", "int n = 5;\nSystem.out.println(n);"), prompt("Payment?", "Real World Example: Cards")],
  SQL: [prompt("Queries", "2 + 3 -> 5"), prompt("Indexes")],
  "Spring Boot": [prompt("A service"), prompt("A controller")],
};
const bank = buildBank(catalog);

test("Java code accompanies the question and worked answers stay separate", () => {
  assert.equal(bank.length, 6);
  assert.match(bank[0].code, /println/);
  assert.equal(bank[1].example, "Cards");
  const sql = bank.find(item => item.q === "Queries");
  assert.equal(sql.code, "");
  assert.equal(sql.example, "2 + 3 -> 5");
});

test("search combines topic, answer and code terms without depending on case", () => {
  assert.deepEqual(searchBank(bank, "", "  DECISION println "), [bank[0]]);
  assert.deepEqual(searchBank(bank, "SQL", "println"), []);
  assert.equal(searchBank(bank, "Spring Boot", "spring").length, 2);
});

test("saved and self-rated filters remain independent across catalog reorderings", () => {
  const key = bank[0].key;
  const marks = parseMarks(JSON.stringify({ [key]: { saved: true, rating: "revisit" } }));
  const moved = buildBank({ java: [prompt("New"), ...catalog.java] })[1];
  assert.equal(matchesFilter(marks[moved.key], "saved"), true);
  assert.equal(matchesFilter(marks[moved.key], "revisit"), true);
  assert.equal(matchesFilter(marks[moved.key], "ready"), false);
  assert.deepEqual(parseMarks("{"), {});
  assert.deepEqual(parseMarks('{"[bad]":{"rating":"unknown"}}'), {});
});

test("a round prioritizes review, mixes topics and never repeats or adds filtered questions", () => {
  const choices = practiceSet(bank, { [bank[1].key]: { rating: "revisit" }, [bank[2].key]: { rating: "ready" } });
  assert.equal(choices[0], bank[1]);
  assert.equal(new Set(choices).size, 5);
  assert.equal(choices.includes(bank[2]), false);
  assert.equal(new Set(practiceSet(bank, {}, 3).map(item => item.topic)).size, 3);
  assert.deepEqual(practiceSet(bank.slice(1, 2), {}), [bank[1]]);
  assert.deepEqual(practiceSet([], {}), []);
});
