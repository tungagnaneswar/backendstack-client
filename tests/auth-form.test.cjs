const test = require("node:test");
const assert = require("node:assert/strict");
const { passwordIssue, emailIssue, actionToken } = require("../src/features/auth/validation.ts");

test("password guidance counts code points and the BCrypt UTF-8 limit", () => {
  assert.ok(passwordIssue("a".repeat(14)));
  assert.ok(passwordIssue(" ".repeat(15)));
  assert.ok(passwordIssue("🍎".repeat(10)));
  assert.equal(passwordIssue("🍎".repeat(18)), undefined);
  assert.ok(passwordIssue("🍎".repeat(19)));
  assert.equal(passwordIssue("a".repeat(15)), undefined);
});

test("account email fields accept normal addresses and reject incomplete domains", () => {
  assert.equal(emailIssue(" Learner+test@example.test "), undefined);
  for (const email of ["", "student@", "a@@b.test", "a@.test", "a@b..test", "x y@b.test"]) {
    assert.ok(emailIssue(email));
  }
});

test("email links support both new fragments and outstanding query links", () => {
  const token = "x".repeat(43);
  assert.equal(actionToken({ hash: "#token=" + token, search: "" }), token);
  assert.equal(actionToken({ hash: "", search: "?token=" + token }), token);
  assert.equal(actionToken({ hash: "#token=short", search: "" }), "");
  assert.equal(actionToken({ hash: "", search: "" }), "");
});
