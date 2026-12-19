const test = require("node:test");
const assert = require("node:assert/strict");
const { backendTracks, availableTracks } = require("../src/data/content/courses/curriculum.ts");
const { getCourseByCourseAndSlug } = require("../src/data/content/courses/index.ts");
const { courseProgress, markComplete, readProgress } = require("../src/shared/lib/progress.ts");

test("every course link has a real lesson, with no repeated routes", () => {
  assert.deepEqual(backendTracks.map(t => t.slug), ["java", "databases", "system-design"]);
  const urls = new Set();
  for (const track of availableTracks) {
    assert.ok(track.lessons.length);
    for (const lesson of track.lessons) {
      assert.equal(getCourseByCourseAndSlug(track.slug, lesson.slug).title, lesson.title);
      const url = track.slug + "/" + lesson.slug;
      assert.ok(!urls.has(url));
      urls.add(url);
      assert.equal(lesson.sections, undefined);
    }
  }
});

test("resume finds the first unfinished lesson, including gaps", () => {
  const track = { slug: "java", lessons: ["a", "b", "c"].map(slug => ({ slug })) };
  const state = courseProgress(track, ["java/c", "java/a", "other/b"]);
  assert.equal(state.href, "/courses/java/b");
  assert.equal(state.percent, 67);
  assert.equal(courseProgress(track, ["java/c", "java/a", "java/b"]).percent, 100);
});

test("old saves survive reload and duplicate completions award XP only once", () => {
  const first = markComplete(readProgress(null), "java/a", new Date(2026, 4, 1));
  const restored = readProgress(JSON.stringify(first), new Date(2026, 4, 2));
  assert.equal(markComplete(restored, "java/a").xp, 50);
  const next = markComplete(restored, "java/b", new Date(2026, 4, 2));
  assert.equal(next.streak, 2);
  assert.equal(readProgress(JSON.stringify(next), new Date(2026, 4, 5)).streak, 0);
});

test("invalid browser data cannot break lesson pages", () => {
  for (const value of ["{", "null", '{"completedLessons":42}']) {
    assert.deepEqual(readProgress(value).completedLessons, []);
  }
});

test("homepage references open available courses or published lessons", () => {
  const source = require("node:fs").readFileSync("src/features/home/components/java-ecosystem-tech.tsx", "utf8");
  const targets = [...source.matchAll(/courseLink: "([^"]+)"/g)];
  assert.ok(targets.length > 0);
  for (const [, path] of targets) {
    const [, root, slug, lesson] = path.split("/");
    assert.equal(root, "courses");
    assert.ok(availableTracks.some(track => track.slug === slug), path);
    if (lesson) assert.ok(getCourseByCourseAndSlug(slug, lesson), path);
  }
});
