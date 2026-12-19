const test = require("node:test");
const assert = require("node:assert/strict");
const { loginDestination } = require("../src/shared/lib/redirect.ts");
const { availableTracks } = require("../src/data/content/courses/curriculum.ts");
const { getAllLessons, getCourseSlugForLesson } = require("../src/data/content/courses/lessons.ts");

test("login keeps local return URLs and uses role defaults for invalid redirects", () => {
  const page = "/courses/java?from=home#curriculum";
  assert.equal(loginDestination(page), page);
  for (const path of [null, "https://example.com", "//example.com", "/\\example.com", "/login", "/register", "/a/..//example.com"]) {
    assert.equal(loginDestination(path, "student"), "/dashboard");
    assert.equal(loginDestination(path, "admin"), "/admin");
  }
});

test("every registered lesson appears in a published course and has usable navigation", () => {
  const listed = availableTracks.flatMap(t => t.lessons.map(l => t.slug + "/" + l.slug));
  const lessons = getAllLessons();
  assert.equal(listed.length, lessons.length);
  for (const lesson of lessons) {
    assert.ok(listed.includes(getCourseSlugForLesson(lesson) + "/" + lesson.slug), lesson.slug);
    assert.ok(lesson.sections.length, lesson.slug);
    const ids = lesson.sections.map(s => s.id);
    assert.equal(new Set(ids).size, ids.length, lesson.slug);
    for (const section of lesson.sections) {
      assert.ok(section.id && section.title.trim() && section.content.trim(), lesson.slug);
    }
  }
});

test("the Java project builds from a first program through transaction and integration testing", () => {
  const java = availableTracks.find(t => t.slug === "java");
  const steps = ["first-java-program", "collections-and-generics", "jdbc-prepared-statements",
    "spring-boot-rest-api", "spring-transactions", "spring-validation-errors", "spring-boot-integration-tests"];
  let position = -1;
  for (const slug of steps) {
    const next = java.lessons.findIndex(l => l.slug === slug);
    assert.ok(next > position, slug);
    position = next;
  }
});
