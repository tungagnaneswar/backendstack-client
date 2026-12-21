const { test } = require("node:test");
const assert = require("node:assert/strict");
const { adminNavigation } = require("../src/features/admin/navigation.ts");
const { loginDestination } = require("../src/shared/lib/redirect.ts");

test("superadmins land on the overview with all management links", () => {
  assert.equal(loginDestination(null, "superadmin"), "/superadmin");
  const links = adminNavigation({ role: "superadmin", permissions: [] });
  assert.deepEqual(links.map(link => link.href), [
    "/superadmin", "/users", "/content", "/analytics", "/admin/billing", "/admin/support", "/superadmin/audit",
  ]);
});

test("admin sidebar respects each grant and keeps the audit log private", () => {
  assert.equal(loginDestination(null, "admin"), "/admin");
  for (const [permission, href] of Object.entries({
    users: "/users", content: "/content", analytics: "/analytics", support: "/admin/support", billing: "/admin/billing",
  })) {
    const links = adminNavigation({ role: "admin", permissions: [permission] });
    assert.deepEqual(links.map(link => link.href), ["/admin", href]);
  }
  assert.deepEqual(adminNavigation({ role: "user", permissions: ["billing"] }), []);
  assert.equal(loginDestination(null, "user"), "/dashboard");
});

test("collection grants only expose assigned editors", () => {
  const { permittedCollections } = require("../src/features/admin/navigation.ts");
  const editor = { role: "admin", permissions: ["quizzes", "resources"] };
  assert.deepEqual(permittedCollections(editor), ["resources", "quizzes"]);
  assert.deepEqual(adminNavigation(editor).map(link => link.href), ["/admin", "/content"]);
  assert.equal(permittedCollections({ role:"admin", permissions:["content"] }).length, 8);
  assert.deepEqual(permittedCollections({ role:"user", permissions:["content"] }), []);
});
