const { test } = require("node:test");
const assert = require("node:assert/strict");
const { loginDestination } = require("../src/shared/lib/redirect.ts");
const {
  setupDestination,
  startingQuestionIndex,
  STAGE_OPTIONS,
  TRACK_OPTIONS,
  PACE_OPTIONS,
  getTrackOption,
  getStageOption,
} = require("../src/features/onboarding/types/index.ts");

test("loginDestination routes un-onboarded learners to /onboarding and skips admins", () => {
  assert.equal(loginDestination(null, "user", false), "/onboarding");
  assert.equal(loginDestination("/courses/java", "user", false), "/onboarding");
  assert.equal(loginDestination(null, "user", true), "/dashboard");
  assert.equal(loginDestination("/courses/java", "user", true), "/courses/java");
  assert.equal(loginDestination(null, "admin", false), "/admin");
  assert.equal(loginDestination(null, "superadmin", false), "/superadmin");
});

test("setup sends interview learners to the lobby, other learners to their track and edits to dashboard", () => {
  assert.equal(setupDestination("interview_prep", "java", false), "/interview-prep/voice");
  assert.equal(setupDestination("student", "practice", false), "/practice/java");
  assert.equal(setupDestination("interview_prep", "practice", true), "/dashboard");
});

test("voice defaults prefer topic categories, then related questions, then the first prompt", () => {
  const prompts = [
    { category: "System Design", question: "Explain caching in Java." },
    { category: "Java Core", question: "Compare optimistic and pessimistic locking." },
    { category: "Data Structures & Algorithms", question: "Describe a HashMap." },
  ];
  assert.equal(startingQuestionIndex("java", prompts), 1);
  assert.equal(startingQuestionIndex("databases", prompts), 1);
  assert.equal(startingQuestionIndex("practice", prompts), 2);
  assert.equal(startingQuestionIndex("system-design", prompts), 0);
  assert.equal(startingQuestionIndex("java", prompts.slice(2)), 0);
  assert.equal(startingQuestionIndex(null, prompts), 0);
});

test("onboarding options map cleanly to real published routes and valid daily goals", () => {
  assert.deepEqual(
    PACE_OPTIONS,
    [15, 30, 60]
  );
  assert.equal(STAGE_OPTIONS.length, 4);
  assert.equal(TRACK_OPTIONS.length, 4);

  assert.equal(getTrackOption("java").startHref, "/courses/java/first-java-program");
  assert.equal(getTrackOption("databases").startHref, "/courses/databases/introduction-to-sql-databases");
  assert.equal(getTrackOption("system-design").startHref, "/courses/system-design/introduction-to-system-design");
  assert.equal(getTrackOption("practice").startHref, "/practice/java");
  assert.equal(getTrackOption(undefined).id, "java");
  assert.equal(getStageOption("early_dev")?.id, "early_dev");
});
