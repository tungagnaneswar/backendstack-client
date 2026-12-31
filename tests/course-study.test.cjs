const test = require("node:test");
const assert = require("node:assert/strict");
const { chapters, pathFor, matchingLesson, duration } = require("../src/features/courses/study.ts");
const { passages, lessonCheck, sameOutput } = require("../src/features/courses/lesson-help.ts");

const lessons = [
  { slug: "java", title: "What is Java?", description: "First steps with variables." },
  { slug: "first-java-program", title: "First program" },
  { slug: "variables-and-decisions", title: "Variables" },
];
const course = { slug: "java", title: "Core Java", lessons };

test("published anchors group lessons without changing reading order", () => {
  const groups = chapters(course);
  assert.deepEqual(groups.map(g => g.start), [0, 2]);
  assert.deepEqual(groups.flatMap(g => g.lessons), lessons);
  assert.equal(chapters({ ...course, slug: "other" }).length, 1);
  assert.deepEqual(chapters({ ...course, lessons: [] }), []);
  assert.equal(duration(125), "2h 5m");
});

test("search prioritizes titles and paths skip unpublished lessons", () => {
  assert.equal(matchingLesson(course, " VARIABLES "), lessons[2]);
  assert.equal(matchingLesson(course, " steps "), lessons[0]);
  const path = pathFor([course], { lessons: ["java/missing", "java/first-java-program", "other/missing"] });
  assert.deepEqual(path.map(item => item.href), ["/courses/java/first-java-program"]);
});

const section = (id, content) => ({ id, title: id, content });
const concept = section("concept", "A".repeat(500) + " **LinkedHashSet** keeps insertion order.");
test("passages center the match even in long sections", () => {
  const results = passages([concept, section("code", "x")], "linkedhashset");
  assert.equal(results.length, 1);
  assert.match(results[0].text, /LinkedHashSet keeps/);
  assert.deepEqual(passages([concept], "absent"), []);
});

test("output checks use the published code and preserve meaningful whitespace", () => {
  const task = lessonCheck([concept, section("lab-run", "```java\nprint();\n```"),
    section("lab-output", "```text\n1\n2\n```\nWhy?"), section("lab-review", "Review")], concept);
  assert.equal(task.program, "print();");
  assert.equal(task.source, "lab-review");
  assert.equal(sameOutput("1 \r\n2\n", task.expected), true);
  assert.equal(sameOutput("12", task.expected), false);
});

test("open questions use the published review or prompt recall without inventing a grade", () => {
  const task = lessonCheck([section("challenge", "Why?"), section("review", "Reason")], concept);
  assert.equal(task.notes, "Reason");
  assert.equal(task.expected, undefined);
  assert.equal(lessonCheck([concept], concept).source, "concept");
});
