const test = require("node:test");
const assert = require("node:assert/strict");
const { planCourses, practiceQueue } = require("../src/features/dashboard/plan.ts");

const course = (slug, ...lessons) => ({ slug, title: slug, lessons: lessons.map(slug => ({ slug, title: slug })) });
const tracks = [
  course("java", "intro", "first-java-program", "objects", "streams"),
  course("databases", "schema", "joins"),
  course("unused"),
];
const read = (...keys) => keys.map(key => ({ key, at: "2026-01-01T10:00:00Z", xp: 50 }));

test("new learners start in their preferred course with the configured first lesson", () => {
  const plan = planCourses(tracks, [], "java", null);
  assert.equal(plan.current.queue[0].href, "/courses/java/first-java-program");
  assert.equal(plan.courses.length, 1);
  assert.equal(planCourses(tracks, [], "databases", null).current.slug, "databases");
  assert.equal(planCourses([], [], null, null).current, undefined);
});

test("resume an unfinished lesson even without completions and never count it as read", () => {
  const plan = planCourses(tracks, read("databases/schema"), "databases", "java/objects");
  assert.equal(plan.current.queue[0].key, "java/objects");
  assert.equal(plan.current.count, 0);
  assert.equal(plan.current.resume, true);
  assert.equal(plan.history.length, 1);
});

test("completed and removed bookmarks give way to the next unread lesson, including skipped topics", () => {
  const log = read("databases/schema", "java/objects", "retired/course");
  for (const bookmark of ["java/objects", "java/removed", null]) {
    const plan = planCourses(tracks, log, "databases", bookmark);
    assert.deepEqual(plan.current.queue.map(l => l.slug), ["streams", "intro", "first-java-program"]);
    assert.equal(plan.current.resume, false);
    assert.deepEqual(plan.history.map(l => l.key), ["java/objects", "databases/schema"]);
  }
});

test("fully read courses open in review mode when no unread courses remain", () => {
  const plan = planCourses([tracks[1]], read("databases/schema", "databases/joins"), null, null);
  assert.equal(plan.current.finished, true);
  assert.equal(plan.current.queue.length, 2);
});

test("retries lead, then exercises from recent lessons, with solved items excluded", () => {
  const problem = (id, key) => ({ id, resource: "/courses/" + key });
  const problems = [problem("done","java/one"), problem("later","java/two"), problem("related","databases/schema"),
    problem("passed","java/three"), problem("retry","dsa/queue")];
  const results = { retry: "retry", passed: "passed" };
  const list = practiceQueue(problems, results, ["done", "retry"], "java", ["databases/schema"]);
  assert.deepEqual(list.map(p => p.id), ["retry","related","later"]);
});
