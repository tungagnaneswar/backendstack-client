const { test } = require("node:test");
const assert = require("node:assert/strict");
const { loginDestination } = require("../src/shared/lib/redirect.ts");
const {
  ONBOARDING_STEPS,
  QUESTION_STEPS,
  STAGE_OPTIONS,
  TRACK_OPTIONS,
  PACE_OPTIONS,
  parseOnboardingStep,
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

test("onboarding flow collects one required decision per screen and maps legacy step aliases", () => {
  assert.deepEqual(QUESTION_STEPS, ["stage", "track", "personality", "pace"]);
  assert.deepEqual(ONBOARDING_STEPS, ["stage", "track", "personality", "pace", "guide"]);

  assert.equal(parseOnboardingStep(null), "stage");
  assert.equal(parseOnboardingStep("welcome"), "stage");
  assert.equal(parseOnboardingStep("role"), "stage");
  assert.equal(parseOnboardingStep("style"), "personality");
  assert.equal(parseOnboardingStep("ready"), "guide");
  assert.equal(parseOnboardingStep("unknown-step"), "stage");
  assert.equal(parseOnboardingStep("pace"), "pace");
});

test("onboarding options map cleanly to real published routes and valid daily goals", () => {
  assert.deepEqual(
    PACE_OPTIONS.map((p) => p.minutes),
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
